
export interface UserProfile {
  uid: string;
  fullName: string;
  classGroup: string;
  phoneNumber: string;
  role: 'student' | 'admin';
  highestScore: number;
  createdAt: any;
}

export interface Question {
  id: string;
  question: string;
  options?: string[];
  type: 'multiple-choice' | 'skill' | 'text' | 'matching';
  points: number;
  mediaUrl?: string;
  mediaType?: 'image' | 'audio' | 'morse' | 'none';
  morseCode?: string;
  placeholder?: string;
}

export interface ExamResult {
  id?: string;
  uid: string;
  score: number;
  totalQuestions: number;
  submittedAt: any;
}
