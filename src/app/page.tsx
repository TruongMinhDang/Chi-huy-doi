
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
      toast({ title: "Thiếu thông tin", description: "Vui lòng nhập họ tên và lớp.", variant: "destructive" });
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

      toast({ title: "Chào mừng!", description: `Đội viên ${formData.name} đã sẵn sàng.` });
      router.push('/home');
    } catch (error: any) {
      console.error("Auth error:", error);
      toast({ title: "Lỗi kết nối", description: "Vui lòng kiểm tra lại đường truyền internet.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary w-10 h-10" /></div>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-4">
      <div className="w-full max-w-md space-y-12">
        <div className="text-center space-y-4">
          <div className="w-28 h-28 youth-gradient rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-blue-200 animate-bounce-soft">
            <Flag className="w-14 h-14 text-white" />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Chỉ Huy Đội Giỏi</h1>
            <p className="text-slate-500 font-bold text-lg">Liên Đội Trần Quang Khải</p>
          </div>
        </div>

        <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
          <CardHeader className="text-center pt-10 pb-6">
            <CardTitle className="text-2xl font-black text-slate-800">Đăng nhập dự thi</CardTitle>
            <CardDescription className="text-slate-400">Hệ thống thi trực tuyến phiên bản 2026</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-10">
            <form onSubmit={handleStart} className="space-y-8">
              <div className="space-y-3">
                <label className="text-[12px] font-black flex items-center gap-2 text-slate-400 uppercase tracking-widest">
                  <Award className="w-4 h-4 text-primary" /> Họ và tên Đội viên
                </label>
                <Input 
                  placeholder="Ví dụ: Nguyễn Văn A" 
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="h-16 border-2 bg-slate-50/50 rounded-2xl focus-visible:ring-primary border-transparent focus:border-primary transition-all text-lg font-bold"
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-[12px] font-black flex items-center gap-2 text-slate-400 uppercase tracking-widest">
                  <Users className="w-4 h-4 text-primary" /> Lớp / Chi đội
                </label>
                <Input 
                  placeholder="Ví dụ: 9A1" 
                  value={formData.className}
                  onChange={e => setFormData(prev => ({ ...prev, className: e.target.value }))}
                  className="h-16 border-2 bg-slate-50/50 rounded-2xl focus-visible:ring-primary border-transparent focus:border-primary transition-all text-lg font-bold"
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full h-16 text-xl font-black youth-gradient hover:opacity-90 rounded-2xl transition-all shadow-xl shadow-blue-100 text-white border-none"
                disabled={loading}
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Vào thi ngay"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="flex justify-center items-center gap-2 text-slate-400 text-[12px] font-medium">
          <ShieldCheck className="w-4 h-4 text-green-500" /> Dữ liệu được bảo mật trên máy chủ đám mây
        </div>
      </div>
    </div>
  );
}
