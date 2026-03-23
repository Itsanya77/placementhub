// Admin data storage and management utilities

export interface Course {
  id: string;
  title: string;
  category: string;
  level: string;
  lessons: number;
  duration: string;
  instructor: string;
  description: string;
}

export interface AptitudeQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: string;
}

export interface InterviewQuestion {
  id: string;
  type: string;
  question: string;
  expectedAnswer: string;
  tips: string[];
  difficulty: string;
}

export interface ChatbotFAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  priority: number;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  joinDate: string;
  resumeScore: number;
  testScore: number;
}

const STORAGE_KEYS = {
  COURSES: 'admin_courses',
  QUESTIONS: 'admin_aptitude_questions',
  INTERVIEWS: 'admin_interview_questions',
  CHATBOT: 'admin_chatbot_faqs',
  STUDENTS: 'admin_students',
  ADMIN_AUTH: 'admin_authenticated',
};

// Initialize default data
export function initializeAdminData() {
  if (typeof window === 'undefined') return;

  if (!localStorage.getItem(STORAGE_KEYS.COURSES)) {
    const defaultCourses: Course[] = [
      {
        id: '1',
        title: 'Data Structures & Algorithms',
        category: 'Technical',
        level: 'Advanced',
        lessons: 12,
        duration: '40 hrs',
        instructor: 'Dr. Smith',
        description: 'Master DSA fundamentals',
      },
      {
        id: '2',
        title: 'Communication Skills',
        category: 'Soft Skills',
        level: 'Intermediate',
        lessons: 8,
        duration: '24 hrs',
        instructor: 'Jane Doe',
        description: 'Enhance your communication abilities',
      },
    ];
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(defaultCourses));
  }

  if (!localStorage.getItem(STORAGE_KEYS.QUESTIONS)) {
    const defaultQuestions: AptitudeQuestion[] = [
      {
        id: '1',
        category: 'Quantitative',
        question: 'If x + y = 10 and x - y = 4, find x',
        options: ['7', '6', '5', '4'],
        correctAnswer: 0,
        explanation: 'Solving: x = 7, y = 3',
        difficulty: 'Easy',
      },
    ];
    localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(defaultQuestions));
  }

  if (!localStorage.getItem(STORAGE_KEYS.INTERVIEWS)) {
    const defaultInterviews: InterviewQuestion[] = [
      {
        id: '1',
        type: 'HR',
        question: 'Tell me about yourself',
        expectedAnswer: 'A concise summary of your background and skills',
        tips: ['Be concise', 'Focus on relevant experience'],
        difficulty: 'Easy',
      },
    ];
    localStorage.setItem(STORAGE_KEYS.INTERVIEWS, JSON.stringify(defaultInterviews));
  }

  if (!localStorage.getItem(STORAGE_KEYS.CHATBOT)) {
    const defaultFAQs: ChatbotFAQ[] = [
      {
        id: '1',
        question: 'How do I prepare for aptitude tests?',
        answer: 'Regular practice and understanding concepts is key',
        category: 'Preparation',
        priority: 1,
      },
    ];
    localStorage.setItem(STORAGE_KEYS.CHATBOT, JSON.stringify(defaultFAQs));
  }

  if (!localStorage.getItem(STORAGE_KEYS.STUDENTS)) {
    const defaultStudents: Student[] = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '9876543210',
        status: 'Active',
        joinDate: '2024-01-15',
        resumeScore: 85,
        testScore: 78,
      },
    ];
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(defaultStudents));
  }
}

// Course management
export function getCourses(): Course[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.COURSES);
  return data ? JSON.parse(data) : [];
}

export function addCourse(course: Omit<Course, 'id'>): Course {
  const courses = getCourses();
  const newCourse = { ...course, id: Date.now().toString() };
  courses.push(newCourse);
  localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
  return newCourse;
}

