'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { getStudents, addStudent, updateStudent, deleteStudent, Student } from '@/lib/admin-storage';
import { Trash2, Edit2, Plus, Search, Download, Mail } from 'lucide-react';

export default function StudentManager() {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    status: '',
    joinDate: '',
    resumeScore: '',
    testScore: '',
  });

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    setStudents(getStudents());
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      status: '',
      joinDate: '',
      resumeScore: '',
      testScore: '',
    });
    setIsAddingNew(false);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      setMessage({ type: 'error', text: 'Please fill in required fields' });
      return;
    }

    if (editingId) {
      updateStudent(editingId, {
        ...formData,
        resumeScore: formData.resumeScore ? parseInt(formData.resumeScore) : 0,
        testScore: formData.testScore ? parseInt(formData.testScore) : 0,
      } as Partial<Student>);
      setMessage({ type: 'success', text: 'Student updated successfully!' });
    } else {
      addStudent({
        ...formData,
        resumeScore: formData.resumeScore ? parseInt(formData.resumeScore) : 0,
        testScore: formData.testScore ? parseInt(formData.testScore) : 0,
      } as Omit<Student, 'id'>);
      setMessage({ type: 'success', text: 'Student added successfully!' });
    }

    loadStudents();
    resetForm();
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEdit = (student: Student) => {
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      status: student.status,
      joinDate: student.joinDate,
      resumeScore: student.resumeScore.toString(),
      testScore: student.testScore.toString(),
    });
    setEditingId(student.id);
    setIsAddingNew(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this student?')) {
      deleteStudent(id);
      loadStudents();
      setMessage({ type: 'success', text: 'Student deleted successfully!' });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handleExport = () => {
    const csv = [
      ['Name', 'Email', 'Phone', 'Status', 'Join Date', 'Resume Score', 'Test Score'],
      ...students.map((s) => [s.name, s.email, s.phone, s.status, s.joinDate, s.resumeScore, s.testScore]),
    ]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'students.csv';
    a.click();
    setMessage({ type: 'success', text: 'Students exported successfully!' });
    setTimeout(() => setMessage(null), 3000);
  };

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || student.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statuses = Array.from(new Set(students.map((s) => s.status)));
  const avgResumeScore = students.length > 0 ? Math.round(students.reduce((sum, s) => sum + s.resumeScore, 0) / students.length) : 0;
  const avgTestScore = students.length > 0 ? Math.round(students.reduce((sum, s) => sum + s.testScore, 0) / students.length) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Student Management</h1>
        <p className="text-muted-foreground">Manage student accounts and track progress</p>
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

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <p className="text-sm text-muted-foreground">Total Students</p>
          <p className="text-3xl font-bold text-primary mt-2">{students.length}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-muted-foreground">Avg Resume Score</p>
          <p className="text-3xl font-bold text-secondary mt-2">{avgResumeScore}%</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-muted-foreground">Avg Test Score</p>
          <p className="text-3xl font-bold text-accent mt-2">{avgTestScore}%</p>
        </Card>
      </div>

      {/* Add New Student Form */}
      {isAddingNew && (
        <Card className="p-6 border-l-4 border-l-pink-500">
          <h2 className="text-xl font-bold mb-4">
            {editingId ? 'Edit Student' : 'Add New Student'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground">Name *</label>
                <Input
                  placeholder="Student Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Email *</label>
                <Input
                  type="email"
                  placeholder="student@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Phone</label>
                <Input
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Status</label>
                <select
                  className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="">Select Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Completed">Completed</option>
                  <option value="On Hold">On Hold</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Join Date</label>
                <Input
                  type="date"
                  value={formData.joinDate}
                  onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Resume Score (%)</label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="0-100"
                  value={formData.resumeScore}
                  onChange={(e) => setFormData({ ...formData, resumeScore: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Test Score (%)</label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="0-100"
                  value={formData.testScore}
                  onChange={(e) => setFormData({ ...formData, testScore: e.target.value })}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button type="submit" className="bg-primary text-white">
                {editingId ? 'Update Student' : 'Add Student'}
              </Button>
              <Button type="button" variant="outline" onClick={resetForm}>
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
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
        </div>
        <div className="flex gap-2">
          <Button
            onClick={handleExport}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Download size={18} /> Export
          </Button>
          {!isAddingNew && (
            <Button
              onClick={() => setIsAddingNew(true)}
              className="bg-primary text-white flex items-center gap-2"
            >
              <Plus size={20} /> Add Student
            </Button>
          )}
        </div>
      </div>

      {/* Status Filter */}
      <div className="flex gap-2 overflow-x-auto">
        <Button
          variant={filterStatus === 'All' ? 'default' : 'outline'}
          onClick={() => setFilterStatus('All')}
          className="whitespace-nowrap"
        >
          All ({students.length})
        </Button>
        {statuses.map((status) => (
          <Button
            key={status}
            variant={filterStatus === status ? 'default' : 'outline'}
            onClick={() => setFilterStatus(status)}
            className="whitespace-nowrap"
          >
            {status} ({students.filter((s) => s.status === status).length})
          </Button>
        ))}
      </div>

      {/* Students Table */}
      <div className="overflow-x-auto">
        {filteredStudents.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No students found.</p>
          </Card>
        ) : (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary/20">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Name</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Email</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Phone</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Resume</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Test</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-secondary/10 transition-colors">
                      <td className="px-6 py-4 text-sm text-foreground font-medium">{student.name}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground flex items-center gap-2">
                        <Mail size={14} /> {student.email}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{student.phone}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded text-xs font-semibold ${
                            student.status === 'Active'
                              ? 'bg-green-100 text-green-800'
                              : student.status === 'Inactive'
                              ? 'bg-red-100 text-red-800'
                              : student.status === 'Completed'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {student.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${student.resumeScore}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold">{student.resumeScore}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-green-600 h-2 rounded-full"
                              style={{ width: `${student.testScore}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold">{student.testScore}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(student)}
                            className="flex items-center gap-1"
                          >
                            <Edit2 size={14} /> Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(student.id)}
                            className="text-destructive hover:bg-destructive hover:text-white flex items-center gap-1"
                          >
                            <Trash2 size={14} /> Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
