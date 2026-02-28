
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
  options?: string[]; // Có thể không có nếu là câu tự luận
  type: 'multiple-choice' | 'skill' | 'text';
  points: number;
  mediaUrl?: string;
  mediaType?: 'image' | 'audio' | 'none';
  placeholder?: string;
  // correctAnswer KHÔNG bao giờ được gửi xuống client
}

export interface ExamResult {
  id?: string;
  uid: string;
  score: number;
  totalQuestions: number;
  submittedAt: any;
}