export function updateCourse(id: string, updates: Partial<Course>): void {
  const courses = getCourses();
  const index = courses.findIndex((c) => c.id === id);
  if (index !== -1) {
    courses[index] = { ...courses[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
  }
}

export function deleteCourse(id: string): void {
  const courses = getCourses().filter((c) => c.id !== id);
  localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
}

// Aptitude question management
export function getAptitudeQuestions(): AptitudeQuestion[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
  return data ? JSON.parse(data) : [];
}

export function addAptitudeQuestion(question: Omit<AptitudeQuestion, 'id'>): AptitudeQuestion {
  const questions = getAptitudeQuestions();
  const newQuestion = { ...question, id: Date.now().toString() };
  questions.push(newQuestion);
  localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
  return newQuestion;
}

export function updateAptitudeQuestion(id: string, updates: Partial<AptitudeQuestion>): void {
  const questions = getAptitudeQuestions();
  const index = questions.findIndex((q) => q.id === id);
  if (index !== -1) {
    questions[index] = { ...questions[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
  }
}

export function deleteAptitudeQuestion(id: string): void {
  const questions = getAptitudeQuestions().filter((q) => q.id !== id);
  localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
}

// Interview question management
export function getInterviewQuestions(): InterviewQuestion[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.INTERVIEWS);
  return data ? JSON.parse(data) : [];
}

export function addInterviewQuestion(question: Omit<InterviewQuestion, 'id'>): InterviewQuestion {
  const questions = getInterviewQuestions();
  const newQuestion = { ...question, id: Date.now().toString() };
  questions.push(newQuestion);
  localStorage.setItem(STORAGE_KEYS.INTERVIEWS, JSON.stringify(questions));
  return newQuestion;
}

export function updateInterviewQuestion(id: string, updates: Partial<InterviewQuestion>): void {
  const questions = getInterviewQuestions();
  const index = questions.findIndex((q) => q.id === id);
  if (index !== -1) {
    questions[index] = { ...questions[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.INTERVIEWS, JSON.stringify(questions));
  }
}

export function deleteInterviewQuestion(id: string): void {
  const questions = getInterviewQuestions().filter((q) => q.id !== id);
  localStorage.setItem(STORAGE_KEYS.INTERVIEWS, JSON.stringify(questions));
}

// Chatbot FAQ management
export function getChatbotFAQs(): ChatbotFAQ[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.CHATBOT);
  return data ? JSON.parse(data) : [];
}

export function addChatbotFAQ(faq: Omit<ChatbotFAQ, 'id'>): ChatbotFAQ {
  const faqs = getChatbotFAQs();
  const newFAQ = { ...faq, id: Date.now().toString() };
  faqs.push(newFAQ);
  localStorage.setItem(STORAGE_KEYS.CHATBOT, JSON.stringify(faqs));
  return newFAQ;
}

export function updateChatbotFAQ(id: string, updates: Partial<ChatbotFAQ>): void {
  const faqs = getChatbotFAQs();
  const index = faqs.findIndex((f) => f.id === id);
  if (index !== -1) {
    faqs[index] = { ...faqs[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.CHATBOT, JSON.stringify(faqs));
  }
}

export function deleteChatbotFAQ(id: string): void {
  const faqs = getChatbotFAQs().filter((f) => f.id !== id);
  localStorage.setItem(STORAGE_KEYS.CHATBOT, JSON.stringify(faqs));
}

// Student management
export function getStudents(): Student[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.STUDENTS);
  return data ? JSON.parse(data) : [];
}

export function addStudent(student: Omit<Student, 'id'>): Student {
  const students = getStudents();
  const newStudent = { ...student, id: Date.now().toString() };
  students.push(newStudent);
  localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  return newStudent;
}

export function updateStudent(id: string, updates: Partial<Student>): void {
  const students = getStudents();
  const index = students.findIndex((s) => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  }
}

export function deleteStudent(id: string): void {
  const students = getStudents().filter((s) => s.id !== id);
  localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
}
