
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signInAnonymously } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Award, Users, Loader2, AlertCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function LandingPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', className: '' });

  useEffect(() => {
    if (!authLoading && user) {
      router.push('/home');
    }
  }, [user, authLoading, router]);

  const handleStart = async (e: React.FormEvent) => {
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
      // Đăng nhập ẩn danh
      const userCredential = await signInAnonymously(auth);
      const uid = userCredential.user.uid;

      // Khởi tạo profile user trong Firestore
      await setDoc(doc(db, 'users', uid), {
        uid,
        fullName: formData.name,
        classGroup: formData.className,
        highestScore: 0,
        createdAt: serverTimestamp(),
      });

      toast({
        title: "Định danh thành công",
        description: `Chào mừng ${formData.name}, chúc bạn thi tốt!`
      });
      router.push('/home');
    } catch (error: any) {
      console.error("Auth error:", error);
      let errorMsg = "Không thể khởi tạo phiên thi. Vui lòng thử lại.";
      
      if (error.code === 'auth/operation-not-allowed') {
        errorMsg = "LỖI HỆ THỐNG: Bạn cần bật 'Anonymous Sign-in' trong Firebase Console.";
      }

      toast({
        title: "Lỗi hệ thống",
        description: errorMsg,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary w-10 h-10" /></div>;

  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-[80vh] bg-background">
      <div className="absolute top-0 left-0 w-full h-1/3 celebration-gradient clip-path-banner opacity-10 pointer-events-none" />
      
      <Card className="w-full max-w-md border-2 shadow-xl relative z-10 overflow-hidden">
        <div className="h-2 celebration-gradient" />
        <CardHeader className="text-center pt-8">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary animate-bounce-soft">
            <Award className="w-10 h-10" />
          </div>
          <CardTitle className="text-3xl font-bold font-headline tracking-tight text-primary uppercase">
            CHỈ HUY ĐỘI GIỎI
          </CardTitle>
          <CardDescription className="text-lg font-medium text-accent">
            Hội thi Chỉ Huy Đội Giỏi năm 2026
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleStart} className="space-y-6">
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
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "VÀO HỆ THỐNG"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="max-w-md mt-6 space-y-4">
        <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 text-destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle className="font-bold">Lưu ý cho Quản trị viên</AlertTitle>
          <AlertDescription className="text-xs">
            Đảm bảo đã kích hoạt <strong>Anonymous Auth</strong> trong Firebase Console để học sinh có thể đăng nhập.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
