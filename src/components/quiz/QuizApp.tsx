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
    correctAnswer: 0,
    type: 'multiple-choice',
    points: 1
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
    correctAnswer: 0,
    type: 'multiple-choice',
    points: 1
  },
  {
    id: '3',
    question: "Ai là người đội trưởng đầu tiên của Đội?",
    options: ["Nông Văn Dền", "Lý Tự Trọng", "Võ Thị Sáu", "Kim Đồng"],
    correctAnswer: 3,
    type: 'multiple-choice',
    points: 1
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
        if (answers[q.id] === (q as any).correctAnswer) {
          score += q.points;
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

      await addDoc(collection(db, "exam_attempts"), resultData);
      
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
      <div className="flex items-center justify-center p-4 py-20 bg-background">
        <Card className="w-full max-w-md border-none shadow-2xl relative z-10 overflow-hidden rounded-[2.5rem]">
          <div className="h-2 youth-gradient" />
          <CardHeader className="text-center pt-8">
            <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-4 text-emerald-600 animate-bounce-soft">
              <Award className="w-10 h-10" />
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight text-slate-800">
              CHỈ HUY ĐỘI GIỎI 2026
            </CardTitle>
            <CardDescription className="text-lg font-medium text-slate-400">
              Liên Đội Trần Quang Khải
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 ml-1">Họ và tên Đội viên</label>
                <Input 
                  placeholder="Ví dụ: Nguyễn Văn A" 
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="h-14 border-2 bg-slate-50/50 rounded-2xl focus-visible:ring-primary border-transparent focus:border-primary transition-all font-bold"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 ml-1">Lớp / Chi đội</label>
                <Input 
                  placeholder="Ví dụ: 9A1" 
                  value={formData.className}
                  onChange={e => setFormData(prev => ({ ...prev, className: e.target.value }))}
                  className="h-14 border-2 bg-slate-50/50 rounded-2xl focus-visible:ring-primary border-transparent focus:border-primary transition-all font-bold"
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full h-14 text-lg font-bold youth-gradient hover:opacity-90 rounded-2xl transition-all shadow-xl shadow-blue-100 text-white border-none"
                disabled={loading}
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "VÀO THI NGAY"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (step === 'quiz') {
    return (
      <div className="pt-16 pb-40 px-4 md:px-8 max-w-4xl mx-auto">
        <ProgressBar current={answeredCount} total={questions.length} />
        <div className="space-y-8">
          {questions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              id={q.id}
              index={idx}
              question={q.question}
              options={q.options}
              points={q.points}
              type={q.type}
              selectedOption={answers[q.id] ?? null}
              onSelect={(optionIdx) => handleSelectOption(q.id, optionIdx)}
            />
          ))}
        </div>
      </div>
    );
  }

  return null;
};
