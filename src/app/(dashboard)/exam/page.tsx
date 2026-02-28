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
        toast({ title: "Cảnh báo", description: "Hành động này bị vô hiệu hóa để bảo vệ đề thi.", variant: "destructive" });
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
      <div className="h-screen flex flex-col items-center justify-center gap-8 bg-slate-50">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-emerald-100 border-t-emerald-500 animate-spin" />
          <div className="absolute inset-4 rounded-full border-4 border-blue-100 border-t-blue-500 animate-spin" style={{ animationDirection: 'reverse' }} />
        </div>
        <p className="font-bold text-slate-500 animate-pulse">Đang chuẩn bị đề thi Lexend...</p>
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
    <div className="min-h-screen bg-slate-50 flex flex-col font-lexend">
      {/* Header Chuyên nghiệp */}
      <header className="bg-white/90 backdrop-blur-xl border-b h-20 md:h-24 flex items-center justify-between px-4 md:px-12 sticky top-0 z-50 shadow-sm transition-all">
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden sm:flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-xl text-[10px] font-bold text-emerald-600 border border-emerald-100">
            <Wifi className="w-3.5 h-3.5 animate-icon-cycle" />
            <span className="tracking-wide">Đang trực tuyến</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tiến độ làm bài</span>
            <span className="text-lg md:text-xl font-bold text-slate-700">{answeredCount}/{questions.length}</span>
          </div>
        </div>
        
        <div className="absolute left-1/2 -translate-x-1/2 hidden xl:block text-center">
          <h2 className="text-sm font-bold text-slate-800 tracking-tight">Hội thi Chỉ Huy Đội Giỏi 2026</h2>
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-0.5">Liên Đội Trần Quang Khải</p>
        </div>

        <div className="flex items-center gap-3 bg-red-50 text-red-600 px-5 md:px-8 py-3 md:py-4 rounded-2xl md:rounded-3xl font-bold text-xl md:text-3xl border border-red-100 shadow-xl shadow-red-100/20">
          <Timer className="w-5 h-5 md:w-8 md:h-8 animate-pulse" />
          <span className="font-mono tabular-nums">{formatTime(timeLeft)}</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-12">
        <div className="lg:col-span-3 space-y-8 md:space-y-10">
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
            type={currentQuestion.type}
            placeholder={currentQuestion.placeholder}
          />
          
          <div className="flex justify-between items-center bg-white p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] border shadow-xl shadow-slate-200/40">
            <Button 
              variant="outline" 
              className="rounded-2xl h-14 md:h-16 px-6 md:px-10 font-bold border-2 hover:bg-slate-50 border-slate-100 text-slate-500"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setCurrentIndex(prev => Math.max(0, prev - 1));
              }} 
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="w-5 h-5 mr-2" /> <span className="hidden sm:inline">Quay lại</span>
            </Button>
            
            <div className="hidden sm:flex gap-2">
              {questions.map((_, idx) => (
                <div key={idx} className={cn("h-1.5 rounded-full transition-all duration-700", currentIndex === idx ? "w-8 youth-gradient" : "w-1.5 bg-slate-100")} />
              ))}
            </div>

            <Button 
              className="rounded-2xl h-14 md:h-16 px-6 md:px-10 font-bold youth-gradient border-none text-white hover:opacity-90 transition-all shadow-lg shadow-blue-200/50"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1));
              }} 
              disabled={currentIndex === questions.length - 1}
            >
              <span className="hidden sm:inline">Tiếp theo</span> <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>

        {/* Sidebar tiến độ */}
        <aside className="space-y-8">
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border shadow-xl shadow-slate-200/40 space-y-8 sticky top-28">
            <Button 
              onClick={handleSubmit} 
              disabled={isSubmitting}
              className="w-full h-16 md:h-20 rounded-[1.8rem] md:rounded-[2rem] text-xl md:text-2xl font-bold shadow-xl shadow-blue-200/30 youth-gradient border-none text-white hover:scale-[1.02] active:scale-95 transition-all"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : "Nộp bài ngay"}
            </Button>

            <div className="space-y-6">
              <div className="flex items-center justify-between px-1">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bảng số câu</h4>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">{answeredCount}/{questions.length} đã xong</span>
              </div>
              <div className="grid grid-cols-5 gap-3 md:gap-4">
                {questions.map((q, idx) => {
                  const isAnswered = answers[q.id] !== undefined && answers[q.id] !== "";
                  const isActive = currentIndex === idx;
                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIndex(idx)}
                      className={cn(
                        "aspect-square rounded-xl md:rounded-2xl flex items-center justify-center text-xs md:text-sm font-bold transition-all border-2",
                        isActive 
                          ? "border-blue-400 youth-gradient text-white shadow-lg scale-110 z-10" 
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

            <div className="bg-amber-50/50 p-5 rounded-[1.8rem] border border-amber-100">
              <div className="flex gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0" />
                <div className="space-y-0.5">
                  <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wider">Lưu ý an toàn</p>
                  <p className="text-[10px] text-amber-700/80 leading-relaxed font-medium">
                    Hệ thống tự động ghi lại hành động bất thường.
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