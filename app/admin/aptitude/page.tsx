'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { getAptitudeQuestions, addAptitudeQuestion, updateAptitudeQuestion, deleteAptitudeQuestion, AptitudeQuestion } from '@/lib/admin-storage';
import { Trash2, Edit2, Plus, Search } from 'lucide-react';

export default function AptitudeManager() {
  const [questions, setQuestions] = useState<AptitudeQuestion[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    category: '',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    explanation: '',
    difficulty: '',
  });

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = () => {
    setQuestions(getAptitudeQuestions());
  };

  const resetForm = () => {
    setFormData({
      category: '',
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      explanation: '',
      difficulty: '',
    });
    setIsAddingNew(false);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.question || !formData.category || formData.options.some(o => !o)) {
      setMessage({ type: 'error', text: 'Please fill in all required fields' });
      return;
    }

    if (editingId) {
      updateAptitudeQuestion(editingId, {
        ...formData,
        correctAnswer: parseInt(formData.correctAnswer.toString()),
      } as Partial<AptitudeQuestion>);
      setMessage({ type: 'success', text: 'Question updated successfully!' });
    } else {
      addAptitudeQuestion({
        ...formData,
        correctAnswer: parseInt(formData.correctAnswer.toString()),
      } as Omit<AptitudeQuestion, 'id'>);
      setMessage({ type: 'success', text: 'Question added successfully!' });
    }

    loadQuestions();
    resetForm();
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEdit = (question: AptitudeQuestion) => {
    setFormData({
      category: question.category,
      question: question.question,
      options: question.options,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      difficulty: question.difficulty,
    });
    setEditingId(question.id);
    setIsAddingNew(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this question?')) {
      deleteAptitudeQuestion(id);
      loadQuestions();
      setMessage({ type: 'success', text: 'Question deleted successfully!' });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const filteredQuestions = questions.filter(
    (q) =>
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Aptitude Tests Management</h1>
        <p className="text-muted-foreground">Create and manage aptitude test questions</p>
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
        <Card className="p-6 border-l-4 border-l-green-500">
          <h2 className="text-xl font-bold mb-4">
            {editingId ? 'Edit Question' : 'Add New Question'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground">Category *</label>
                <Input
                  placeholder="e.g., Quantitative, Logical, Verbal"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Difficulty *</label>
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
                placeholder="Enter the question"
                rows={2}
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Options *</label>
              <div className="space-y-2">
                {formData.options.map((option, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-muted-foreground w-6">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <Input
                      placeholder={`Option ${idx + 1}`}
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...formData.options];
                        newOptions[idx] = e.target.value;
                        setFormData({ ...formData, options: newOptions });
                      }}
                    />
                    {idx === formData.correctAnswer && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                        Correct
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Correct Answer *</label>
              <div className="flex gap-2">
                {formData.options.map((_, idx) => (
                  <Button
                    key={idx}
                    type="button"
                    variant={formData.correctAnswer === idx ? 'default' : 'outline'}
                    onClick={() => setFormData({ ...formData, correctAnswer: idx })}
                    className="w-12"
                  >
                    {String.fromCharCode(65 + idx)}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Explanation</label>
              <textarea
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
                placeholder="Explain the correct answer"
                rows={2}
                value={formData.explanation}
                onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
              />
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
            placeholder="Search questions..."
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
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded font-semibold">
                      {question.category}
                    </span>
                    <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded font-semibold">
                      {question.difficulty}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">{question.question}</h3>
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    {question.options.map((option, idx) => (
                      <div
                        key={idx}
                        className={`p-2 rounded text-sm ${
                          idx === question.correctAnswer
                            ? 'bg-green-100 text-green-800 font-semibold'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}. {option}
                      </div>
                    ))}
                  </div>
                  {question.explanation && (
                    <p className="text-xs text-muted-foreground mt-2">
                      <span className="font-semibold">Explanation:</span> {question.explanation}
                    </p>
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
