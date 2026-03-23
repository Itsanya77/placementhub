'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  BarChart3,
  BookOpen,
  Briefcase,
  FileText,
  Brain,
  Award,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface UserData {
  email: string;
  fullName?: string;
  role: string;
}

const stats = [
  {
    title: 'Profile Completion',
    value: '75%',
    icon: FileText,
    color: 'bg-blue-100 text-blue-700',
  },
  {
    title: 'Tests Completed',
    value: '5',
    icon: Award,
    color: 'bg-green-100 text-green-700',
  },
  {
    title: 'Interview Score',
    value: '4.2/5',
    icon: Brain,
    color: 'bg-purple-100 text-purple-700',
  },
  {
    title: 'Learning Hours',
    value: '42',
    icon: BookOpen,
    color: 'bg-orange-100 text-orange-700',
  },
];

const modules = [
  {
    title: 'Resume Builder',
    description: 'Create and optimize your resume with AI suggestions',
    icon: FileText,
    href: '/dashboard/resume',
    status: 'In Progress',
    progress: 75,
  },
  {
    title: 'Placement Prep',
    description: 'Technical and aptitude preparation for placements',
    icon: Briefcase,
    href: '/dashboard/prep',
    status: 'Active',
    progress: 45,
  },
  {
    title: 'Mock Interviews',
    description: 'Practice interviews with AI feedback',
    icon: Brain,
    href: '/dashboard/interview',
    status: 'Available',
    progress: 20,
  },
  {
    title: 'Learning Modules',
    description: 'Comprehensive learning resources and courses',
    icon: BookOpen,
    href: '/dashboard/learning',
    status: 'Available',
    progress: 60,
  },
  {
    title: 'Aptitude Tests',
    description: 'Quantitative, logical, and verbal aptitude tests',
    icon: Award,
    href: '/dashboard/aptitude',
    status: 'Available',
    progress: 30,
  },
  {
    title: 'AI ChatBot',
    description: 'Get instant answers to placement-related questions',
    icon: BarChart3,
    href: '/dashboard/chatbot',
    status: 'Available',
    progress: 0,
  },
];

const recentActivities = [
  { type: 'completed', title: 'Completed Logical Reasoning Test', time: '2 hours ago' },
  { type: 'updated', title: 'Resume updated successfully', time: '5 hours ago' },
  { type: 'started', title: 'Started Data Structures course', time: '1 day ago' },
  { type: 'completed', title: 'Mock interview conducted', time: '2 days ago' },
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch {
        localStorage.removeItem('user');
        router.push('/');
      }
    } else {
      router.push('/');
    }
  }, [router]);

  if (!user) return null;

  return (
    <div className="p-4 md:p-8 space-y-8">
      {/* Welcome Section */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Track your progress and prepare for placement success
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="bg-card border-primary/20">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground mt-2">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Modules Grid */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-foreground mb-4">Learning Modules</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {modules.map((module) => {
                const Icon = module.icon;
                return (
                  <Card
                    key={module.title}
                    className="hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group bg-card border-primary/20"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg">{module.title}</CardTitle>
                          <CardDescription className="text-xs">
                            {module.description}
                          </CardDescription>
                        </div>
                        <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <Badge
                          variant="outline"
                          className={
                            module.status === 'In Progress'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : module.status === 'Active'
                                ? 'bg-green-50 text-green-700 border-green-200'
                                : 'bg-gray-50 text-gray-700 border-gray-200'
                          }
                        >
                          {module.status}
                        </Badge>
                      </div>
                      <Progress value={module.progress} className="h-2" />
                      <p className="text-xs text-muted-foreground">{module.progress}% complete</p>
                      <Link href={module.href}>
                        <Button
                          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm"
                          size="sm"
                        >
                          {module.progress === 0 ? 'Start Now' : 'Continue'}
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Placement Readiness
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Overall Score</span>
                  <span className="text-lg font-bold text-primary">72%</span>
                </div>
                <Progress value={72} className="h-2" />
              </div>
              <div className="pt-4 border-t border-border">
                <h4 className="text-sm font-semibold mb-3">Areas to Focus</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <AlertCircle className="w-4 h-4 text-destructive" />
                    <span className="text-muted-foreground">Verbal Communication</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <AlertCircle className="w-4 h-4 text-destructive" />
                    <span className="text-muted-foreground">System Design</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="text-muted-foreground">Data Structures</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {recentActivities.map((activity, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm">
                    <div
                      className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                        activity.type === 'completed'
                          ? 'bg-green-600'
                          : activity.type === 'updated'
                            ? 'bg-blue-600'
                            : 'bg-orange-600'
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-foreground font-medium">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
