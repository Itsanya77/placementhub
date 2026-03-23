'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { getCourses, getAptitudeQuestions, getInterviewQuestions, getChatbotFAQs, getStudents } from '@/lib/admin-storage';
import { BookOpen, FileText, MessageSquare, Users, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    courses: 0,
    questions: 0,
    interviews: 0,
    faqs: 0,
    students: 0,
  });

  useEffect(() => {
    const courses = getCourses();
    const questions = getAptitudeQuestions();
    const interviews = getInterviewQuestions();
    const faqs = getChatbotFAQs();
    const students = getStudents();

    setStats({
      courses: courses.length,
      questions: questions.length,
      interviews: interviews.length,
      faqs: faqs.length,
      students: students.length,
    });
  }, []);

  const statCards = [
    {
      title: 'Learning Materials',
      value: stats.courses,
      icon: BookOpen,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Aptitude Questions',
      value: stats.questions,
      icon: FileText,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Interview Questions',
      value: stats.interviews,
      icon: MessageSquare,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Chatbot FAQs',
      value: stats.faqs,
      icon: MessageSquare,
      color: 'bg-orange-100 text-orange-600',
    },
    {
      title: 'Active Students',
      value: stats.students,
      icon: Users,
      color: 'bg-pink-100 text-pink-600',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage your placement preparation platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon size={24} />
                </div>
                <TrendingUp className="text-green-500" size={20} />
              </div>
              <h3 className="text-sm text-muted-foreground">{stat.title}</h3>
              <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
            </Card>
          );
        })}
      </div>

      {/* Quick Stats */}
      <Card className="p-8 bg-gradient-to-r from-primary to-secondary text-white">
        <h2 className="text-2xl font-bold mb-4">Platform Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-white/80 mb-2">Total Resources</p>
            <p className="text-4xl font-bold">{stats.courses + stats.questions + stats.interviews}</p>
          </div>
          <div>
            <p className="text-white/80 mb-2">Support Items</p>
            <p className="text-4xl font-bold">{stats.faqs}</p>
          </div>
        </div>
        <p className="text-white/70 text-sm mt-6">
          You have {stats.students} active students using the platform with {stats.courses} courses and {stats.interviews} interview questions.
        </p>
      </Card>

      {/* Management Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500">
          <h3 className="text-lg font-bold text-foreground mb-2">Learning Materials</h3>
          <p className="text-muted-foreground text-sm mb-4">Manage courses and training resources</p>
          <a href="/admin/learning" className="text-primary font-semibold hover:underline">
            Manage →
          </a>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-500">
          <h3 className="text-lg font-bold text-foreground mb-2">Aptitude Tests</h3>
          <p className="text-muted-foreground text-sm mb-4">Create and edit aptitude questions</p>
          <a href="/admin/aptitude" className="text-primary font-semibold hover:underline">
            Manage →
          </a>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-purple-500">
          <h3 className="text-lg font-bold text-foreground mb-2">Mock Interviews</h3>
          <p className="text-muted-foreground text-sm mb-4">Setup interview questions and rounds</p>
          <a href="/admin/interview" className="text-primary font-semibold hover:underline">
            Manage →
          </a>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-orange-500">
          <h3 className="text-lg font-bold text-foreground mb-2">Chatbot</h3>
          <p className="text-muted-foreground text-sm mb-4">Configure FAQs and chatbot responses</p>
          <a href="/admin/chatbot" className="text-primary font-semibold hover:underline">
            Manage →
          </a>
        </Card>
      </div>
    </div>
  );
}
