"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { collection, addDoc, serverTimestamp, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Question } from '@/lib/types';
import { QuestionCard } from '@/components/quiz/QuestionCard';
import { Celebration } from '@/components/quiz/Celebration';
import { Button } from '@/components/ui/button';
import { Loader2, Timer, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { getExamQuestions, submitExamAction } from '@/app/actions/exam-actions';
import { EXAM_CONFIG } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export default function ExamPage() {
  const { user, profile, refreshProfile } = useAuth();
  const router = useRouter();
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(EXAM_CONFIG.duration * 60);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const initExam = async () => {
      try {
        const data = await getExamQuestions();
        setQuestions(data);
      } catch (error) {
        toast({ title: "Thông báo", description: "Không thể tải đề thi.", variant: "destructive" });
      } finally {
        setLoading(false);
      }
    };
    initExam();
  }, []);

  useEffect(() => {
    if (timeLeft <= 0 && !isFinished) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isFinished]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h + ':' : ''}${m < 10 ? '0' + m : m}:${s < 10 ? '0' + s : s}`;
  };

  const handleSelectOption = (questionId: string, value: any) => {
    if (isFinished) return;
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = async () => {
    if (isSubmitting || isFinished || !user || !db) return;
    
    const answeredCount = Object.keys(answers).length;
    if (answeredCount < questions.length && timeLeft > 0) {
      if (!confirm(`Bạn mới hoàn thành ${answeredCount}/${questions.length} câu. Bạn có chắc chắn muốn nộp bài?`)) return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitExamAction(answers);
      await addDoc(collection(db, 'exam_attempts'), {
        uid: user.uid,
        examId: EXAM_CONFIG.examId,
        studentName: profile?.fullName,
        classGroup: profile?.classGroup,
        score: result.score,
        totalQuestions: questions.length,
        status: 'completed',
        submittedAt: serverTimestamp(),
      });

      if (result.score > (profile?.highestScore || 0)) {
        await updateDoc(doc(db, 'users', user.uid), { highestScore: result.score });
        await refreshProfile();
      }

      setFinalScore(result.score);
      setIsFinished(true);
    } catch (error) {
      toast({ title: "Lỗi nộp bài", description: "Hệ thống gặp sự cố. Vui lòng thử lại.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-8 bg-white">
        <Loader2 className="w-16 h-16 animate-spin text-primary" />
        <p className="font-black text-[#111111]">Đang chuẩn bị đề thi...</p>
      </div>
    );
  }

  if (isFinished) {
    return (
      <Celebration 
        score={finalScore} 
        total={60} 
        onRestart={() => router.push('/home')}
      />
    );
  }

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col relative pb-40">
      <header className="bg-white/95 backdrop-blur-xl border-b-2 h-16 md:h-20 flex items-center justify-between px-4 md:px-12 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-4 md:gap-8">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-[#111111] uppercase tracking-widest">Tiến độ</span>
            <span className="text-xl font-black text-[#111111] leading-none">{answeredCount}/{questions.length}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3 bg-red-100 text-red-900 px-4 md:px-6 py-2 md:py-3 rounded-xl font-black text-lg md:text-2xl border-2 border-red-300">
          <Timer className="w-5 h-5 md:w-6 md:h-6 animate-pulse" />
          <span className="font-mono tabular-nums">{formatTime(timeLeft)}</span>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
          <QuestionCard
            id={currentQuestion.id}
            index={currentIndex}
            question={currentQuestion.question}
            options={currentQuestion.options}
            points={currentQuestion.points}
            selectedOption={answers[currentQuestion.id] ?? null}
            onSelect={(val) => handleSelectOption(currentQuestion.id, val)}
            mediaUrl={currentQuestion.mediaUrl}
            mediaType={currentQuestion.mediaType}
            morseCode={currentQuestion.morseCode}
            type={currentQuestion.type}
            placeholder={currentQuestion.placeholder || "Nhập đáp án tại đây..."}
          />
          
          <div className="flex justify-between items-center bg-white p-6 rounded-[2rem] border-2 border-[#111111] shadow-xl">
            <Button 
              variant="outline" 
              className="rounded-2xl h-14 px-8 font-black border-2 border-[#111111] text-[#111111]"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setCurrentIndex(prev => Math.max(0, prev - 1));
              }} 
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="w-5 h-5 mr-2" /> Quay lại
            </Button>
            
            <Button 
              className="rounded-2xl h-14 px-8 font-black youth-gradient text-white shadow-lg border-none"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1));
              }} 
              disabled={currentIndex === questions.length - 1}
            >
              Tiếp theo <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>

        <aside className="lg:col-span-1">
          <div className="bg-white p-6 rounded-[2.5rem] border-2 border-[#111111] shadow-2xl space-y-6 lg:sticky lg:top-24">
            <Button 
              onClick={handleSubmit} 
              disabled={isSubmitting}
              className="w-full h-16 rounded-[1.5rem] text-lg font-black youth-gradient border-none text-white shadow-xl"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : "Nộp bài ngay"}
            </Button>

            <div className="space-y-4">
              <h4 className="text-[12px] font-black text-[#111111] uppercase tracking-[0.2em]">Danh sách câu hỏi</h4>
              <div className="grid grid-cols-5 gap-2 max-h-[350px] overflow-y-auto p-2 border-2 border-[#111111] rounded-2xl">
                {questions.map((q, idx) => {
                  const isAnswered = answers[q.id] !== undefined && answers[q.id] !== "";
                  const isActive = currentIndex === idx;
                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        setCurrentIndex(idx);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={cn(
                        "w-full aspect-square rounded-xl flex items-center justify-center text-[13px] font-black transition-all border-2",
                        isActive 
                          ? "border-[#111111] youth-gradient text-white" 
                          : isAnswered 
                            ? "border-[#111111] bg-emerald-100 text-[#111111]" 
                            : "border-slate-300 bg-white text-[#111111]"
                      )}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
