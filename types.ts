export enum LearningStyle {
  VISUAL = 'Visual',
  AUDITORY = 'Auditory',
  KINESTHETIC = 'Kinesthetic',
  READING = 'Reading/Writing'
}

export interface UserProfile {
  name: string;
  email?: string;
  learningStyle: LearningStyle;
  streakDays: number;
  totalXp: number;
  goals: string[];
  quizHistory: { date: string; score: number; moduleTitle: string }[];
  dailyTime?: number; // Hours per day
  skillLevel?: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Resource {
  id: string;
  title: string;
  type: 'video' | 'article' | 'lab';
  url?: string;
  duration: string; // e.g., "10 min"
  content?: string; // For text content
  completed?: boolean;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'locked' | 'active' | 'completed' | 'skipped';
  isOptional?: boolean; // For enrichment/branching
  resources: Resource[];
  quizTaken: boolean;
  score?: number;
}

export interface LearningPath {
  id: string;
  topic: string;
  modules: Module[];
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Quiz {
  moduleId: string;
  questions: Question[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}