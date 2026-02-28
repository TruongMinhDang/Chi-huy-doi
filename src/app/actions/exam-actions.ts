
'use server';

import { FULL_QUESTIONS_BANK, EXAM_CONFIG } from '@/lib/mock-data';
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
  // 1. Phân loại câu hỏi: Chỉ xáo trộn các câu trắc nghiệm
  const mcqs = FULL_QUESTIONS_BANK.filter(q => q.type === 'multiple-choice');
  const skills = FULL_QUESTIONS_BANK.filter(q => q.type !== 'multiple-choice');

  // 2. Xáo trộn thứ tự các câu trắc nghiệm
  const shuffledMcqs = shuffle(mcqs);

  // 3. Xáo trộn thứ tự các phương án trả lời cho từng câu trắc nghiệm
  const processedMcqs = shuffledMcqs.map(({ correctAnswer, ...q }) => {
    const question = { ...q } as Question;
    if (question.options) {
      question.options = shuffle(question.options);
    }
    return question;
  });

  // 4. Kết hợp: Trắc nghiệm (đã xáo) + Kỹ năng (giữ nguyên thứ tự cố định ở cuối từ 31-39)
  // Lưu ý: Filter skills để đảm bảo chúng luôn ở cuối theo đúng thứ tự trong FULL_QUESTIONS_BANK
  return [...processedMcqs, ...skills];
}

export async function submitExamAction(answers: Record<string, any>) {
  let score = 0;
  
  FULL_QUESTIONS_BANK.forEach(q => {
    const userAnswer = answers[q.id];
    if (userAnswer === undefined || userAnswer === null || userAnswer === "") return;

    // Logic chấm điểm cho các câu trắc nghiệm (so sánh theo nội dung văn bản để chống xáo trộn)
    if (q.type === 'multiple-choice') {
      const correctText = q.options![q.correctAnswer as number];
      if (userAnswer === correctText) {
        score += q.points;
      }
      return;
    }

    // [CÂU 31] - VƯƠN MÌNH - Chấm điểm 3 mức (4 - 3 - 2 điểm)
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

    // [CÂU 32] - SẴN SÀNG - Chấm điểm 3 mức (4 - 3 - 2 điểm)
    if (q.id === 'skill-32') {
      const ans = String(userAnswer).trim().toUpperCase();
      if (ans === "... .- .-- -..- -. / ... .- -. --. ..-." || ans === "... .- .-- -. -..- / ... .- -. --. ..-.") {
        score += 4;
      } 
      else if (ans.includes("SAWXN") || ans.includes("SANGF") || ans === "SA WX N / S A N G F") {
        score += 3;
      }
      else if (ans === "... .- -. / ... .- -. --.") {
        score += 2;
      }
      return;
    }

    // Chấm điểm cho các câu hỏi nhập liệu văn bản thông thường
    if (typeof q.correctAnswer === 'string' && typeof userAnswer === 'string') {
      const normalizedCorrect = q.correctAnswer.toLowerCase().replace(/[\s\/\.;\-,]+/g, '');
      const normalizedUser = userAnswer.toLowerCase().replace(/[\s\/\.;\-,]+/g, '');
      
      if (normalizedCorrect === normalizedUser) {
        score += q.points;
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
