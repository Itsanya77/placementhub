'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Video,
  Mic,
  MessageSquare,
  Clock,
  Star,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Play,
  BarChart3,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const interviewTypes = [
  {
    id: 1,
    title: 'HR Round',
    description: 'Behavioral questions and communication assessment',
    duration: '30 mins',
    questions: 8,
    difficulty: 'Easy',
    completed: 2,
    totalAttempts: 3,
    score: 8.5,
  },
  {
    id: 2,
    title: 'Technical Round',
    description: 'Coding problems and technical concepts',
    duration: '60 mins',
    questions: 5,
    difficulty: 'Hard',
    completed: 1,
    totalAttempts: 2,
    score: 7.2,
  },
  {
    id: 3,
    title: 'Managerial Round',
    description: 'Leadership and decision-making scenarios',
    duration: '45 mins',
    questions: 6,
    difficulty: 'Intermediate',
    completed: 0,
    totalAttempts: 0,
    score: 0,
  },
];

const questions = [
  {
    id: 1,
    type: 'HR',
    question: 'Tell me about yourself',
    preparationTips:
      'Focus on your background, key achievements, and why you are interested in the role.',
  },
  {
    id: 2,
    type: 'HR',
    question: 'Why do you want to join our company?',
    preparationTips: 'Research the company thoroughly and align your goals with company values.',
  },
  {
    id: 3,
    type: 'Technical',
    question: 'Implement a function to reverse a linked list',
    preparationTips: 'Practice data structure manipulation and explain your approach clearly.',
  },
  {
    id: 4,
    type: 'Technical',
    question: 'Design a URL shortening service',
    preparationTips: 'Think about scalability, database design, and distributed systems.',
  },
  {
    id: 5,
    type: 'Managerial',
    question: 'How do you handle conflicts in a team?',
    preparationTips: 'Give a specific example and focus on collaboration and problem-solving.',
  },
];

const feedbackTemplate = [
  {
    metric: 'Communication',
    score: 7.5,
    feedback: 'Good clarity, but could improve pace and avoid filler words',
  },
  { metric: 'Technical Knowledge', score: 8.2, feedback: 'Strong grasp of concepts' },
  {
    metric: 'Problem-solving',
    score: 7.8,
    feedback: 'Logical approach, consider edge cases',
  },
  {
    metric: 'Confidence',
    score: 7.0,
    feedback: 'Moderate confidence, need to work on eye contact and posture',
  },
];

export default function InterviewPage() {
  const [selectedRound, setSelectedRound] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Mock Interview Practice</h1>
        <p className="text-muted-foreground">
          Practice real interview scenarios with AI-powered feedback
        </p>
      </div>

      <Tabs defaultValue="rounds" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-muted">
          <TabsTrigger value="rounds">Interview Rounds</TabsTrigger>
          <TabsTrigger value="questions">Practice Questions</TabsTrigger>
        </TabsList>

        {/* Interview Rounds */}
        <TabsContent value="rounds" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {interviewTypes.map((round) => (
              <Card
                key={round.id}
                className="hover:border-primary/50 hover:shadow-md transition-all bg-card border-primary/20 cursor-pointer"
                onClick={() => setSelectedRound(round.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle>{round.title}</CardTitle>
                      <CardDescription className="text-xs mt-1">
                        {round.description}
                      </CardDescription>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        round.difficulty === 'Easy'
                          ? 'bg-green-100 text-green-700'
                          : round.difficulty === 'Intermediate'
                            ? 'bg-orange-100 text-orange-700'
                            : 'bg-destructive/10 text-destructive'
                      }
                    >
                      {round.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{round.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-muted-foreground" />
                      <span>{round.questions} Questions</span>
                    </div>
                  </div>

                  {round.completed > 0 ? (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Completed: {round.completed}</span>
                        <span className="text-sm font-bold text-primary">Avg: {round.score}/10</span>
                      </div>
                      <Progress value={round.score * 10} className="h-2" />
                    </div>
                  ) : (
                    <div className="py-2">
                      <p className="text-sm text-muted-foreground">Not started yet</p>
                    </div>
                  )}

                  <Button className="w-full bg-primary hover:bg-primary/90">
                    <Play className="w-4 h-4 mr-2" />
                    {round.completed > 0 ? 'Retake Interview' : 'Start Interview'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {selectedRound && (
            <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-primary" />
                  {interviewTypes.find((r) => r.id === selectedRound)?.title} Feedback
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {feedbackTemplate.map((item) => (
                    <div
                      key={item.metric}
                      className="bg-card border border-primary/20 rounded-lg p-4 space-y-2"
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-semibold">{item.metric}</span>
                        <div className="flex items-center gap-1">
                          <span className="text-primary font-bold">{item.score.toFixed(1)}</span>
                          <span className="text-xs text-muted-foreground">/10</span>
                        </div>
                      </div>
                      <Progress value={item.score * 10} className="h-2" />
                      <p className="text-xs text-muted-foreground">{item.feedback}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Practice Questions */}
        <TabsContent value="questions" className="space-y-4">
          <div className="space-y-4">
            {questions.map((q) => (
              <Card key={q.id} className="bg-card border-primary/20">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{q.type}</Badge>
                      </div>
                      <CardTitle className="text-lg">{q.question}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm font-semibold text-blue-900 mb-2">Preparation Tips:</p>
                    <p className="text-sm text-blue-800">{q.preparationTips}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="border-primary">
                      <Mic className="w-4 h-4 mr-2" />
                      Record Answer
                    </Button>
                    <Button variant="outline" className="border-primary">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      View Sample
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Statistics */}
      <Card className="bg-card border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            Interview Statistics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Total Interviews</p>
              <p className="text-3xl font-bold text-foreground">5</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-3xl font-bold text-green-600">3</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Average Score</p>
              <p className="text-3xl font-bold text-primary">7.5/10</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Improvement</p>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <p className="text-3xl font-bold text-green-600">+2.3</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
