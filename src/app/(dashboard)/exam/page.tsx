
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
import { Loader2, Send, Timer, AlertTriangle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { getExamQuestions, submitExamAction } from '@/app/actions/exam-actions';
import { EXAM_CONFIG } from '@/lib/mock-data';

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

  // 1. Khởi tạo đề thi bảo mật từ Server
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

  // 2. Chống gian lận: Chặn chuột phải & Copy-Paste
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'v' || e.key === 'u' || e.key === 's')) {
        e.preventDefault();
        toast({ title: "Cảnh báo", description: "Hành động bị chặn để bảo vệ tính công bằng!" });
      }
    };
    
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // 3. Chống gian lận: Theo dõi Page Visibility
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && !isFinished) {
        toast({
          title: "Lưu ý tập trung!",
          description: "Hệ thống ghi nhận bạn đã rời khỏi trang làm bài.",
          variant: "destructive"
        });
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [isFinished]);

  // 4. Đồng hồ đếm ngược 90 phút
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
    return `${h > 0 ? h + ':' : ''}${m < 10 && h > 0 ? '0' + m : m}:${s < 10 ? '0' + s : s}`;
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (isFinished) return;
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = async () => {
    if (isSubmitting || isFinished || !user || !db) return;

    setIsSubmitting(true);
    try {
      // Chấm điểm bảo mật phía Server (không để lộ đáp án ở Client)
      const result = await submitExamAction(answers);
      
      // Lưu kết quả vào bộ sưu tập 'exam_attempts'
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

      // Cập nhật điểm cao nhất trong bộ sưu tập 'users'
      if (result.score > (profile?.highestScore || 0)) {
        await updateDoc(doc(db, 'users', user.uid), {
          highestScore: result.score
        });
        await refreshProfile();
      }

      setFinalScore(result.score);
      setIsFinished(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error("Submit error:", error);
      toast({ title: "Lỗi", description: "Không thể nộp bài thi.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="font-bold text-primary animate-pulse uppercase tracking-widest">Đang khởi tạo bài thi bảo mật...</p>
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

  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / questions.length) * 100;

  return (
    <div className="min-h-screen bg-slate-50 pb-40">
      {/* Sticky Progress & Timer */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <div className="bg-primary text-white p-3 shadow-md flex justify-between items-center md:px-12">
          <div className="flex items-center gap-2">
            <Timer className={`w-5 h-5 ${timeLeft < 300 ? 'text-yellow-300 animate-pulse' : ''}`} />
            <span className="font-mono text-xl font-bold">{formatTime(timeLeft)}</span>
          </div>
          <div className="hidden md:block font-bold text-sm uppercase">
            {profile?.fullName} — {profile?.classGroup}
          </div>
          <div className="flex items-center gap-2 text-sm font-bold">
            TIẾN ĐỘ: {answeredCount}/{questions.length}
          </div>
        </div>
        <div className="h-2 bg-slate-200">
          <div 
            className="h-full bg-yellow-400 transition-all duration-500" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto pt-24 px-4 space-y-8">
        <header className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-primary flex items-start gap-4">
          <div className="p-3 bg-primary/10 rounded-xl text-primary">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-primary uppercase">Hội thi Chỉ Huy Đội Giỏi 2026</h1>
            <p className="text-muted-foreground text-xs font-medium mt-1">Lưu ý: Sau khi nộp bài bạn sẽ biết ngay điểm số. Hệ thống sẽ ghi nhận điểm cao nhất của bạn.</p>
          </div>
        </header>

        <div className="space-y-6">
          {questions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              index={idx}
              question={q.question}
              options={q.options}
              selectedOption={answers[q.id] ?? null}
              onSelect={(optIdx) => handleSelectOption(q.id, optIdx)}
              mediaUrl={q.mediaUrl}
              mediaType={q.mediaType}
            />
          ))}
        </div>

        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-40">
          <Button 
            size="lg" 
            onClick={handleSubmit} 
            disabled={isSubmitting}
            className="w-full h-16 rounded-2xl text-xl font-bold shadow-2xl youth-gradient hover:scale-[1.02] transition-all border-4 border-white text-white"
          >
            {isSubmitting ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <>
                <Send className="w-6 h-6 mr-2" />
                NỘP BÀI THI
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
