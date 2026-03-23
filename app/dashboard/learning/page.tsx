'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import {
  BookOpen,
  Play,
  CheckCircle2,
  Clock,
  Users,
  Bookmark,
  Search,
  Star,
  Lock,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const courses = [
  {
    id: 1,
    title: 'Data Structures & Algorithms',
    category: 'DSA',
    instructor: 'Dr. Rajesh Kumar',
    rating: 4.8,
    students: 12543,
    duration: '40 hours',
    progress: 75,
    lessons: 45,
    completed: 34,
    level: 'Intermediate',
    status: 'In Progress',
  },
  {
    id: 2,
    title: 'OOPS Concepts in Java',
    category: 'Programming',
    instructor: 'Priya Sharma',
    rating: 4.6,
    students: 8932,
    duration: '25 hours',
    progress: 100,
    lessons: 28,
    completed: 28,
    level: 'Intermediate',
    status: 'Completed',
  },
  {
    id: 3,
    title: 'System Design Masterclass',
    category: 'Architecture',
    instructor: 'Arjun Singh',
    rating: 4.9,
    students: 5421,
    duration: '35 hours',
    progress: 0,
    lessons: 32,
    completed: 0,
    level: 'Advanced',
    status: 'Not Started',
  },
  {
    id: 4,
    title: 'Advanced Database Design',
    category: 'Database',
    instructor: 'Dr. Amit Patel',
    rating: 4.7,
    students: 6543,
    duration: '30 hours',
    progress: 45,
    lessons: 26,
    completed: 12,
    level: 'Advanced',
    status: 'In Progress',
  },
  {
    id: 5,
    title: 'Web Development Complete Guide',
    category: 'Web',
    instructor: 'Sneha Desai',
    rating: 4.5,
    students: 15234,
    duration: '50 hours',
    progress: 20,
    lessons: 60,
    completed: 12,
    level: 'Beginner',
    status: 'In Progress',
  },
  {
    id: 6,
    title: 'Microservices Architecture',
    category: 'Architecture',
    instructor: 'Vikram Reddy',
    rating: 4.6,
    students: 4123,
    duration: '28 hours',
    progress: 0,
    lessons: 24,
    completed: 0,
    level: 'Advanced',
    status: 'Not Started',
  },
];

const modules = [
  { title: 'Introduction to DSA', duration: '2h', completed: true },
  { title: 'Arrays and Lists', duration: '3h', completed: true },
  { title: 'Stack & Queue', duration: '2.5h', completed: true },
  { title: 'Trees & Graphs', duration: '4h', completed: false },
  { title: 'Sorting Algorithms', duration: '3h', completed: false },
];

export default function LearningPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [filterLevel, setFilterLevel] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredCourses = courses.filter((course) => {
    const matchSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchLevel = filterLevel === 'All' || course.level === filterLevel;
    const matchCategory = filterCategory === 'All' || course.category === filterCategory;
    return matchSearch && matchLevel && matchCategory;
  });

  const categories = ['All', ...new Set(courses.map((c) => c.category))];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Learning Platform</h1>
        <p className="text-muted-foreground">
          Comprehensive courses and resources for placement preparation
        </p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Category:</span>
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={filterCategory === cat ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterCategory(cat)}
                className={
                  filterCategory === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'border-primary'
                }
              >
                {cat}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Level:</span>
            {levels.map((level) => (
              <Button
                key={level}
                variant={filterLevel === level ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterLevel(level)}
                className={
                  filterLevel === level
                    ? 'bg-primary text-primary-foreground'
                    : 'border-primary'
                }
              >
                {level}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCourses.map((course) => (
          <Card
            key={course.id}
            className="hover:border-primary/50 hover:shadow-md transition-all bg-card border-primary/20 cursor-pointer overflow-hidden group"
            onClick={() => setSelectedCourse(course.id)}
          >
            <div className="h-32 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-secondary/30 transition-colors">
              <BookOpen className="w-12 h-12 text-primary opacity-50" />
            </div>
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    {course.instructor}
                  </CardDescription>
                </div>
                {course.status === 'Completed' && (
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Metadata */}
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span>{course.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{(course.students / 1000).toFixed(0)}K</span>
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium">Progress</span>
                  <span className="text-primary font-bold">{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {course.completed}/{course.lessons} lessons
                </p>
              </div>

              {/* Level & Duration */}
              <div className="flex items-center justify-between">
                <Badge
                  variant="outline"
                  className={
                    course.level === 'Beginner'
                      ? 'bg-green-50 text-green-700'
                      : course.level === 'Intermediate'
                        ? 'bg-orange-50 text-orange-700'
                        : 'bg-destructive/10 text-destructive'
                  }
                >
                  {course.level}
                </Badge>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {course.duration}
                </div>
              </div>

              {/* CTA Button */}
              <Button className="w-full bg-primary hover:bg-primary/90">
                {course.progress === 0 ? (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Start Course
                  </>
                ) : course.progress === 100 ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Completed
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Continue
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/30 col-span-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Course Modules
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              {modules.map((module, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-card rounded-lg border border-primary/20 hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    {module.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-muted flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium">{module.title}</p>
                      <p className="text-xs text-muted-foreground">{module.duration}</p>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost">
                    {module.completed ? 'Review' : 'Start'}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
