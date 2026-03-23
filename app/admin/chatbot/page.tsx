'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { getChatbotFAQs, addChatbotFAQ, updateChatbotFAQ, deleteChatbotFAQ, ChatbotFAQ } from '@/lib/admin-storage';
import { Trash2, Edit2, Plus, Search, ArrowUp, ArrowDown } from 'lucide-react';

export default function ChatbotManager() {
  const [faqs, setFAQs] = useState<ChatbotFAQ[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    question: '',
    answer: '',
    category: '',
    priority: 1,
  });

  useEffect(() => {
    loadFAQs();
  }, []);

  const loadFAQs = () => {
    const data = getChatbotFAQs().sort((a, b) => a.priority - b.priority);
    setFAQs(data);
  };

  const resetForm = () => {
    setFormData({
      question: '',
      answer: '',
      category: '',
      priority: 1,
    });
    setIsAddingNew(false);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.question || !formData.answer) {
      setMessage({ type: 'error', text: 'Please fill in required fields' });
      return;
    }

    if (editingId) {
      updateChatbotFAQ(editingId, formData as Partial<ChatbotFAQ>);
      setMessage({ type: 'success', text: 'FAQ updated successfully!' });
    } else {
      addChatbotFAQ(formData as Omit<ChatbotFAQ, 'id'>);
      setMessage({ type: 'success', text: 'FAQ added successfully!' });
    }

    loadFAQs();
    resetForm();
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEdit = (faq: ChatbotFAQ) => {
    setFormData({
      question: faq.question,
      answer: faq.answer,
      category: faq.category,
      priority: faq.priority,
    });
    setEditingId(faq.id);
    setIsAddingNew(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this FAQ?')) {
      deleteChatbotFAQ(id);
      loadFAQs();
      setMessage({ type: 'success', text: 'FAQ deleted successfully!' });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handlePriorityChange = (id: string, direction: 'up' | 'down') => {
    const currentFAQ = faqs.find((f) => f.id === id);
    if (!currentFAQ) return;

    const newPriority = direction === 'up' ? currentFAQ.priority - 1 : currentFAQ.priority + 1;
    if (newPriority < 1) return;

    updateChatbotFAQ(id, { priority: newPriority });
    loadFAQs();
  };

  const filteredFAQs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = Array.from(new Set(faqs.map((f) => f.category).filter(Boolean)));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Chatbot Management</h1>
        <p className="text-muted-foreground">Configure FAQs and chatbot responses</p>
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

      {/* Add New FAQ Form */}
      {isAddingNew && (
        <Card className="p-6 border-l-4 border-l-orange-500">
          <h2 className="text-xl font-bold mb-4">
            {editingId ? 'Edit FAQ' : 'Add New FAQ'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground">Category</label>
                <Input
                  placeholder="e.g., Preparation, Technical, General"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Priority</label>
                <Input
                  type="number"
                  min="1"
                  placeholder="1"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) || 1 })}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Question *</label>
              <Input
                placeholder="What is the common question?"
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Answer *</label>
              <textarea
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
                placeholder="Provide a detailed answer"
                rows={4}
                value={formData.answer}
                onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit" className="bg-primary text-white">
                {editingId ? 'Update FAQ' : 'Add FAQ'}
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
            placeholder="Search FAQs..."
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
            <Plus size={20} /> Add FAQ
          </Button>
        )}
      </div>

      {/* Category Filter */}
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <span className="text-sm font-medium text-foreground flex items-center">Categories:</span>
          {categories.map((cat) => (
            <span key={cat} className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded">
              {cat}
            </span>
          ))}
        </div>
      )}

      {/* FAQs List */}
      <div className="space-y-4">
        {filteredFAQs.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No FAQs found. Create one to get started!</p>
          </Card>
        ) : (
          filteredFAQs.map((faq, idx) => (
            <Card key={faq.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex gap-2 mb-2">
                    {faq.category && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded font-semibold">
                        {faq.category}
                      </span>
                    )}
                    <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded font-semibold">
                      Priority: {faq.priority}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{faq.answer}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <div className="flex flex-col gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handlePriorityChange(faq.id, 'up')}
                      className="p-1"
                      disabled={idx === 0}
                    >
                      <ArrowUp size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handlePriorityChange(faq.id, 'down')}
                      className="p-1"
                      disabled={idx === filteredFAQs.length - 1}
                    >
                      <ArrowDown size={16} />
                    </Button>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(faq)}
                    className="flex items-center gap-2"
                  >
                    <Edit2 size={16} /> Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(faq.id)}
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
