'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  BarChart3,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Zap,
  BookMarked,
  Code,
  Calculator,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';

const aptitudeTopics = [
  {
    id: 1,
    title: 'Quantitative Reasoning',
    description: 'Numbers, percentages, averages, and algebraic problems',
    difficulty: 'Intermediate',
    questions: 25,
    timeLimit: 45,
    completed: true,
    score: 18,
  },
  {
    id: 2,
    title: 'Logical Reasoning',
    description: 'Series, analogies, and pattern recognition',
    difficulty: 'Intermediate',
    questions: 20,
    timeLimit: 30,
    completed: true,
    score: 15,
  },
  {
    id: 3,
    title: 'Verbal Ability',
    description: 'Reading comprehension, grammar, and vocabulary',
    difficulty: 'Intermediate',
    questions: 25,
    timeLimit: 30,
    completed: false,
    score: 0,
  },
  {
    id: 4,
    title: 'Data Interpretation',
    description: 'Charts, graphs, and data analysis',
    difficulty: 'Hard',
    questions: 20,
    timeLimit: 30,
    completed: false,
    score: 0,
  },
];

const technicalTopics = [
  {
    id: 1,
    title: 'Data Structures',
    description: 'Arrays, linked lists, stacks, queues, trees, graphs',
    difficulty: 'Intermediate',
    problems: 45,
    completed: true,
    score: 38,
  },
  {
    id: 2,
    title: 'Algorithms',
    description: 'Sorting, searching, dynamic programming, greedy',
    difficulty: 'Hard',
    problems: 50,
    completed: true,
    score: 32,
  },
  {
    id: 3,
    title: 'Database Management',
    description: 'SQL, normalization, transactions, indexing',
    difficulty: 'Intermediate',
    problems: 30,
    completed: false,
    score: 0,
  },
  {
    id: 4,
    title: 'Web Development',
    description: 'HTML, CSS, JavaScript, REST APIs',
    difficulty: 'Intermediate',
    problems: 35,
    completed: false,
    score: 0,
  },
  {
    id: 5,
    title: 'System Design',
    description: 'Scalability, architecture, design patterns',
    difficulty: 'Hard',
    problems: 20,
    completed: false,
    score: 0,
  },
  {
    id: 6,
    title: 'Object Oriented Programming',
    description: 'Classes, inheritance, polymorphism, design patterns',
    difficulty: 'Intermediate',
    problems: 25,
    completed: false,
    score: 0,
  },
];

export default function PrepPage() {
  const [selectedCategory, setSelectedCategory] = useState('aptitude');

  const getProgressColor = (score: number, total: number) => {
    const percentage = (score / total) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-blue-600';
    if (percentage >= 40) return 'text-orange-600';
    return 'text-destructive';
  };

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Placement Preparation</h1>
        <p className="text-muted-foreground">
          Master technical and aptitude concepts required for placements
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Topics Completed</p>
                <p className="text-2xl font-bold text-foreground mt-2">4/10</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Average Score</p>
                <p className="text-2xl font-bold text-foreground mt-2">72%</p>
              </div>
              <BarChart3 className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Study Hours</p>
                <p className="text-2xl font-bold text-foreground mt-2">24.5</p>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Current Streak</p>
                <p className="text-2xl font-bold text-foreground mt-2">5 days</p>
              </div>
              <Zap className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Tabs */}
      <Tabs defaultValue="aptitude" value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-2 bg-muted">
          <TabsTrigger value="aptitude">
            <Calculator className="w-4 h-4 mr-2" />
            Aptitude
          </TabsTrigger>
          <TabsTrigger value="technical">
            <Code className="w-4 h-4 mr-2" />
            Technical
          </TabsTrigger>
        </TabsList>

        {/* Aptitude Section */}
        <TabsContent value="aptitude" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aptitudeTopics.map((topic) => (
              <Card
                key={topic.id}
                className="hover:border-primary/50 hover:shadow-md transition-all bg-card border-primary/20 overflow-hidden group"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{topic.title}</CardTitle>
                      <CardDescription className="text-xs mt-1">
                        {topic.description}
                      </CardDescription>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        topic.difficulty === 'Hard'
                          ? 'bg-destructive/10 text-destructive'
                          : topic.difficulty === 'Intermediate'
                            ? 'bg-orange-100 text-orange-700'
                            : 'bg-green-100 text-green-700'
                      }
                    >
                      {topic.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{topic.questions} Questions</span>
                    <span className="text-muted-foreground">{topic.timeLimit} mins</span>
                  </div>

                  {topic.completed ? (
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Score</span>
                        <span className={`font-bold ${getProgressColor(topic.score, topic.questions)}`}>
                          {topic.score}/{topic.questions}
                        </span>
                      </div>
                      <Progress value={(topic.score / topic.questions) * 100} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-2">
                        {Math.round((topic.score / topic.questions) * 100)}% correct
                      </p>
                    </div>
                  ) : (
                    <div className="py-2">
                      <p className="text-sm text-muted-foreground">Not started</p>
                    </div>
                  )}

                  <Button className="w-full bg-primary hover:bg-primary/90">
                    {topic.completed ? 'Retake' : 'Start Test'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Technical Section */}
        <TabsContent value="technical" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {technicalTopics.map((topic) => (
              <Card
                key={topic.id}
                className="hover:border-primary/50 hover:shadow-md transition-all bg-card border-primary/20 overflow-hidden group"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{topic.title}</CardTitle>
                      <CardDescription className="text-xs mt-1">
                        {topic.description}
                      </CardDescription>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        topic.difficulty === 'Hard'
                          ? 'bg-destructive/10 text-destructive'
                          : 'bg-orange-100 text-orange-700'
                      }
                    >
                      {topic.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{topic.problems} Problems</span>
                    {topic.completed && (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    )}
                  </div>

                  {topic.completed ? (
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Score</span>
                        <span className={`font-bold ${getProgressColor(topic.score, topic.problems)}`}>
                          {topic.score}/{topic.problems}
                        </span>
                      </div>
                      <Progress value={(topic.score / topic.problems) * 100} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-2">
                        {Math.round((topic.score / topic.problems) * 100)}% correct
                      </p>
                    </div>
                  ) : (
                    <div className="py-2">
                      <p className="text-sm text-muted-foreground">Not started</p>
                    </div>
                  )}

                  <Button className="w-full bg-primary hover:bg-primary/90">
                    {topic.completed ? 'Practice Again' : 'Start Problems'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Learning Resources */}
      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookMarked className="w-5 h-5 text-primary" />
            Recommended Learning Resources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: 'Data Structures Masterclass',
                duration: '12 hours',
                difficulty: 'Intermediate',
              },
              {
                title: 'Algorithm Optimization Techniques',
                duration: '8 hours',
                difficulty: 'Hard',
              },
              {
                title: 'System Design Patterns',
                duration: '10 hours',
                difficulty: 'Hard',
              },
            ].map((resource, idx) => (
              <Button
                key={idx}
                variant="outline"
                className="h-auto p-4 justify-start text-left border-primary/30 hover:bg-primary/5"
              >
                <div className="flex-1">
                  <p className="font-semibold text-sm">{resource.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {resource.duration} • {resource.difficulty}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 ml-2 flex-shrink-0" />
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
