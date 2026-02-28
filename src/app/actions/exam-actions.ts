
'use server';

import { FULL_QUESTIONS_BANK, EXAM_CONFIG } from '@/lib/mock-data';
import { Question } from '@/lib/types';

export async function getExamQuestions(): Promise<Question[]> {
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
      // Chấm điểm tự luận/kỹ năng (so khớp cơ bản hoặc placeholder)
      if (typeof q.correctAnswer === 'string' && typeof userAnswer === 'string') {
        const normalizedCorrect = q.correctAnswer.toLowerCase().replace(/\s+/g, '');
        const normalizedUser = userAnswer.toLowerCase().replace(/\s+/g, '');
        if (normalizedCorrect === normalizedUser) {
          score += q.points;
        }
      } else {
        // Với các câu hỏi dài như cảm nhận, mặc định cộng điểm mẫu cho prototype
        // Trong thực tế sẽ cần giám khảo chấm hoặc AI chấm
        if (userAnswer.length > 10) {
          score += q.points;
        }
      }
    }
  });

  const finalScore = Math.min(EXAM_CONFIG.totalPoints, Math.round(score * 10) / 10);

  return {
    score: finalScore,
    total: EXAM_CONFIG.totalPoints,
    submittedAt: new Date().toISOString()
  };
}
