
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
import { Loader2, Timer, ChevronLeft, ChevronRight, Wifi, ShieldAlert } from 'lucide-react';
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
      if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'v' || e.key === 'u' || e.key === 's' || e.key === 'p')) {
        e.preventDefault();
        toast({ title: "Cảnh báo bảo mật", description: "Hành động này bị vô hiệu hóa.", variant: "destructive" });
      }
    };
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    
    const handleVisibilityChange = () => {
      if (document.hidden && !isFinished) {
        toast({
          title: "Cảnh báo bảo mật",
          description: "Vui lòng không rời khỏi trang thi. Mọi hành động đều được ghi lại!",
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
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-emerald-100 border-t-emerald-500 animate-spin" />
          <div className="absolute inset-4 rounded-full border-4 border-blue-100 border-t-blue-500 animate-spin" style={{ animationDirection: 'reverse' }} />
        </div>
        <p className="font-black text-[#111111] animate-pulse">Đang chuẩn bị đề thi...</p>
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
    <div className="min-h-screen bg-[#f8fafc] flex flex-col relative">
      <header className="bg-white/95 backdrop-blur-xl border-b-2 h-16 md:h-20 flex items-center justify-between px-4 md:px-12 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden sm:flex items-center gap-2 bg-emerald-100 px-3 py-1.5 rounded-lg text-[11px] font-black text-emerald-900 border-2 border-emerald-300">
            <Wifi className="w-3.5 h-3.5" />
            <span className="tracking-wide uppercase">ĐANG TRỰC TUYẾN</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Tiến độ</span>
            <span className="text-xl font-black text-[#111111] leading-none">{answeredCount}/{questions.length}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3 bg-red-100 text-red-900 px-4 md:px-6 py-2 md:py-3 rounded-xl font-black text-lg md:text-2xl border-2 border-red-300 shadow-md">
          <Timer className="w-5 h-5 md:w-6 md:h-6 animate-pulse" />
          <span className="font-mono tabular-nums">{formatTime(timeLeft)}</span>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8 mb-40">
        <div className="lg:col-span-3 space-y-6 md:space-y-8">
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
            placeholder={currentQuestion.placeholder}
          />
          
          <div className="flex justify-between items-center bg-white p-6 rounded-[2rem] border-2 border-slate-300 shadow-xl">
            <Button 
              variant="outline" 
              className="rounded-2xl h-12 md:h-14 px-6 md:px-8 font-black border-2 border-slate-400 text-[#111111] hover:bg-slate-100 transition-all"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setCurrentIndex(prev => Math.max(0, prev - 1));
              }} 
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="w-5 h-5 mr-2" /> Quay lại
            </Button>
            
            <div className="hidden sm:flex gap-2">
              {questions.map((_, idx) => (
                <div key={idx} className={cn("h-2 rounded-full transition-all duration-500", currentIndex === idx ? "w-10 youth-gradient shadow-md" : "w-3 bg-slate-300")} />
              ))}
            </div>

            <Button 
              className="rounded-2xl h-12 md:h-14 px-6 md:px-8 font-black youth-gradient border-none text-white hover:scale-105 transition-all shadow-lg"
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
          <div className="bg-white p-6 rounded-[2.5rem] border-2 border-slate-400 shadow-2xl space-y-6 lg:sticky lg:top-24">
            <Button 
              onClick={handleSubmit} 
              disabled={isSubmitting}
              className="w-full h-14 md:h-16 rounded-[1.5rem] text-lg font-black youth-gradient border-none text-white hover:scale-[1.03] active:scale-95 transition-all shadow-xl"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : "Nộp bài ngay"}
            </Button>

            <div className="space-y-4">
              <h4 className="text-[12px] font-black text-[#111111] uppercase tracking-[0.2em] px-1">Danh sách câu hỏi</h4>
              <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-4 xl:grid-cols-5 gap-3 max-h-[400px] overflow-y-auto p-2 custom-scrollbar border-2 border-slate-100 rounded-2xl">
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
                          ? "border-blue-600 youth-gradient text-white shadow-xl scale-110 z-10" 
                          : isAnswered 
                            ? "border-emerald-600 bg-emerald-50 text-emerald-900" 
                            : "border-slate-300 bg-white text-[#111111] hover:border-slate-500"
                      )}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-amber-100 p-4 rounded-2xl border-2 border-amber-400 shadow-sm">
              <div className="flex gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-900 shrink-0" />
                <div className="space-y-1">
                  <p className="text-[11px] font-black text-amber-900 uppercase tracking-wider">Hệ thống an ninh</p>
                  <p className="text-[11px] text-amber-950 leading-tight font-black">
                    Mọi hành động rời khỏi trang thi đều được ghi nhận tự động.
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
