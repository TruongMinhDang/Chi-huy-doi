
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
import { Loader2, Timer, ChevronLeft, ChevronRight, Wifi, ShieldAlert, AlertCircle } from 'lucide-react';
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
    // Chống sao chép và chuột phải
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'v' || e.key === 'u' || e.key === 's' || e.key === 'p')) {
        e.preventDefault();
        toast({ title: "Cảnh báo", description: "Hành động này bị vô hiệu hóa để bảo vệ đề thi.", variant: "destructive" });
      }
    };
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    
    // Cảnh báo khi rời tab
    const handleVisibilityChange = () => {
      if (document.hidden && !isFinished) {
        toast({
          title: "Cảnh báo bảo mật",
          description: "Vui lòng không rời khỏi trang thi. Mọi hành động rời trang đều được ghi lại!",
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
      if (!confirm(`Bạn mới hoàn thành ${answeredCount}/${questions.length} câu. Bạn có chắc chắn muốn nộp bài ngay bây giờ?`)) return;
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
      toast({ title: "Lỗi nộp bài", description: "Hệ thống gặp sự cố khi nộp bài. Vui lòng thử lại.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-8 bg-slate-50">
        <div className="relative">
          <div className="w-20 h-20 rounded-full border-4 border-emerald-100 border-t-emerald-500 animate-spin" />
        </div>
        <p className="font-semibold text-emerald-600 tracking-wider">Đang chuẩn bị đề thi Lexend...</p>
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
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white/80 backdrop-blur-md border-b h-24 flex items-center justify-between px-8 md:px-16 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3 bg-emerald-50 px-5 py-2.5 rounded-2xl text-[12px] font-bold text-emerald-600 border border-emerald-100">
            <Wifi className="w-4 h-4 animate-pulse" />
            <span>Kết nối trực tuyến</span>
          </div>
          <div className="hidden lg:flex items-center gap-2 text-sm font-semibold text-slate-500">
            Tiến độ: <span className="text-emerald-600 font-bold text-xl">{answeredCount}/{questions.length}</span>
          </div>
        </div>
        
        <div className="absolute left-1/2 -translate-x-1/2 hidden xl:block">
          <div className="flex flex-col items-center">
            <h2 className="text-sm font-bold text-slate-800 tracking-tight">Hội thi Chỉ Huy Đội Giỏi 2026</h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Hệ thống thi chuyên nghiệp</p>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-red-50 text-red-600 px-8 py-4 rounded-3xl font-mono font-bold text-3xl border border-red-100 shadow-xl shadow-red-100/30 transition-all">
          <Timer className="w-8 h-8" />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 md:p-12 grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-3 space-y-10">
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
          
          <div className="flex justify-between items-center bg-white p-8 rounded-[3rem] border shadow-2xl shadow-slate-200/50">
            <Button 
              variant="outline" 
              className="rounded-2xl h-16 px-10 font-bold border-2 hover:bg-slate-50 transition-all border-slate-100 text-slate-600"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setCurrentIndex(prev => Math.max(0, prev - 1));
              }} 
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="w-6 h-6 mr-3" /> Quay lại
            </Button>
            
            <div className="hidden md:flex gap-3">
              {questions.map((_, idx) => (
                <div 
                  key={idx}
                  className={cn(
                    "h-2 rounded-full transition-all duration-700",
                    currentIndex === idx ? "w-12 youth-gradient" : "w-2.5 bg-slate-100"
                  )}
                />
              ))}
            </div>

            <Button 
              className="rounded-2xl h-16 px-10 font-bold youth-gradient border-none text-white hover:opacity-90 transition-all shadow-xl shadow-blue-200"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1));
              }} 
              disabled={currentIndex === questions.length - 1}
            >
              Tiếp theo <ChevronRight className="w-6 h-6 ml-3" />
            </Button>
          </div>
        </div>

        <aside className="space-y-10">
          <div className="bg-white p-10 rounded-[3rem] border shadow-2xl shadow-slate-200/50 space-y-10 sticky top-32">
            <Button 
              onClick={handleSubmit} 
              disabled={isSubmitting}
              className="w-full h-20 rounded-[2rem] text-2xl font-bold shadow-2xl shadow-blue-100 youth-gradient border-none text-white hover:scale-[1.02] active:scale-95 transition-all"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : "Nộp bài ngay"}
            </Button>

            <div className="space-y-8">
              <div className="flex items-center justify-between px-2">
                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Tiến độ bài làm</h4>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">{answeredCount}/{questions.length} câu</span>
              </div>
              <div className="grid grid-cols-5 gap-4">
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
                          ? "border-blue-500 youth-gradient text-white shadow-xl scale-110 z-10" 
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

            <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100">
              <div className="flex gap-4">
                <ShieldAlert className="w-6 h-6 text-amber-500 shrink-0" />
                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-amber-800 uppercase tracking-widest">Lưu ý an toàn</p>
                  <p className="text-[11px] text-amber-700 leading-relaxed font-medium">
                    Hệ thống sẽ ghi lại mọi hành động bất thường. Đừng cố gắng sao chép đề thi.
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
