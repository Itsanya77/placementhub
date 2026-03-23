'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageSquare, Send, Lightbulb, HelpCircle, Zap } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const suggestedQuestions = [
  'What are the best data structures for interviews?',
  'How do I prepare for system design interviews?',
  'What are common interview questions for freshers?',
  'How to improve my coding speed?',
  'Tips for behavioral interviews?',
];

const faqs = [
  {
    category: 'Technical',
    questions: [
      'What is the time complexity of binary search?',
      'How to reverse a linked list?',
      'What is REST API?',
    ],
  },
  {
    category: 'Placement',
    questions: [
      'When do placements usually happen?',
      'What is the average CTC?',
      'What skills are companies looking for?',
    ],
  },
  {
    category: 'Interview',
    questions: [
      'What should I wear to an interview?',
      'How to answer "Tell me about yourself"?',
      'How long does an interview take?',
    ],
  },
];

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I am PlacementHub AI Assistant. I can help you with placement preparation, technical concepts, interview tips, and more. What would you like to know?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateResponse(input),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setLoading(false);
    }, 1000);
  };

  const generateResponse = (query: string): string => {
    const responses: { [key: string]: string } = {
      'data structures': 'Important data structures for interviews include Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, and Hash Tables. Each has different time and space complexities. Which one would you like to know more about?',
      'system design': 'System Design involves designing scalable and reliable systems. Key concepts include Load Balancing, Caching, Database Sharding, and Microservices. Start by understanding the requirements and then design accordingly.',
      'coding speed': 'To improve your coding speed: 1) Practice regularly, 2) Master common patterns, 3) Use shortcuts and keyboard tricks, 4) Do mock interviews. Focus on accuracy first, then speed will come naturally.',
      'behavioral interviews': 'For behavioral interviews, use the STAR method (Situation, Task, Action, Result). Prepare stories about your projects, leadership, conflict resolution, and learning experiences. Practice common questions like "Tell me about yourself" and "Why do you want to join us?"',
      'freshers': 'For freshers, companies look for: 1) Strong fundamentals in DSA, 2) Problem-solving skills, 3) Communication abilities, 4) Enthusiasm to learn. Focus on building 2-3 solid projects and mastering core concepts.',
      default: 'That\'s a great question! Based on your query, I would recommend focusing on the fundamentals first. Could you please be more specific about what aspect you want to know about? For example, are you interested in technical skills, interview preparation, or placement statistics?',
    };

    const lowerQuery = query.toLowerCase();
    for (const [key, value] of Object.entries(responses)) {
      if (lowerQuery.includes(key)) {
        return value;
      }
    }
    return responses.default;
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <MessageSquare className="w-8 h-8 text-primary" />
          Placement AI Assistant
        </h1>
        <p className="text-muted-foreground">
          Ask questions about placement preparation, technical topics, and interviews
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Chat */}
        <div className="lg:col-span-3 space-y-4">
          <Card className="bg-card border-primary/20 flex flex-col h-[600px]">
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <span className="text-xs opacity-70 mt-1 block">
                        {message.timestamp.toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-muted text-muted-foreground px-4 py-2 rounded-lg">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" />
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse delay-100" />
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse delay-200" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="border-t border-border p-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Ask me anything about placement..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  disabled={loading}
                  className="flex-1"
                />
                <Button
                  onClick={sendMessage}
                  disabled={loading || !input.trim()}
                  className="bg-primary hover:bg-primary/90"
                  size="icon"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Suggested Questions */}
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/30">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-primary" />
                Suggested
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {suggestedQuestions.map((question, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  className="w-full justify-start text-left h-auto p-2 border-primary/30 hover:bg-primary/5 text-xs"
                  onClick={() => handleSuggestedQuestion(question)}
                >
                  {question}
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* FAQs */}
          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                Quick FAQs
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.category} className="space-y-2">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                    {faq.category}
                  </Badge>
                  <ul className="space-y-1 text-xs">
                    {faq.questions.map((q, idx) => (
                      <li key={idx}>
                        <button
                          onClick={() => handleSuggestedQuestion(q)}
                          className="text-muted-foreground hover:text-primary transition-colors text-left"
                        >
                          • {q}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Info */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex gap-2">
                <Zap className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-semibold text-blue-900">Pro Tip:</p>
                  <p className="text-xs text-blue-800 mt-1">
                    The more specific your questions, the better answers you'll get. Try asking about specific topics or scenarios!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
