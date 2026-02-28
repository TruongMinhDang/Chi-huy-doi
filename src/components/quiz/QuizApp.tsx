"use client";

import React, { useState, useEffect } from 'react';
import { signInAnonymously } from 'firebase/auth';
import { collection, addDoc, serverTimestamp, getDocs, query, limit } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Question, UserSession } from '@/lib/types';
import { ProgressBar } from './ProgressBar';
import { QuestionCard } from './QuestionCard';
import { Celebration } from './Celebration';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AlertCircle, Loader2, Send, Award, Users } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

// Mock questions for initial state or if DB is empty
const MOCK_QUESTIONS: Question[] = [
  {
    id: '1',
    question: "Đội TNTP Hồ Chí Minh được thành lập vào ngày tháng năm nào?",
    options: ["15/5/1941", "19/5/1941", "1/6/1941", "26/3/1941"],
    correctAnswer: 0
  },
  {
    id: '2',
    question: "Tổ chức Đội lúc đầu có tên gọi là gì?",
    options: [
      "Đội Nhi đồng cứu quốc",
      "Đội Nhi đồng Tiền phong",
      "Hội Nhi đồng cứu quốc",
      "Đội Nhi đồng Hồ Chí Minh"
    ],
    correctAnswer: 0
  },
  {
    id: '3',
    question: "Ai là người đội trưởng đầu tiên của Đội?",
    options: ["Nông Văn Dền", "Lý Tự Trọng", "Võ Thị Sáu", "Kim Đồng"],
    correctAnswer: 3
  }
];

export const QuizApp = () => {
  const [step, setStep] = useState<'register' | 'quiz' | 'finished'>('register');
  const [user, setUser] = useState<UserSession | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const [formData, setFormData] = useState({
    name: '',
    className: ''
  });

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const q = query(collection(db, "DeThi"), limit(39));
        const querySnapshot = await getDocs(q);
        const fetchedQuestions: Question[] = [];
        querySnapshot.forEach((doc) => {
          fetchedQuestions.push({ id: doc.id, ...doc.data() } as Question);
        });

        if (fetchedQuestions.length > 0) {
          setQuestions(fetchedQuestions);
        } else {
          // Fallback to mock for development/demo
          setQuestions(MOCK_QUESTIONS);
        }
      } catch (error) {
        console.error("Error fetching questions:", error);
        setQuestions(MOCK_QUESTIONS);
      }
    };

    fetchQuestions();
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.className) {
      toast({
        title: "Thông tin chưa đủ",
        description: "Vui lòng nhập họ tên và lớp của bạn.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const userCredential = await signInAnonymously(auth);
      setUser({
        uid: userCredential.user.uid,
        name: formData.name,
        className: formData.className
      });
      setStep('quiz');
      toast({
        title: "Bắt đầu bài thi",
        description: `Chào mừng ${formData.name}, chúc bạn thi tốt!`
      });
    } catch (error) {
      console.error("Auth error:", error);
      toast({
        title: "Lỗi đăng nhập",
        description: "Không thể khởi tạo phiên thi. Vui lòng thử lại sau.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleSubmitQuiz = async () => {
    if (Object.keys(answers).length < questions.length) {
      if (!confirm("Bạn chưa hoàn thành hết tất cả câu hỏi. Bạn có chắc chắn muốn nộp bài?")) {
        return;
      }
    }

    setSubmitting(true);
    try {
      let score = 0;
      questions.forEach(q => {
        if (answers[q.id] === q.correctAnswer) {
          score++;
        }
      });

      const resultData = {
        uid: user?.uid,
        studentName: user?.name,
        className: user?.className,
        answers,
        score,
        totalQuestions: questions.length,
        timestamp: serverTimestamp()
      };

      await addDoc(collection(db, "KetQuaThi"), resultData);
      
      setFinalScore(score);
      setStep('finished');
    } catch (error) {
      console.error("Submit error:", error);
      toast({
        title: "Lỗi nộp bài",
        description: "Có lỗi xảy ra khi lưu kết quả. Vui lòng thử lại.",
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };

  const answeredCount = Object.keys(answers).length;

  if (step === 'register') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="absolute top-0 left-0 w-full h-1/3 celebration-gradient clip-path-banner opacity-10" />
        <Card className="w-full max-w-md border-2 shadow-xl relative z-10 overflow-hidden">
          <div className="h-2 celebration-gradient" />
          <CardHeader className="text-center pt-8">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary animate-bounce-soft">
              <Award className="w-10 h-10" />
            </div>
            <CardTitle className="text-3xl font-bold font-headline tracking-tight text-primary">
              ĐỘI TRƯỞNG TÀI BA
            </CardTitle>
            <CardDescription className="text-lg font-medium text-accent">
              Hội thi Chỉ Huy Đội Giỏi 2026
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Award className="w-4 h-4 text-primary" /> Họ và tên Đội viên
                </label>
                <Input 
                  placeholder="Ví dụ: Nguyễn Văn A" 
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="h-12 border-2 focus-visible:ring-primary rounded-xl"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" /> Lớp / Chi đội
                </label>
                <Input 
                  placeholder="Ví dụ: 9A1" 
                  value={formData.className}
                  onChange={e => setFormData(prev => ({ ...prev, className: e.target.value }))}
                  className="h-12 border-2 focus-visible:ring-primary rounded-xl"
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full h-14 text-lg font-bold celebration-gradient hover:opacity-90 rounded-xl transition-all shadow-lg"
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  "BẮT ĐẦU THI NGAY"
                )}
              </Button>
            </form>
            <p className="mt-6 text-center text-xs text-muted-foreground">
              © 2026 Hội đồng Đội các cấp
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (step === 'quiz') {
    return (
      <div className="min-h-screen pt-16 pb-32 px-4 md:px-8 max-w-4xl mx-auto">
        <ProgressBar current={answeredCount} total={questions.length} />
        
        <header className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-primary mb-1 uppercase tracking-tight">Bài Thi Trực Tuyến</h2>
          <div className="flex items-center justify-center gap-4 text-sm font-medium text-muted-foreground">
            <span className="flex items-center gap-1"><Award className="w-4 h-4" /> {user?.name}</span>
            <span className="w-1 h-1 bg-muted-foreground rounded-full" />
            <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {user?.className}</span>
          </div>
        </header>

        <div className="space-y-8">
          {questions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              index={idx}
              question={q.question}
              options={q.options}
              selectedOption={answers[q.id] ?? null}
              onSelect={(optionIdx) => handleSelectOption(q.id, optionIdx)}
            />
          ))}
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-md border-t border-border shadow-2xl flex justify-center items-center gap-6">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-sm font-bold text-muted-foreground">Tiến độ</span>
            <span className="text-lg font-black text-primary">{answeredCount} / {questions.length}</span>
          </div>
          <Button 
            size="lg" 
            onClick={handleSubmitQuiz} 
            disabled={submitting}
            className="h-14 px-12 rounded-2xl text-lg font-bold shadow-lg celebration-gradient hover:scale-105 transition-transform"
          >
            {submitting ? (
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
    );
  }

  if (step === 'finished') {
    return (
      <Celebration 
        score={finalScore} 
        total={questions.length} 
        onRestart={() => {
          setAnswers({});
          setStep('quiz');
        }}
      />
    );
  }

  return null;
};