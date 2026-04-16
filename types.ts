
export enum UserRole {
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  grade?: string;
}

export interface AttendanceRecord {
  userId: string;
  userName: string;
  timestamp: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface ContentSlide {
  subtitle: string;
  points: string[];
  imagePlaceholder: string;
  imageUrl?: string; // New field for real images
  detailedInfo?: string;
}

export interface ModuleAxis {
  id: string;
  title: string;
  icon: string;
  color: string;
  slides: ContentSlide[];
  videoUrl?: string;
  quiz: QuizQuestion[];
}

export interface Progress {
  userId: string;
  moduleId: string;
  completed: boolean;
  score?: number;
}
