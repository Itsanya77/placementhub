'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { getCourses, addCourse, updateCourse, deleteCourse, Course } from '@/lib/admin-storage';
import { Trash2, Edit2, Plus, Search } from 'lucide-react';

export default function LearningManager() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    level: '',
    lessons: '',
    duration: '',
    instructor: '',
    description: '',
  });

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = () => {
    setCourses(getCourses());
  };

  const resetForm = () => {
    setFormData({
      title: '',
      category: '',
      level: '',
      lessons: '',
      duration: '',
      instructor: '',
      description: '',
    });
    setIsAddingNew(false);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.category) {
      setMessage({ type: 'error', text: 'Please fill in required fields' });
      return;
    }

    if (editingId) {
      updateCourse(editingId, formData as Partial<Course>);
      setMessage({ type: 'success', text: 'Course updated successfully!' });
    } else {
      addCourse(formData as Omit<Course, 'id'>);
      setMessage({ type: 'success', text: 'Course added successfully!' });
    }

    loadCourses();
    resetForm();
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEdit = (course: Course) => {
    setFormData({
      title: course.title,
      category: course.category,
      level: course.level,
      lessons: course.lessons.toString(),
      duration: course.duration,
      instructor: course.instructor,
      description: course.description,
    });
    setEditingId(course.id);
    setIsAddingNew(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this course?')) {
      deleteCourse(id);
      loadCourses();
      setMessage({ type: 'success', text: 'Course deleted successfully!' });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const filteredCourses = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Learning Materials Management</h1>
        <p className="text-muted-foreground">Create, edit, and manage learning courses</p>
      </div>

      {/* Message Alert */}
      {message && (
        <div
          className={`p-4 rounded-lg ${
            message.type === 'success'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Add New Course Form */}
      {isAddingNew && (
        <Card className="p-6 border-l-4 border-l-blue-500">
          <h2 className="text-xl font-bold mb-4">
            {editingId ? 'Edit Course' : 'Add New Course'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground">Title *</label>
                <Input
                  placeholder="Course Title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Category *</label>
                <Input
                  placeholder="e.g., Technical, Soft Skills"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Level</label>
                <Input
                  placeholder="e.g., Beginner, Intermediate, Advanced"
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Number of Lessons</label>
                <Input
                  type="number"
                  placeholder="12"
                  value={formData.lessons}
                  onChange={(e) => setFormData({ ...formData, lessons: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Duration</label>
                <Input
                  placeholder="e.g., 40 hrs"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Instructor</label>
                <Input
                  placeholder="Instructor Name"
                  value={formData.instructor}
                  onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Description</label>
              <textarea
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
                placeholder="Course description"
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="bg-primary text-white">
                {editingId ? 'Update Course' : 'Add Course'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={resetForm}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="flex-1 flex gap-2">
          <Search className="text-muted-foreground" size={20} />
          <Input
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
        </div>
        {!isAddingNew && (
          <Button
            onClick={() => setIsAddingNew(true)}
            className="bg-primary text-white flex items-center gap-2"
          >
            <Plus size={20} /> Add New Course
          </Button>
        )}
      </div>

      {/* Courses List */}
      <div className="space-y-4">
        {filteredCourses.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No courses found. Create one to get started!</p>
          </Card>
        ) : (
          filteredCourses.map((course) => (
            <Card key={course.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground">{course.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{course.description}</p>
                  <div className="flex flex-wrap gap-3 mt-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                      {course.category}
                    </span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded">
                      {course.level}
                    </span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs rounded">
                      {course.lessons} lessons
                    </span>
                    <span className="px-3 py-1 bg-orange-100 text-orange-800 text-xs rounded">
                      {course.duration}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">By {course.instructor}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(course)}
                    className="flex items-center gap-2"
                  >
                    <Edit2 size={16} /> Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(course.id)}
                    className="text-destructive hover:bg-destructive hover:text-white flex items-center gap-2"
                  >
                    <Trash2 size={16} /> Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
