'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { getInterviewQuestions, addInterviewQuestion, updateInterviewQuestion, deleteInterviewQuestion, InterviewQuestion } from '@/lib/admin-storage';
import { Trash2, Edit2, Plus, Search } from 'lucide-react';

export default function InterviewManager() {
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    type: '',
    question: '',
    expectedAnswer: '',
    tips: ['', '', ''],
    difficulty: '',
  });

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = () => {
    setQuestions(getInterviewQuestions());
  };

  const resetForm = () => {
    setFormData({
      type: '',
      question: '',
      expectedAnswer: '',
      tips: ['', '', ''],
      difficulty: '',
    });
    setIsAddingNew(false);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.question || !formData.type) {
      setMessage({ type: 'error', text: 'Please fill in required fields' });
      return;
    }

    const tipsArray = formData.tips.filter((tip) => tip.trim() !== '');

    if (editingId) {
      updateInterviewQuestion(editingId, {
        ...formData,
        tips: tipsArray,
      } as Partial<InterviewQuestion>);
      setMessage({ type: 'success', text: 'Question updated successfully!' });
    } else {
      addInterviewQuestion({
        ...formData,
        tips: tipsArray,
      } as Omit<InterviewQuestion, 'id'>);
      setMessage({ type: 'success', text: 'Question added successfully!' });
    }

    loadQuestions();
    resetForm();
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEdit = (question: InterviewQuestion) => {
    setFormData({
      type: question.type,
      question: question.question,
      expectedAnswer: question.expectedAnswer,
      tips: [...question.tips, '', '', ''].slice(0, 3),
      difficulty: question.difficulty,
    });
    setEditingId(question.id);
    setIsAddingNew(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this question?')) {
      deleteInterviewQuestion(id);
      loadQuestions();
      setMessage({ type: 'success', text: 'Question deleted successfully!' });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const filteredQuestions = questions.filter(
    (q) =>
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const interviewTypes = ['HR', 'Technical', 'Managerial'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Mock Interview Management</h1>
        <p className="text-muted-foreground">Create and manage interview questions</p>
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

      {/* Add New Question Form */}
      {isAddingNew && (
        <Card className="p-6 border-l-4 border-l-purple-500">
          <h2 className="text-xl font-bold mb-4">
            {editingId ? 'Edit Interview Question' : 'Add New Interview Question'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground">Interview Type *</label>
                <select
                  className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="">Select Type</option>
                  {interviewTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Difficulty</label>
                <Input
                  placeholder="e.g., Easy, Medium, Hard"
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Question *</label>
              <textarea
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
                placeholder="Enter the interview question"
                rows={2}
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Expected Answer</label>
              <textarea
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
                placeholder="What should a good answer include?"
                rows={3}
                value={formData.expectedAnswer}
                onChange={(e) => setFormData({ ...formData, expectedAnswer: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Tips for Answering</label>
              <div className="space-y-2">
                {formData.tips.map((tip, idx) => (
                  <Input
                    key={idx}
                    placeholder={`Tip ${idx + 1}`}
                    value={tip}
                    onChange={(e) => {
                      const newTips = [...formData.tips];
                      newTips[idx] = e.target.value;
                      setFormData({ ...formData, tips: newTips });
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button type="submit" className="bg-primary text-white">
                {editingId ? 'Update Question' : 'Add Question'}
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
            placeholder="Search interview questions..."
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
            <Plus size={20} /> Add Question
          </Button>
        )}
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No questions found. Create one to get started!</p>
          </Card>
        ) : (
          filteredQuestions.map((question) => (
            <Card key={question.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex gap-2 mb-2">
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded font-semibold">
                      {question.type}
                    </span>
                    {question.difficulty && (
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded font-semibold">
                        {question.difficulty}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">{question.question}</h3>
                  {question.expectedAnswer && (
                    <div className="bg-blue-50 p-3 rounded mb-2">
                      <p className="text-sm font-semibold text-blue-900">Expected Answer:</p>
                      <p className="text-sm text-blue-800 mt-1">{question.expectedAnswer}</p>
                    </div>
                  )}
                  {question.tips.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-1">Tips:</p>
                      <ul className="list-disc list-inside space-y-1">
                        {question.tips.map((tip, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground">
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(question)}
                    className="flex items-center gap-2"
                  >
                    <Edit2 size={16} /> Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(question.id)}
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
