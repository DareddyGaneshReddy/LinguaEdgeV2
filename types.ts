
export enum UserRole {
  ADMIN = 'ADMIN',
  STUDENT = 'STUDENT'
}

export enum QuizType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  AUDIO = 'AUDIO',
  VIDEO = 'VIDEO'
}

export interface UserProfile {
  fullName: string;
  branch: string;
  year: string;
  email: string;
  phone: string;
  institution: string;
  regNumber: string;
  role: UserRole;
  avatar?: string;
  currentStreak: number;
  lastLoginDate?: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  points: number;
  timeLimit: number; // in seconds
  mediaUrl?: string; // Stores base64 for uploaded files
}

export interface Quiz {
  id: string;
  title: string;
  type: QuizType;
  description: string;
  deadline: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  questions: Question[];
  createdBy: string;
  createdAt: string;
}

export interface QuizResult {
  id: string;
  quizId: string;
  userId: string;
  userName: string;
  userEmail: string;
  score: number;
  totalPoints: number;
  timeTaken: number;
  completedAt: string;
  answers: { questionId: string; selectedOption: number; isCorrect: boolean }[];
  aiFeedback?: {
    strengths: string;
    weaknesses: string;
    suggestions: string;
    topics: string[];
  };
}

export interface Update {
  id: string;
  title: string;
  content: string;
  author: string;
  timestamp: string;
}
