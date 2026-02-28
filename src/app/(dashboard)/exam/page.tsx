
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
import { Loader2, Timer, ChevronLeft, ChevronRight, Wifi, AlertTriangle } from 'lucide-react';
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
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'v' || e.key === 'u' || e.key === 's')) {
        e.preventDefault();
      }
    };
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    
    const handleVisibilityChange = () => {
      if (document.hidden && !isFinished) {
        toast({
          title: "Cảnh báo tập trung",
          description: "Vui lòng không rời khỏi trang khi đang làm bài thi!",
          variant: "destructive",
        });
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isFinished]);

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
      if (!confirm(`Bạn mới làm ${answeredCount}/${questions.length} câu. Bạn có chắc chắn muốn nộp bài?`)) return;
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
        await updateDoc(doc(db, 'users', user.uid), {
          highestScore: result.score
        });
        await refreshProfile();
      }

      setFinalScore(result.score);
      setIsFinished(true);
    } catch (error) {
      toast({ title: "Thông báo", description: "Không thể nộp bài thi.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-6 bg-slate-50">
        <div className="relative">
          <Loader2 className="w-16 h-16 animate-spin text-primary opacity-20" />
          <Loader2 className="w-16 h-16 animate-spin text-primary absolute inset-0 [animation-delay:-0.5s]" />
        </div>
        <p className="font-medium text-primary tracking-widest italic">Đang khởi tạo bài thi...</p>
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
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-primary/20">
      <header className="bg-white border-b h-20 flex items-center justify-between px-6 md:px-12 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-2xl text-[11px] font-bold text-emerald-600 border border-emerald-100">
            <Wifi className="w-4 h-4 animate-pulse" />
            <span className="hidden sm:inline">Hệ thống trực tuyến</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-400">
            Tiến độ làm bài: <span className="text-primary font-bold text-lg">{answeredCount}/{questions.length}</span>
          </div>
        </div>
        
        <div className="absolute left-1/2 -translate-x-1/2 hidden lg:block">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <h2 className="text-sm font-bold text-slate-700 tracking-tight">Hội thi Chỉ Huy Đội Giỏi 2026</h2>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-red-50 text-red-600 px-6 py-3 rounded-2xl font-mono font-bold text-2xl border border-red-100 shadow-sm shadow-red-100/50 transition-all">
          <Timer className="w-6 h-6" />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 md:p-10 grid grid-cols-1 lg:grid-cols-4 gap-10">
        <div className="lg:col-span-3 space-y-8">
          <QuestionCard
            index={currentIndex}
            question={currentQuestion.question}
            options={currentQuestion.options}
            points={currentQuestion.points}
            selectedOption={answers[currentQuestion.id] ?? null}
            onSelect={(val) => handleSelectOption(currentQuestion.id, val)}
            mediaUrl={currentQuestion.mediaUrl}
            mediaType={currentQuestion.mediaType}
            type={currentQuestion.type}
            placeholder={currentQuestion.placeholder}
          />
          
          <div className="flex justify-between items-center bg-white p-6 rounded-[2rem] border shadow-xl shadow-slate-200/50">
            <Button 
              variant="outline" 
              className="rounded-2xl h-14 px-8 font-bold border-2 hover:bg-slate-50 transition-all border-slate-100 text-slate-600"
              onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))} 
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="w-5 h-5 mr-2" /> Quay lại
            </Button>
            
            <div className="hidden md:flex gap-2">
              {questions.map((_, idx) => (
                <div 
                  key={idx}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    currentIndex === idx ? "w-10 youth-gradient" : "w-2 bg-slate-100"
                  )}
                />
              ))}
            </div>

            <Button 
              className="rounded-2xl h-14 px-8 font-bold youth-gradient border-none text-white hover:opacity-90 transition-all shadow-lg shadow-primary/20"
              onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))} 
              disabled={currentIndex === questions.length - 1}
            >
              Tiếp theo <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>

        <aside className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border shadow-2xl shadow-slate-200/50 space-y-8 sticky top-28">
            <Button 
              onClick={handleSubmit} 
              disabled={isSubmitting}
              className="w-full h-16 rounded-[1.5rem] text-xl font-bold shadow-xl shadow-primary/20 youth-gradient border-none text-white hover:scale-[1.02] active:scale-95 transition-all"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : "Nộp bài thi"}
            </Button>

            <div className="space-y-6">
              <div className="flex items-center justify-between px-1">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Danh sách câu hỏi</h4>
                <span className="text-[10px] font-bold text-primary">{answeredCount}/{questions.length} hoàn thành</span>
              </div>
              <div className="grid grid-cols-5 gap-3">
                {questions.map((q, idx) => {
                  const isAnswered = answers[q.id] !== undefined && answers[q.id] !== "";
                  const isActive = currentIndex === idx;
                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIndex(idx)}
                      className={cn(
                        "aspect-square rounded-2xl flex items-center justify-center text-sm font-bold transition-all border-2",
                        isActive 
                          ? "border-primary bg-primary text-white shadow-lg shadow-primary/20 scale-110 z-10" 
                          : isAnswered 
                            ? "border-emerald-100 bg-emerald-50 text-emerald-600" 
                            : "border-slate-50 bg-white text-slate-300 hover:border-slate-200"
                      )}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-orange-50 p-6 rounded-[1.5rem] border border-orange-100">
              <div className="flex gap-4">
                <AlertTriangle className="w-5 h-5 text-orange-500 shrink-0" />
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-orange-800 uppercase tracking-wider">Lưu ý</p>
                  <p className="text-[11px] text-orange-700 leading-relaxed font-medium">
                    Hệ thống tự động lưu bài. Bạn có thể thay đổi câu trả lời trước khi nhấn nộp bài.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
