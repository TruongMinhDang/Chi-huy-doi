"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signInAnonymously } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, isConfigValid } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Award, Users, Loader2, Flag, ShieldCheck, AlertTriangle } from 'lucide-react';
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
    
    if (!isConfigValid || !auth || !db) {
      toast({ 
        title: "Lỗi hệ thống", 
        description: "Vui lòng nhấn 'Connect to Firebase' ở thanh công cụ phía trên.", 
        variant: "destructive" 
      });
      return;
    }

    if (!formData.name || !formData.className) {
      toast({ title: "Thiếu thông tin", description: "Vui lòng nhập Họ tên và Lớp.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const userCredential = await signInAnonymously(auth);
      const uid = userCredential.user.uid;

      await setDoc(doc(db, 'users', uid), {
        uid,
        fullName: formData.name,
        classGroup: formData.className,
        role: 'student',
        highestScore: 0,
        createdAt: serverTimestamp(),
      });

      toast({ title: "Thành công", description: `Chào mừng Đội viên ${formData.name}!` });
      router.push('/home');
    } catch (error: any) {
      console.error("Auth error:", error);
      toast({ title: "Lỗi đăng nhập", description: "Không thể khởi tạo phiên thi. Hãy đảm bảo đã bật Anonymous Auth.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary w-10 h-10" /></div>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-4" suppressHydrationWarning>
      <div className="w-full max-w-md space-y-8 relative">
        {!isConfigValid && (
          <Alert variant="destructive" className="border-2 animate-pulse bg-white">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Yêu cầu kết nối</AlertTitle>
            <AlertDescription>
              Vui lòng nhấn nút <b>"Connect to Firebase"</b> ở thanh công cụ phía trên để kích hoạt ứng dụng.
            </AlertDescription>
          </Alert>
        )}

        <div className="text-center space-y-2">
          <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto shadow-xl border-4 border-white animate-bounce-soft">
            <Flag className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-black text-primary uppercase tracking-tighter">Chỉ Huy Đội Giỏi</h1>
          <p className="text-secondary-foreground font-bold text-lg uppercase">Liên Đội Trần Quang Khải</p>
        </div>

        <Card className="border-none shadow-2xl overflow-hidden rounded-3xl">
          <div className="h-3 youth-gradient" />
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-black">ĐĂNG NHẬP THI</CardTitle>
            <CardDescription>Hệ thống thi trực tuyến bảo mật 2026</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleStart} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2">
                  <Award className="w-4 h-4 text-primary" /> Họ và tên Đội viên
                </label>
                <Input 
                  placeholder="Ví dụ: Nguyễn Văn A" 
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="h-14 border-2 rounded-2xl focus-visible:ring-primary"
                  required
                  disabled={!isConfigValid}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" /> Lớp / Chi đội
                </label>
                <Input 
                  placeholder="Ví dụ: 9A1" 
                  value={formData.className}
                  onChange={e => setFormData(prev => ({ ...prev, className: e.target.value }))}
                  className="h-14 border-2 rounded-2xl focus-visible:ring-primary"
                  required
                  disabled={!isConfigValid}
                />
              </div>
              <Button 
                type="submit" 
                className="w-full h-16 text-xl font-black youth-gradient hover:opacity-90 rounded-2xl transition-all shadow-lg text-white"
                disabled={loading || !isConfigValid}
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "BẮT ĐẦU THI"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="flex justify-center items-center gap-2 text-muted-foreground text-[10px] font-black uppercase tracking-widest">
          <ShieldCheck className="w-4 h-4 text-primary" /> Bảo mật bởi Firebase Studio 2025
        </div>
      </div>
    </div>
  );
}
