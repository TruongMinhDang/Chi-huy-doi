export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface QuizResult {
  uid: string;
  studentName: string;
  className: string;
  answers: Record<string, number>;
  score: number;
  totalQuestions: number;
  timestamp: any;
}

export interface UserSession {
  uid: string;
  name: string;
  className: string;
}