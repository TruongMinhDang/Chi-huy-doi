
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
import { Loader2, Send, Timer, ChevronLeft, ChevronRight, Wifi } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { getExamQuestions, submitExamAction } from '@/app/actions/exam-actions';
import { EXAM_CONFIG } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export default function ExamPage() {
  const { user, profile, refreshProfile } = useAuth();
  const router = useRouter();
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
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
        toast({ title: "Lỗi", description: "Không thể tải đề thi.", variant: "destructive" });
      } finally {
        setLoading(false);
      }
    };
    initExam();
  }, []);

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'v' || e.key === 'u' || e.key === 's')) {
        e.preventDefault();
      }
    };
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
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
    return `${h > 0 ? h + ' giờ ' : ''}${m} phút ${s} giây`;
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (isFinished) return;
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = async () => {
    if (isSubmitting || isFinished || !user || !db) return;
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
        await updateDoc(doc(db, 'users', user.uid), {
          highestScore: result.score
        });
        await refreshProfile();
      }

      setFinalScore(result.score);
      setIsFinished(true);
    } catch (error) {
      toast({ title: "Lỗi", description: "Không thể nộp bài thi.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4 bg-slate-50">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="font-bold text-primary uppercase tracking-widest">Đang khởi tạo bài thi...</p>
      </div>
    );
  }

  if (isFinished) {
    return (
      <Celebration 
        score={finalScore} 
        total={EXAM_CONFIG.totalPoints} 
        onRestart={() => router.push('/home')}
      />
    );
  }

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Header đỏ theo mẫu */}
      <header className="bg-primary text-white h-14 flex items-center justify-between px-4 md:px-8 shadow-md sticky top-0 z-50">
        <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold border border-white/30">
          <Wifi className="w-4 h-4 text-green-400" />
          <span className="hidden sm:inline">Đang trực tuyến</span>
        </div>
        
        <div className="text-sm md:text-lg font-black uppercase tracking-tight">
          {answeredCount} / {questions.length} câu
        </div>

        <div className="flex items-center gap-2 bg-white text-primary px-4 py-1 rounded-full font-bold shadow-inner">
          <Timer className="w-4 h-4" />
          <span className="font-mono text-sm md:text-base">{formatTime(timeLeft)}</span>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Vùng hiển thị câu hỏi */}
        <div className="lg:col-span-3 space-y-6">
          <div className="relative group">
            <button 
              onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="absolute left-[-20px] md:left-[-40px] top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg border flex items-center justify-center hover:bg-slate-50 disabled:opacity-30 transition-all z-10"
            >
              <ChevronLeft className="w-6 h-6 text-slate-600" />
            </button>

            <QuestionCard
              index={currentIndex}
              question={currentQuestion.question}
              options={currentQuestion.options}
              selectedOption={answers[currentQuestion.id] ?? null}
              onSelect={(optIdx) => handleSelectOption(currentQuestion.id, optIdx)}
              mediaUrl={currentQuestion.mediaUrl}
              mediaType={currentQuestion.mediaType}
            />

            <button 
              onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))}
              disabled={currentIndex === questions.length - 1}
              className="absolute right-[-20px] md:right-[-40px] top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-primary rounded-full shadow-lg flex items-center justify-center hover:opacity-90 disabled:opacity-30 transition-all z-10"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
          
          <div className="flex justify-between items-center bg-white p-4 rounded-xl border shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase">Câu hỏi số {currentIndex + 1} trên {questions.length}</span>
            <div className="flex gap-2">
               <Button variant="outline" size="sm" onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))} disabled={currentIndex === 0}>Quay lại</Button>
               <Button size="sm" onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))} disabled={currentIndex === questions.length - 1}>Tiếp theo</Button>
            </div>
          </div>
        </div>

        {/* Sidebar bảng tiến độ theo mẫu */}
        <aside className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-6">
            <Button 
              onClick={handleSubmit} 
              disabled={isSubmitting}
              className="w-full h-12 rounded-xl text-lg font-bold shadow-md youth-gradient border-none text-white hover:opacity-90 uppercase"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : "Nộp bài thi"}
            </Button>

            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                const isActive = currentIndex === idx;
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={cn(
                      "aspect-square rounded-full flex items-center justify-center text-sm font-bold transition-all border-2",
                      isActive 
                        ? "bg-primary text-white border-primary scale-110 shadow-md" 
                        : isAnswered 
                          ? "bg-primary/10 text-primary border-primary/20" 
                          : "bg-slate-50 text-slate-400 border-slate-100 hover:border-primary/30"
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white/50 p-4 rounded-xl border border-dashed border-slate-300">
            <h4 className="text-[10px] font-black uppercase text-slate-500 mb-2">Chú thích</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[10px] font-bold">
                <div className="w-3 h-3 rounded-full bg-primary" /> Đang làm / Hiện tại
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold">
                <div className="w-3 h-3 rounded-full bg-primary/10 border border-primary/20" /> Đã trả lời
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold">
                <div className="w-3 h-3 rounded-full bg-slate-50 border border-slate-100" /> Chưa làm
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
