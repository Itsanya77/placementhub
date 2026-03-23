'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Mail, Phone, MapPin, Briefcase, GraduationCap, Award } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface UserData {
  email: string;
  fullName?: string;
  enrollment?: string;
  branch?: string;
  role: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    cgpa: '',
    graduation: '',
    summary: '',
    skills: [],
    socialLinks: {
      linkedin: '',
      github: '',
      portfolio: '',
    },
  });

  const [achievements, setAchievements] = useState([
    { id: 1, title: 'First Interview Cleared', date: '2024-01-15' },
    { id: 2, title: 'Completed DSA Course', date: '2024-02-20' },
    { id: 3, title: '5-Day Practice Streak', date: '2024-03-10' },
  ]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsed = JSON.parse(userData);
        setUser(parsed);
        setFormData((prev) => ({
          ...prev,
          fullName: parsed.fullName || '',
          email: parsed.email || '',
        }));
      } catch {
        localStorage.removeItem('user');
        router.push('/');
      }
    } else {
      router.push('/');
    }
  }, [router]);

  const saveProfile = () => {
    if (user) {
      localStorage.setItem(
        'user',
        JSON.stringify({
          ...user,
          fullName: formData.fullName,
          phone: formData.phone,
          location: formData.location,
        })
      );
      // Show success message (you could add a toast notification here)
      alert('Profile updated successfully!');
    }
  };

  if (!user) return null;

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Student Profile</h1>
        <p className="text-muted-foreground">Manage your profile and track your achievements</p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-muted">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="edit">Edit Profile</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Profile Card */}
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30">
            <CardContent className="pt-6">
              <div className="flex items-center gap-6">
                <Avatar className="h-20 w-20 bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                    {formData.fullName
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .toUpperCase() || 'ST'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-foreground">{formData.fullName}</h2>
                  <p className="text-muted-foreground">{formData.email}</p>
                  <div className="flex gap-2 mt-3">
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {user.branch || 'CSE'}
                    </Badge>
                    <Badge variant="secondary" className="bg-secondary/10 text-secondary">
                      Enrollment: {user.enrollment || 'N/A'}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-card border-primary/20">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <GraduationCap className="w-4 h-4" />
                    <span className="text-sm">CGPA</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">
                    {formData.cgpa || 'Not set'}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-primary/20">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Award className="w-4 h-4" />
                    <span className="text-sm">Achievements</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{achievements.length}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-primary/20">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Briefcase className="w-4 h-4" />
                    <span className="text-sm">Status</span>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Active
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Social Links */}
          {(formData.socialLinks.linkedin ||
            formData.socialLinks.github ||
            formData.socialLinks.portfolio) && (
            <Card className="bg-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">Social Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {formData.socialLinks.linkedin && (
                  <a
                    href={formData.socialLinks.linkedin}
                    className="text-primary hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                )}
                {formData.socialLinks.github && (
                  <a
                    href={formData.socialLinks.github}
                    className="text-primary hover:underline block"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                )}
                {formData.socialLinks.portfolio && (
                  <a
                    href={formData.socialLinks.portfolio}
                    className="text-primary hover:underline block"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Portfolio
                  </a>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Edit Profile Tab */}
        <TabsContent value="edit" className="space-y-6">
          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FieldGroup>
                <Field>
                  <FieldLabel>Full Name</FieldLabel>
                  <Input
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                  />
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Email</FieldLabel>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Phone</FieldLabel>
                  <Input
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Location</FieldLabel>
                  <Input
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                  />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle>Academic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FieldGroup>
                <Field>
                  <FieldLabel>CGPA</FieldLabel>
                  <Input
                    value={formData.cgpa}
                    onChange={(e) =>
                      setFormData({ ...formData, cgpa: e.target.value })
                    }
                    placeholder="8.5"
                  />
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Expected Graduation</FieldLabel>
                  <Input
                    type="date"
                    value={formData.graduation}
                    onChange={(e) =>
                      setFormData({ ...formData, graduation: e.target.value })
                    }
                  />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle>About You</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FieldGroup>
                <Field>
                  <FieldLabel>Professional Summary</FieldLabel>
                  <Textarea
                    value={formData.summary}
                    onChange={(e) =>
                      setFormData({ ...formData, summary: e.target.value })
                    }
                    placeholder="Tell us about yourself..."
                    rows={4}
                  />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle>Social Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FieldGroup>
                <Field>
                  <FieldLabel>LinkedIn</FieldLabel>
                  <Input
                    value={formData.socialLinks.linkedin}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        socialLinks: {
                          ...formData.socialLinks,
                          linkedin: e.target.value,
                        },
                      })
                    }
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>GitHub</FieldLabel>
                  <Input
                    value={formData.socialLinks.github}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        socialLinks: {
                          ...formData.socialLinks,
                          github: e.target.value,
                        },
                      })
                    }
                    placeholder="https://github.com/yourprofile"
                  />
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Portfolio</FieldLabel>
                  <Input
                    value={formData.socialLinks.portfolio}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        socialLinks: {
                          ...formData.socialLinks,
                          portfolio: e.target.value,
                        },
                      })
                    }
                    placeholder="https://yourportfolio.com"
                  />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>

          <Button onClick={saveProfile} className="w-full bg-primary hover:bg-primary/90 h-11">
            Save Profile
          </Button>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-4">
          {achievements.map((achievement) => (
            <Card key={achievement.id} className="bg-card border-primary/20">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Award className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{achievement.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(achievement.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-700">Unlocked</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
