'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {
  Award,
  Clock,
  CheckCircle2,
  AlertCircle,
  Timer,
  Play,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const tests = [
  {
    id: 1,
    title: 'Quantitative Aptitude Test 1',
    category: 'Quantitative',
    difficulty: 'Easy',
    questions: 30,
    timeLimit: 30,
    passingScore: 60,
    totalAttempts: 2,
    bestScore: 75,
    status: 'completed',
  },
  {
    id: 2,
    title: 'Logical Reasoning Test 1',
    category: 'Logical',
    difficulty: 'Medium',
    questions: 25,
    timeLimit: 25,
    passingScore: 60,
    totalAttempts: 1,
    bestScore: 68,
    status: 'completed',
  },
  {
    id: 3,
    title: 'Verbal Ability Test 1',
    category: 'Verbal',
    difficulty: 'Medium',
    questions: 30,
    timeLimit: 30,
    passingScore: 60,
    totalAttempts: 0,
    bestScore: 0,
    status: 'available',
  },
  {
    id: 4,
    title: 'Data Interpretation Test 1',
    category: 'Data',
    difficulty: 'Hard',
    questions: 20,
    timeLimit: 25,
    passingScore: 60,
    totalAttempts: 0,
    bestScore: 0,
    status: 'available',
  },
];

const sampleQuestions = [
  {
    id: 1,
    question: 'If a train travels at 60 km/h for 2 hours, what distance does it cover?',
    options: ['100 km', '120 km', '150 km', '180 km'],
    correct: 1,
    explanation: 'Distance = Speed × Time = 60 × 2 = 120 km',
  },
  {
    id: 2,
    question: 'What is the value of (15 + 25) × 2?',
    options: ['70', '80', '90', '100'],
    correct: 1,
    explanation: '(15 + 25) × 2 = 40 × 2 = 80',
  },
];

