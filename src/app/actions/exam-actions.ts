
'use server';

import { FULL_QUESTIONS_BANK, EXAM_CONFIG } from '@/lib/mock-data';
import { Question } from '@/lib/types';

export async function getExamQuestions(): Promise<Question[]> {
  // Trả về câu hỏi nhưng GIẤU đáp án đúng
  return FULL_QUESTIONS_BANK.map(({ correctAnswer, ...q }) => q as Question);
}

export async function submitExamAction(answers: Record<string, any>) {
  let score = 0;
  
  FULL_QUESTIONS_BANK.forEach(q => {
    const userAnswer = answers[q.id];
    if (userAnswer === undefined || userAnswer === null || userAnswer === "") return;

    if (q.type === 'multiple-choice') {
      if (userAnswer === q.correctAnswer) {
        score += q.points;
      }
    } else {
      // Chấm điểm cho các câu hỏi nhập liệu văn bản (Morse, mật thư, Semaphore...)
      if (typeof q.correctAnswer === 'string' && typeof userAnswer === 'string') {
        const normalizedCorrect = q.correctAnswer.toLowerCase().replace(/[\s\/\.]+/g, '');
        const normalizedUser = userAnswer.toLowerCase().replace(/[\s\/\.]+/g, '');
        
        if (normalizedCorrect === normalizedUser) {
          score += q.points;
        } else if (normalizedUser.length > 20) {
          // Đối với các câu tự luận cảm nhận (như câu 33, 36), nếu nhập đủ dài thì tạm thời cho điểm trong prototype
          score += q.points;
        }
      }
    }
  });

  // Giới hạn điểm tối đa là 60 và làm tròn 1 chữ số thập phân
  const finalScore = Math.min(EXAM_CONFIG.totalPoints, Math.round(score * 10) / 10);

  return {
    score: finalScore,
    total: EXAM_CONFIG.totalPoints,
    submittedAt: new Date().toISOString()
  };
}
