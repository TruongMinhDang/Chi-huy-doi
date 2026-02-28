'use server';

import { FULL_QUESTIONS_BANK } from '@/lib/mock-data';
import { Question } from '@/lib/types';

// Hàm xáo trộn mảng Fisher-Yates
function shuffle<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export async function getExamQuestions(): Promise<Question[]> {
  // 1. Phân loại: Chỉ xáo trộn các câu trắc nghiệm (mcq-*)
  const mcqs = FULL_QUESTIONS_BANK.filter(q => q.id.startsWith('mcq-'));
  const skills = FULL_QUESTIONS_BANK.filter(q => !q.id.startsWith('mcq-'));

  // 2. Xáo trộn thứ tự các câu trắc nghiệm
  const shuffledMcqs = shuffle(mcqs);

  // 3. Xáo trộn phương án cho từng câu trắc nghiệm và giữ lại giá trị đúng
  const processedMcqs = shuffledMcqs.map((q) => {
    const question = { ...q } as Question;
    if (question.options) {
      // Lưu lại text của đáp án đúng trước khi xáo trộn
      const correctText = question.options[q.correctAnswer as number];
      question.options = shuffle(question.options);
      // Tìm vị trí mới của đáp án đúng (tuy nhiên ta sẽ chấm điểm theo text ở server)
    }
    return question;
  });

  // 4. Kết hợp: Trắc nghiệm (đã xáo) + Kỹ năng (luôn cố định ở cuối bài)
  return [...processedMcqs, ...skills];
}

export async function submitExamAction(answers: Record<string, any>) {
  let score = 0;
  
  FULL_QUESTIONS_BANK.forEach(q => {
    const userAnswer = answers[q.id];
    if (userAnswer === undefined || userAnswer === null || userAnswer === "") return;

    // Chấm điểm trắc nghiệm (so sánh nội dung văn bản để chống lỗi xáo trộn)
    if (q.type === 'multiple-choice') {
      const correctText = q.options![q.correctAnswer as number];
      if (userAnswer === correctText) {
        score += q.points;
      }
      return;
    }

    // [CÂU 31] - VƯƠN MÌNH - Chấm điểm 3 mức
    if (q.id === 'skill-31') {
      const ans = String(userAnswer).trim().toUpperCase();
      if (ans === "VƯƠN MÌNH") {
        score += 4;
      } 
      else if (ans === "VUOWN MINHF" || ans === "VUONW MINHF") {
        score += 3;
      }
      else if (ans === "VUON MINH") {
        score += 2;
      }
      return;
    }

    // [CÂU 32] - SẴN SÀNG - Chấm điểm 3 mức
    if (q.id === 'skill-32') {
      const ans = String(userAnswer).trim().toUpperCase();
      if (ans === "... .- .-- -..- -. / ... .- -. --. ..-." || ans === "... .- .-- -. -..- / ... .- -. --. ..-.") {
        score += 4;
      } 
      else if (ans.includes("SAWXN") || ans.includes("SANGF")) {
        score += 3;
      }
      else if (ans === "... .- -. / ... .- -. --.") {
        score += 2;
      }
      return;
    }

    // Chấm điểm nhập liệu văn bản thông thường (bỏ qua khoảng trắng và viết hoa)
    if (typeof q.correctAnswer === 'string' && typeof userAnswer === 'string') {
      const normalizedCorrect = q.correctAnswer.toLowerCase().replace(/[\s\/\.;\-,]+/g, '');
      const normalizedUser = userAnswer.toLowerCase().replace(/[\s\/\.;\-,]+/g, '');
      
      if (normalizedCorrect === normalizedUser) {
        score += q.points;
      }
    }
  });

  const finalScore = Math.min(60, Math.round(score * 10) / 10);

  return {
    score: finalScore,
    total: 60,
    submittedAt: new Date().toISOString()
  };
}
