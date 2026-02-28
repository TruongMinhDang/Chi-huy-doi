"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { collection, addDoc, serverTimestamp, doc, updateDoc, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Question } from '@/lib/types';
import { QuestionCard } from '@/components/quiz/QuestionCard';
import { ProgressBar } from '@/components/quiz/ProgressBar';
import { Celebration } from '@/components/quiz/Celebration';
import { Button } from '@/components/ui/button';
import { Loader2, Send, AlertCircle, RefreshCw } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ExamPage() {
  const { user, profile, refreshProfile } = useAuth();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  // Tải đề thi từ Firestore
  useEffect(() => {
    const fetchQuestions = async () => {
      if (!db) return;
      try {
        const q = query(collection(db, 'DeThi'));
        const querySnapshot = await getDocs(q);
        const fetchedQuestions: Question[] = [];
        querySnapshot.forEach((doc) => {
          fetchedQuestions.push({ id: doc.id, ...doc.data() } as Question);
        });

        // Sắp xếp: trắc nghiệm trước, kỹ năng sau (nếu có trường type)
        fetchedQuestions.sort((a, b) => {
          if (a.type === 'multiple-choice' && b.type === 'skill') return -1;
          if (a.type === 'skill' && b.type === 'multiple-choice') return 1;
          return 0;
        });

        setQuestions(fetchedQuestions);
      } catch (error) {
        console.error("Error fetching questions:", error);
        toast({
          title: "Lỗi tải đề thi",
          description: "Không thể lấy dữ liệu từ hệ thống. Vui lòng kiểm tra kết nối.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = questions.length;

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = async () => {
    if (totalQuestions === 0) return;

    if (answeredCount < totalQuestions) {
      if (!confirm(`Bạn mới trả lời ${answeredCount}/${totalQuestions} câu. Bạn có chắc chắn muốn nộp bài?`)) {
        return;
      }
    }

    setIsSubmitting(true);
    try {
      let finalScore = 0;
      questions.forEach(q => {
        if (answers[q.id] === q.correctAnswer) {
          finalScore += q.points || 0;
        }
      });
      
      finalScore = Math.round(finalScore * 10) / 10;

      await addDoc(collection(db, 'results'), {
        uid: user?.uid,
        studentName: profile?.fullName,
        classGroup: profile?.classGroup,
        score: finalScore,
        totalQuestions,
        answers,
        submittedAt: serverTimestamp(),
      });

      if (finalScore > (profile?.highestScore || 0)) {
        await updateDoc(doc(db, 'users', user!.uid), {
          highestScore: finalScore
        });
        await refreshProfile();
      }

      setScore(finalScore);
      setIsFinished(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error("Submit error:", error);
      toast({
        title: "Lỗi nộp bài",
        description: "Có lỗi xảy ra khi lưu kết quả. Vui lòng thử lại.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="text-muted-foreground font-medium animate-pulse">Đang tải đề thi từ hệ thống...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-6 text-center px-4">
        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center text-muted-foreground">
          <AlertCircle className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Chưa có đề thi</h2>
          <p className="text-muted-foreground max-w-sm mx-auto">
            Hệ thống chưa tìm thấy dữ liệu câu hỏi trong bộ sưu tập 'DeThi'. Vui lòng liên hệ quản trị viên.
          </p>
        </div>
        <Button onClick={() => window.location.reload()} variant="outline" className="rounded-xl">
          <RefreshCw className="w-4 h-4 mr-2" /> Thử lại
        </Button>
      </div>
    );
  }

  if (isFinished) {
    return (
      <Celebration 
        score={score} 
        total={60} 
        onRestart={() => {
          setAnswers({});
          setIsFinished(false);
          window.location.reload();
        }}
      />
    );
  }

  const mcqQuestions = questions.filter(q => q.type === 'multiple-choice');
  const skillQuestions = questions.filter(q => q.type === 'skill');

  return (
    <div className="relative">
      <ProgressBar current={answeredCount} total={totalQuestions} />
      
      <div className="pt-10 pb-32 max-w-3xl mx-auto space-y-8 animate-in fade-in duration-700">
        <header className="space-y-4">
          <div className="flex items-center gap-3 text-primary mb-2">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <PenTool className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold uppercase tracking-tight">Bài thi Chỉ Huy Đội Giỏi</h1>
              <p className="text-sm text-muted-foreground font-medium">Hệ thống: {totalQuestions} câu hỏi | Thang điểm: 60</p>
            </div>
          </div>
          
          <Alert className="border-2 bg-accent/5 border-accent/20 rounded-2xl">
            <AlertCircle className="h-5 w-5 text-accent" />
            <AlertTitle className="text-accent font-bold">Lưu ý quan trọng</AlertTitle>
            <AlertDescription className="text-muted-foreground">
              Bài thi gồm các câu hỏi kiến thức và kỹ năng. Hãy kiểm tra kỹ các phương án trước khi nhấn nộp bài.
            </AlertDescription>
          </Alert>
        </header>

        <div className="space-y-6">
          {mcqQuestions.length > 0 && (
            <>
              <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
                <h2 className="text-sm font-black text-primary uppercase tracking-widest">Phần 1: Kiến thức trắc nghiệm</h2>
              </div>
              {mcqQuestions.map((q, idx) => (
                <QuestionCard
                  key={q.id}
                  index={idx}
                  question={q.question}
                  options={q.options}
                  selectedOption={answers[q.id] ?? null}
                  onSelect={(optIdx) => handleSelectOption(q.id, optIdx)}
                />
              ))}
            </>
          )}

          {skillQuestions.length > 0 && (
            <>
              <div className="bg-accent/5 p-4 rounded-xl border border-accent/10 mt-12">
                <h2 className="text-sm font-black text-accent uppercase tracking-widest">Phần 2: Kỹ năng Chỉ Huy</h2>
              </div>
              {skillQuestions.map((q, idx) => (
                <QuestionCard
                  key={q.id}
                  index={idx + mcqQuestions.length}
                  question={q.question}
                  options={q.options}
                  selectedOption={answers[q.id] ?? null}
                  onSelect={(optIdx) => handleSelectOption(q.id, optIdx)}
                />
              ))}
            </>
          )}
        </div>

        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-40 md:bottom-8">
          <Button 
            size="lg" 
            onClick={handleSubmit} 
            disabled={isSubmitting}
            className="w-full h-14 rounded-2xl text-lg font-bold shadow-2xl celebration-gradient hover:scale-[1.02] transition-all border-4 border-white"
          >
            {isSubmitting ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                NỘP BÀI THI
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

function PenTool(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 19 7-7 3 3-7 7-3-3z" />
      <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="m2 2 5 5" />
      <path d="m8.5 8.5 7 7" />
    </svg>
  );
}