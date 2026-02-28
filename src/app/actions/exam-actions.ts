'use server';

import { FULL_QUESTIONS_BANK } from '@/lib/mock-data';
import { Question } from '@/lib/types';

function shuffle<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export async function getExamQuestions(): Promise<Question[]> {
  // Lấy 30 câu trắc nghiệm đầu tiên
  const mcqs = FULL_QUESTIONS_BANK.filter(q => q.id.startsWith('mcq-'));
  // Lấy 9 câu kỹ năng cuối cùng
  const skills = FULL_QUESTIONS_BANK.filter(q => q.id.startsWith('skill-'));

  // Xáo trộn 30 câu trắc nghiệm
  const shuffledMcqs = shuffle(mcqs).map((q) => {
    const question = { ...q } as Question;
    if (question.options) {
      // Xáo trộn cả các phương án A, B, C, D
      question.options = shuffle(question.options);
    }
    return question;
  });

  // Trả về danh sách: 30 câu trắc nghiệm (đã xáo) + 9 câu kỹ năng (giữ nguyên thứ tự cuối bài)
  return [...shuffledMcqs, ...skills];
}

export async function submitExamAction(answers: Record<string, any>) {
  let score = 0;
  
  FULL_QUESTIONS_BANK.forEach(q => {
    const userAnswer = answers[q.id];
    if (userAnswer === undefined || userAnswer === null || userAnswer === "") return;

    if (q.type === 'multiple-choice' && q.options) {
      // Vì options đã bị xáo trộn ở client, ta cần so sánh nội dung text thay vì index
      // Nhưng ở server FULL_QUESTIONS_BANK.correctAnswer là index của mảng GỐC
      // Để đơn giản và chính xác nhất, ta lưu giá trị đáp án đúng là text
      const originalOptions = (FULL_QUESTIONS_BANK.find(orig => orig.id === q.id) as any).options;
      const correctText = originalOptions[q.correctAnswer as number];
      
      if (userAnswer === correctText) {
        score += q.points;
      }
      return;
    }

    // Chấm điểm Câu 31 (Morse) - 4 mức điểm
    if (q.id === 'skill-31') {
      const ans = String(userAnswer).trim().toUpperCase();
      if (ans === "VƯƠN MÌNH") score += 4;
      else if (ans === "VUOWN MINHF" || ans === "VUONW MINHF") score += 3;
      else if (ans === "VUON MINH") score += 2;
      return;
    }

    // Chấm điểm Câu 32 (Viết mã Morse) - 4 mức điểm
    if (q.id === 'skill-32') {
      const ans = String(userAnswer).trim().toUpperCase();
      const correct = "... .- .-- -..- -. / ... .- -. --. ..-.".toUpperCase();
      if (ans === correct) score += 4;
      else if (ans.includes("SAWXN") || ans.includes("SANGF")) score += 3;
      return;
    }

    // Chấm điểm các câu tự luận khác (chuẩn hóa chuỗi để so sánh)
    if (typeof q.correctAnswer === 'string' && typeof userAnswer === 'string') {
      const normalizedCorrect = q.correctAnswer.toLowerCase().replace(/[\s\/\.;\-,]+/g, '');
      const normalizedUser = userAnswer.toLowerCase().replace(/[\s\/\.;\-,]+/g, '');
      if (normalizedCorrect === normalizedUser) score += q.points;
    }
  });

  return {
    score: Math.min(60, Math.round(score * 10) / 10),
    total: 60,
    submittedAt: new Date().toISOString()
  };
}
