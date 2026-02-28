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
  const mcqs = FULL_QUESTIONS_BANK.filter(q => q.id.startsWith('mcq-'));
  const skills = FULL_QUESTIONS_BANK.filter(q => q.id.startsWith('skill-'));

  const shuffledMcqs = shuffle(mcqs).map((q) => {
    const question = { ...q } as Question;
    if (question.options) {
      question.options = shuffle(question.options);
    }
    return question;
  });

  return [...shuffledMcqs, ...skills];
}

export async function submitExamAction(answers: Record<string, any>) {
  let score = 0;
  
  FULL_QUESTIONS_BANK.forEach(q => {
    const userAnswer = answers[q.id];
    if (userAnswer === undefined || userAnswer === null || userAnswer === "") return;

    if (q.type === 'multiple-choice' && q.options) {
      const correctText = q.options[q.correctAnswer as number];
      if (userAnswer === correctText) {
        score += q.points;
      }
      return;
    }

    if (q.id === 'skill-31') {
      const ans = String(userAnswer).trim().toUpperCase();
      if (ans === "VƯƠN MÌNH") score += 4;
      else if (ans === "VUOWN MINHF" || ans === "VUONW MINHF") score += 3;
      else if (ans === "VUON MINH") score += 2;
      return;
    }

    if (q.id === 'skill-32') {
      const ans = String(userAnswer).trim().toUpperCase();
      if (ans === "... .- .-- -..- -. / ... .- -. --. ..-." || ans === "... .- .-- -. -..- / ... .- -. --. ..-.") score += 4;
      else if (ans.includes("SAWXN") || ans.includes("SANGF")) score += 3;
      else if (ans === "... .- -. / ... .- -. --.") score += 2;
      return;
    }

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