export default function AptitudePage() {
  const [testMode, setTestMode] = useState<'list' | 'test'>('list');
  const [selectedTest, setSelectedTest] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds

  const startTest = (testId: number) => {
    setSelectedTest(testId);
    setTestMode('test');
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  const goBackToList = () => {
    setTestMode('list');
    setSelectedTest(null);
  };

  return (
    <div className="p-4 md:p-8 space-y-8">
      {testMode === 'list' ? (
        <>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Aptitude Tests</h1>
            <p className="text-muted-foreground">Practice timed aptitude tests for placements</p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-card border-primary/20">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">Tests Completed</p>
                    <p className="text-2xl font-bold text-foreground mt-2">2</p>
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
                    <p className="text-2xl font-bold text-foreground mt-2">71.5%</p>
                  </div>
                  <Award className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-primary/20">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">Best Score</p>
                    <p className="text-2xl font-bold text-foreground mt-2">75%</p>
                  </div>
                  <AlertCircle className="w-8 h-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-primary/20">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">Tests Available</p>
                    <p className="text-2xl font-bold text-foreground mt-2">4</p>
                  </div>
                  <Clock className="w-8 h-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tests List */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-muted">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="quantitative">Quantitative</TabsTrigger>
              <TabsTrigger value="logical">Logical</TabsTrigger>
              <TabsTrigger value="verbal">Verbal</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {tests.map((test) => (
                <Card
                  key={test.id}
                  className="hover:border-primary/50 hover:shadow-md transition-all bg-card border-primary/20"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle>{test.title}</CardTitle>
                        <CardDescription className="text-xs mt-1">
                          {test.category} • {test.difficulty} Level
                        </CardDescription>
                      </div>
                      {test.status === 'completed' && (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground font-medium">Questions</p>
                        <p className="text-lg font-bold">{test.questions}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground font-medium">Time Limit</p>
                        <p className="text-lg font-bold">{test.timeLimit}m</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground font-medium">Passing Score</p>
                        <p className="text-lg font-bold">{test.passingScore}%</p>
                      </div>
                    </div>

                    {test.totalAttempts > 0 && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">Best Score</span>
                          <span className="text-primary font-bold">{test.bestScore}%</span>
                        </div>
                        <Progress value={test.bestScore} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          {test.totalAttempts} attempt{test.totalAttempts > 1 ? 's' : ''}
                        </p>
                      </div>
                    )}

                    <Button
                      onClick={() => startTest(test.id)}
                      className="w-full bg-primary hover:bg-primary/90"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      {test.totalAttempts > 0 ? 'Take Again' : 'Start Test'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="quantitative" className="space-y-4">
              {tests
                .filter((t) => t.category === 'Quantitative')
                .map((test) => (
                  <Card key={test.id} className="bg-card border-primary/20">
                    <CardHeader>
                      <CardTitle>{test.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Button
                        onClick={() => startTest(test.id)}
                        className="w-full bg-primary"
                      >
                        Start Test
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </TabsContent>
          </Tabs>
        </>
      ) : (
        <>
          {/* Test Mode */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={goBackToList} className="border-primary">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Tests
              </Button>
              <div className="flex items-center gap-2 bg-card border border-primary/20 rounded-lg px-4 py-2">
                <Timer className="w-5 h-5 text-orange-600" />
                <span className="font-semibold">
                  {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Progress */}
            <Card className="bg-card border-primary/20">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">
                      Question {currentQuestion + 1} of {sampleQuestions.length}
                    </span>
                    <span className="text-sm text-primary font-bold">
                      {Math.round(((currentQuestion + 1) / sampleQuestions.length) * 100)}%
                    </span>
                  </div>
                  <Progress value={((currentQuestion + 1) / sampleQuestions.length) * 100} />
                </div>
              </CardContent>
            </Card>

            {/* Question */}
            <Card className="bg-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">
                  {sampleQuestions[currentQuestion].question}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Options */}
                <RadioGroup value={selectedAnswer?.toString()} onValueChange={(v) => setSelectedAnswer(parseInt(v))}>
                  <div className="space-y-3">
                    {sampleQuestions[currentQuestion].options.map((option, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                          selectedAnswer === idx
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        } ${
                          showExplanation && idx === sampleQuestions[currentQuestion].correct
                            ? 'border-green-500 bg-green-50'
                            : ''
                        } ${
                          showExplanation && selectedAnswer === idx && idx !== sampleQuestions[currentQuestion].correct
                            ? 'border-destructive bg-destructive/10'
                            : ''
                        }`}
                      >
                        <RadioGroupItem value={idx.toString()} id={`option-${idx}`} />
                        <Label htmlFor={`option-${idx}`} className="flex-1 cursor-pointer">
                          {option}
                        </Label>
                        {showExplanation && idx === sampleQuestions[currentQuestion].correct && (
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        )}
                      </div>
                    ))}
                  </div>
                </RadioGroup>

                {/* Explanation */}
                {showExplanation && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm font-semibold text-blue-900 mb-2">Explanation:</p>
                    <p className="text-sm text-blue-800">
                      {sampleQuestions[currentQuestion].explanation}
                    </p>
                  </div>
                )}

                {/* Navigation */}
                <div className="flex gap-2 justify-between">
                  <Button
                    onClick={() => {
                      setCurrentQuestion(Math.max(0, currentQuestion - 1));
                      setShowExplanation(false);
                      setSelectedAnswer(null);
                    }}
                    disabled={currentQuestion === 0}
                    variant="outline"
                    className="border-primary"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>

                  {!showExplanation && (
                    <Button
                      onClick={() => setShowExplanation(true)}
                      disabled={selectedAnswer === null}
                      className="flex-1 bg-primary hover:bg-primary/90"
                    >
                      Show Explanation
                    </Button>
                  )}

                  <Button
                    onClick={() => {
                      if (currentQuestion < sampleQuestions.length - 1) {
                        setCurrentQuestion(currentQuestion + 1);
                        setShowExplanation(false);
                        setSelectedAnswer(null);
                      }
                    }}
                    disabled={currentQuestion === sampleQuestions.length - 1 || !showExplanation}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
