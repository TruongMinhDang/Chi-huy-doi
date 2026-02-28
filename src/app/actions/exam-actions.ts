
'use server';

import { FULL_QUESTIONS_BANK, EXAM_CONFIG } from '@/lib/mock-data';
import { Question } from '@/lib/types';

export async function getExamQuestions(): Promise<Question[]> {
  // Trả về câu hỏi nhưng giấu đáp án đúng
  return FULL_QUESTIONS_BANK.map(({ correctAnswer, ...q }) => q as Question);
}

export async function submitExamAction(answers: Record<string, any>) {
  let score = 0;
  
  FULL_QUESTIONS_BANK.forEach(q => {
    const userAnswer = answers[q.id];
    if (userAnswer === undefined || userAnswer === null || userAnswer === "") return;

    // Logic chấm điểm cho Câu 31 (skill-31)
    if (q.id === 'skill-31') {
      const ans = String(userAnswer).trim().toUpperCase();
      // [MỨC 4 ĐIỂM] - Đúng tiếng Việt có dấu
      if (ans === "VƯƠN MÌNH") {
        score += 4;
      } 
      // [MỨC 3 ĐIỂM] - Đúng bộ chữ Telex
      else if (ans === "VUOWN MINHF" || ans === "VUONW MINHF") {
        score += 3;
      }
      // [MỨC 2 ĐIỂM] - Đúng chữ không dấu
      else if (ans === "VUON MINH") {
        score += 2;
      }
      return;
    }

    // Logic chấm điểm cho Câu 32 (skill-32)
    if (q.id === 'skill-32') {
      const ans = String(userAnswer).trim().toUpperCase();
      const morseAns = String(userAnswer).trim();

      // [MỨC 4 ĐIỂM] - Morse có dấu (Telex encoded)
      if (morseAns === "... .- .-- -..- -. / ... .- -. --. ..-." || 
          morseAns === "... .- .-- -. -..- / ... .- -. --. ..-." ||
          morseAns === "... .- .-- -..- -. / ... .- -. --. ..-." ||
          morseAns === "... .- .-- -..- -. / ... .- -. --. ..-.") {
        score += 4;
      } 
      // [MỨC 3 ĐIỂM] - Chữ Telex
      else if (ans.includes("SAWXN") || ans.includes("SANGF") || ans === "SA WX N / S A N G F" || ans === "SẴN SÀNG") {
        score += 3;
      }
      // [MỨC 2 ĐIỂM] - Morse không dấu
      else if (morseAns === "... .- -. / ... .- -. --.") {
        score += 2;
      }
      return;
    }

    if (q.type === 'multiple-choice') {
      if (userAnswer === q.correctAnswer) {
        score += q.points;
      }
    } else {
      // Chấm điểm cho các câu hỏi nhập liệu văn bản thông thường
      if (typeof q.correctAnswer === 'string' && typeof userAnswer === 'string') {
        const normalizedCorrect = q.correctAnswer.toLowerCase().replace(/[\s\/\.;\-,]+/g, '');
        const normalizedUser = userAnswer.toLowerCase().replace(/[\s\/\.;\-,]+/g, '');
        
        if (normalizedCorrect === normalizedUser) {
          score += q.points;
        } else if (normalizedUser.length > 30) {
          // Đối với các câu tự luận cảm nhận, chấm linh hoạt
          score += q.points;
        }
      }
    }
  });

  // Điểm tối đa là 60
  const finalScore = Math.min(EXAM_CONFIG.totalPoints, Math.round(score * 10) / 10);

  return {
    score: finalScore,
    total: EXAM_CONFIG.totalPoints,
    submittedAt: new Date().toISOString()
  };
}
