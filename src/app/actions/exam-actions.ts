'use server';

import { FULL_QUESTIONS_BANK, EXAM_CONFIG } from '@/lib/mock-data';
import { Question } from '@/lib/types';

/**
 * Lấy danh sách câu hỏi cho Client.
 * QUAN TRỌNG: Loại bỏ trường correctAnswer trước khi gửi.
 */
export async function getExamQuestions(): Promise<Question[]> {
  return FULL_QUESTIONS_BANK.map(({ correctAnswer, ...q }) => q as Question);
}

/**
 * Chấm điểm bài thi ở phía Server.
 */
export async function submitExamAction(answers: Record<string, number>) {
  let score = 0;
  
  FULL_QUESTIONS_BANK.forEach(q => {
    if (answers[q.id] === q.correctAnswer) {
      score += q.points;
    }
  });

  // Làm tròn 1 chữ số thập phân
  const finalScore = Math.round(score * 10) / 10;

  return {
    score: finalScore,
    total: EXAM_CONFIG.totalPoints,
    submittedAt: new Date().toISOString()
  };
}