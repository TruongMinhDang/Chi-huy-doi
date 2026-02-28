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
import { Award, Users, Loader2, Flag, ShieldCheck } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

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
        title: "Đang khởi tạo", 
        description: "Hệ thống đang kết nối máy chủ. Vui lòng đợi trong giây lát...", 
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

      toast({ title: "Sẵn sàng!", description: `Chào mừng Đội viên ${formData.name}.` });
      router.push('/home');
    } catch (error: any) {
      console.error("Auth error:", error);
      toast({ title: "Lỗi kết nối", description: "Vui lòng kiểm tra lại kết nối internet và thử lại.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary w-10 h-10" /></div>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto shadow-xl border-4 border-white animate-bounce-soft">
            <Flag className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-black text-primary uppercase tracking-tighter">Chỉ Huy Đội Giỏi</h1>
          <p className="text-slate-600 font-bold text-lg uppercase">Liên Đội Trần Quang Khải</p>
        </div>

        <Card className="border-none shadow-2xl overflow-hidden rounded-3xl">
          <div className="h-3 youth-gradient" />
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-black uppercase">Đăng nhập thi</CardTitle>
            <CardDescription>Hệ thống thi trực tuyến bảo mật 2026</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleStart} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase flex items-center gap-2 text-slate-500">
                  <Award className="w-4 h-4 text-primary" /> Họ và tên Đội viên
                </label>
                <Input 
                  placeholder="Ví dụ: Nguyễn Văn A" 
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="h-14 border-2 rounded-2xl focus-visible:ring-primary"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase flex items-center gap-2 text-slate-500">
                  <Users className="w-4 h-4 text-primary" /> Lớp / Chi đội
                </label>
                <Input 
                  placeholder="Ví dụ: 9A1" 
                  value={formData.className}
                  onChange={e => setFormData(prev => ({ ...prev, className: e.target.value }))}
                  className="h-14 border-2 rounded-2xl focus-visible:ring-primary"
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full h-16 text-xl font-black youth-gradient hover:opacity-90 rounded-2xl transition-all shadow-lg text-white"
                disabled={loading}
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "VÀO THI NGAY"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="flex justify-center items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
          <ShieldCheck className="w-4 h-4 text-primary" /> Bảo mật mã hóa Server-side
        </div>
      </div>
    </div>
  );
}
