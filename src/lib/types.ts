
export interface UserProfile {
  uid: string;
  fullName: string;
  classGroup: string;
  highestScore: number;
  createdAt: any;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  type: 'multiple-choice' | 'skill';
  points: number;
  mediaUrl?: string; // Link ảnh hoặc âm thanh từ Firebase Storage
  mediaType?: 'image' | 'audio' | 'none';
}

export interface ExamResult {
  id?: string;
  uid: string;
  studentName: string;
  classGroup: string;
  score: number;
  totalQuestions: number;
  answers: Record<string, number | string>;
  submittedAt: any;
}

export interface LibraryItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  content: string;
}
