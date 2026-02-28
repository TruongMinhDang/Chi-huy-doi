
'use server';

import { FULL_QUESTIONS_BANK, EXAM_CONFIG } from '@/lib/mock-data';
import { Question } from '@/lib/types';

/**
 * Lấy danh sách câu hỏi cho Client.
 * BẢO MẬT: Loại bỏ hoàn toàn trường correctAnswer trước khi gửi xuống trình duyệt.
 */
export async function getExamQuestions(): Promise<Question[]> {
  // Trả về dữ liệu câu hỏi nhưng xóa đáp án đúng để bảo mật tuyệt đối
  return FULL_QUESTIONS_BANK.map(({ correctAnswer, ...q }) => q as Question);
}

/**
 * Chấm điểm bài thi ở phía Server.
 * Điều này ngăn chặn việc học sinh can thiệp vào kết quả ở Client hoặc soi mã nguồn.
 */
export async function submitExamAction(answers: Record<string, number>) {
  let score = 0;
  
  FULL_QUESTIONS_BANK.forEach(q => {
    // So khớp đáp án người dùng gửi lên với đáp án đúng trên server bảo mật
    if (answers[q.id] === q.correctAnswer) {
      score += q.points;
    }
  });

  // Làm tròn điểm theo thang 60
  const finalScore = Math.min(EXAM_CONFIG.totalPoints, Math.round(score * 10) / 10);

  return {
    score: finalScore,
    total: EXAM_CONFIG.totalPoints,
    submittedAt: new Date().toISOString()
  };
}
