export interface UserProfile {
  uid: string;
  fullName: string;
  classGroup: string;
  role: 'student' | 'admin';
  highestScore: number;
  createdAt: any;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  type: 'multiple-choice' | 'skill';
  points: number;
  mediaUrl?: string;
  mediaType?: 'image' | 'audio' | 'none';
  // correctAnswer KHÔNG bao giờ được gửi xuống client
}

export interface ExamConfig {
  examId: string;
  duration: number; // minutes
  isActive: boolean;
  totalPoints: number;
}

export interface ExamAttempt {
  id?: string;
  uid: string;
  examId: string;
  score: number;
  totalQuestions: number;
  startedAt: any;
  submittedAt: any;
  status: 'completed' | 'abandoned';
}

export interface LibraryItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  content: string;
}