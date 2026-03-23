'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, FileText, Download, Brain } from 'lucide-react';

interface ResumeData {
  personal: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    summary: string;
  };
  experience: Array<{
    id: string;
    company: string;
    position: string;
    duration: string;
    description: string;
  }>;
  education: Array<{
    id: string;
    institution: string;
    degree: string;
    branch: string;
    year: string;
    cgpa: string;
  }>;
  skills: string[];
  projects: Array<{
    id: string;
    title: string;
    description: string;
    technologies: string;
  }>;
}

export default function ResumePage() {
  const [resumeData, setResumeData] = useState<ResumeData>({
    personal: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
  });

  const [skillInput, setSkillInput] = useState('');
  const [score, setScore] = useState(0);

  const addExperience = () => {
    setResumeData({
      ...resumeData,
      experience: [
        ...resumeData.experience,
        { id: Date.now().toString(), company: '', position: '', duration: '', description: '' },
      ],
    });
  };

  const deleteExperience = (id: string) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.filter((exp) => exp.id !== id),
    });
  };

  const addEducation = () => {
    setResumeData({
      ...resumeData,
      education: [
        ...resumeData.education,
        { id: Date.now().toString(), institution: '', degree: '', branch: '', year: '', cgpa: '' },
      ],
    });
  };

  const deleteEducation = (id: string) => {
    setResumeData({
      ...resumeData,
      education: resumeData.education.filter((edu) => edu.id !== id),
    });
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      setResumeData({
        ...resumeData,
        skills: [...resumeData.skills, skillInput],
      });
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => {
    setResumeData({
      ...resumeData,
      skills: resumeData.skills.filter((s) => s !== skill),
    });
  };

  const addProject = () => {
    setResumeData({
      ...resumeData,
      projects: [
        ...resumeData.projects,
        { id: Date.now().toString(), title: '', description: '', technologies: '' },
      ],
    });
  };

  const deleteProject = (id: string) => {
    setResumeData({
      ...resumeData,
      projects: resumeData.projects.filter((proj) => proj.id !== id),
    });
  };

  const analyzeResume = () => {
    let score = 0;
    if (resumeData.personal.fullName) score += 10;
    if (resumeData.personal.email) score += 10;
    if (resumeData.personal.summary) score += 15;
    if (resumeData.education.length > 0) score += 15;
    if (resumeData.experience.length > 0) score += 20;
    if (resumeData.skills.length > 5) score += 15;
    if (resumeData.projects.length > 0) score += 15;
    setScore(score);
  };

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Resume Builder</h1>
        <p className="text-muted-foreground">
          Create and optimize your resume for placement success
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-5 bg-muted">
              <TabsTrigger value="personal">Personal</TabsTrigger>
              <TabsTrigger value="education">Education</TabsTrigger>
              <TabsTrigger value="experience">Experience</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
            </TabsList>

            {/* Personal Section */}
            <TabsContent value="personal" className="space-y-4">
              <Card className="bg-card border-primary/20">
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Full Name</FieldLabel>
                      <Input
                        placeholder="Your full name"
                        value={resumeData.personal.fullName}
                        onChange={(e) =>
                          setResumeData({
                            ...resumeData,
                            personal: { ...resumeData.personal, fullName: e.target.value },
                          })
                        }
                      />
                    </Field>
                  </FieldGroup>
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Email</FieldLabel>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={resumeData.personal.email}
                        onChange={(e) =>
                          setResumeData({
                            ...resumeData,
                            personal: { ...resumeData.personal, email: e.target.value },
                          })
                        }
                      />
                    </Field>
                  </FieldGroup>
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Phone</FieldLabel>
                      <Input
                        placeholder="+1 (555) 000-0000"
                        value={resumeData.personal.phone}
                        onChange={(e) =>
                          setResumeData({
                            ...resumeData,
                            personal: { ...resumeData.personal, phone: e.target.value },
                          })
                        }
                      />
                    </Field>
                  </FieldGroup>
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Location</FieldLabel>
                      <Input
                        placeholder="City, State"
                        value={resumeData.personal.location}
                        onChange={(e) =>
                          setResumeData({
                            ...resumeData,
                            personal: { ...resumeData.personal, location: e.target.value },
                          })
                        }
                      />
                    </Field>
                  </FieldGroup>
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Professional Summary</FieldLabel>
                      <Textarea
                        placeholder="Brief summary about yourself..."
                        value={resumeData.personal.summary}
                        onChange={(e) =>
                          setResumeData({
                            ...resumeData,
                            personal: { ...resumeData.personal, summary: e.target.value },
                          })
                        }
                        rows={4}
                      />
                    </Field>
                  </FieldGroup>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Education Section */}
            <TabsContent value="education" className="space-y-4">
              <div className="space-y-4">
                {resumeData.education.map((edu, idx) => (
                  <Card key={edu.id} className="bg-card border-primary/20">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-lg">Education {idx + 1}</CardTitle>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteEducation(edu.id)}
                        className="text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <FieldGroup>
                        <Field>
                          <FieldLabel>Institution</FieldLabel>
                          <Input
                            placeholder="University/College name"
                            value={edu.institution}
                            onChange={(e) => {
                              const updated = resumeData.education.map((e) =>
                                e.id === edu.id ? { ...e, institution: e.target.value } : e
                              );
                              setResumeData({ ...resumeData, education: updated });
                            }}
                          />
                        </Field>
                      </FieldGroup>
                      <div className="grid grid-cols-2 gap-4">
                        <FieldGroup>
                          <Field>
                            <FieldLabel>Degree</FieldLabel>
                            <Input
                              placeholder="B.Tech/B.Sc"
                              value={edu.degree}
                              onChange={(e) => {
                                const updated = resumeData.education.map((e) =>
                                  e.id === edu.id ? { ...e, degree: e.target.value } : e
                                );
                                setResumeData({ ...resumeData, education: updated });
                              }}
                            />
                          </Field>
                        </FieldGroup>
                        <FieldGroup>
                          <Field>
                            <FieldLabel>Branch</FieldLabel>
                            <Input
                              placeholder="CSE/ECE/etc"
                              value={edu.branch}
                              onChange={(e) => {
                                const updated = resumeData.education.map((e) =>
                                  e.id === edu.id ? { ...e, branch: e.target.value } : e
                                );
                                setResumeData({ ...resumeData, education: updated });
                              }}
                            />
                          </Field>
                        </FieldGroup>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Button onClick={addEducation} variant="outline" className="w-full border-primary">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Education
                </Button>
              </div>
            </TabsContent>

            {/* Experience Section */}
            <TabsContent value="experience" className="space-y-4">
              <div className="space-y-4">
                {resumeData.experience.map((exp, idx) => (
                  <Card key={exp.id} className="bg-card border-primary/20">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-lg">Experience {idx + 1}</CardTitle>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteExperience(exp.id)}
                        className="text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <FieldGroup>
                        <Field>
                          <FieldLabel>Company</FieldLabel>
                          <Input placeholder="Company name" value={exp.company} />
                        </Field>
                      </FieldGroup>
                      <FieldGroup>
                        <Field>
                          <FieldLabel>Position</FieldLabel>
                          <Input placeholder="Job title" value={exp.position} />
                        </Field>
                      </FieldGroup>
                      <FieldGroup>
                        <Field>
                          <FieldLabel>Duration</FieldLabel>
                          <Input placeholder="Jan 2020 - Dec 2020" value={exp.duration} />
                        </Field>
                      </FieldGroup>
                      <FieldGroup>
                        <Field>
                          <FieldLabel>Description</FieldLabel>
                          <Textarea placeholder="Job responsibilities..." value={exp.description} rows={3} />
                        </Field>
                      </FieldGroup>
                    </CardContent>
                  </Card>
                ))}
                <Button onClick={addExperience} variant="outline" className="w-full border-primary">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Experience
                </Button>
              </div>
            </TabsContent>

            {/* Skills Section */}
            <TabsContent value="skills" className="space-y-4">
              <Card className="bg-card border-primary/20">
                <CardHeader>
                  <CardTitle>Technical Skills</CardTitle>
                  <CardDescription>Add relevant technical and professional skills</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a skill (e.g., Python, React, SQL)"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    />
                    <Button onClick={addSkill} className="bg-primary hover:bg-primary/90">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => removeSkill(skill)}
                      >
                        {skill} ×
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {resumeData.skills.length} skills added • Click to remove
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Projects Section */}
            <TabsContent value="projects" className="space-y-4">
              <div className="space-y-4">
                {resumeData.projects.map((proj, idx) => (
                  <Card key={proj.id} className="bg-card border-primary/20">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-lg">Project {idx + 1}</CardTitle>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteProject(proj.id)}
                        className="text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <FieldGroup>
                        <Field>
                          <FieldLabel>Project Title</FieldLabel>
                          <Input placeholder="Project name" value={proj.title} />
                        </Field>
                      </FieldGroup>
                      <FieldGroup>
                        <Field>
                          <FieldLabel>Description</FieldLabel>
                          <Textarea placeholder="What did you build?" value={proj.description} rows={3} />
                        </Field>
                      </FieldGroup>
                      <FieldGroup>
                        <Field>
                          <FieldLabel>Technologies Used</FieldLabel>
                          <Input placeholder="React, Node.js, MongoDB, etc" value={proj.technologies} />
                        </Field>
                      </FieldGroup>
                    </CardContent>
                  </Card>
                ))}
                <Button onClick={addProject} variant="outline" className="w-full border-primary">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Project
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Preview Section */}
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/30 sticky top-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                Resume Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button onClick={analyzeResume} className="w-full bg-primary hover:bg-primary/90">
                Analyze Resume
              </Button>

              {score > 0 && (
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold">Resume Score</span>
                      <span className="text-2xl font-bold text-primary">{score}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>

                  {score < 80 && (
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                      <p className="text-sm font-semibold text-orange-900 mb-2">Suggestions:</p>
                      <ul className="text-xs text-orange-800 space-y-1">
                        {resumeData.personal.summary === '' && (
                          <li>• Add a professional summary</li>
                        )}
                        {resumeData.skills.length < 5 && <li>• Add more technical skills</li>}
                        {resumeData.projects.length === 0 && (
                          <li>• Include your projects</li>
                        )}
                      </ul>
                    </div>
                  )}

                  {score >= 80 && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <p className="text-sm font-semibold text-green-900">
                        ✓ Your resume looks great!
                      </p>
                    </div>
                  )}
                </div>
              )}

              <Button variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
