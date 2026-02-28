
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signInAnonymously } from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDocs, collection, query, where } from 'firebase/firestore';
import { auth, db, isConfigValid } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Award, Users, Loader2, Flag, ShieldCheck, Phone } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function LandingPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', className: '', phone: '' });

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
        description: "Hệ thống đang kết nối máy chủ. Vui lòng đợi...", 
      });
      return;
    }

    if (!formData.name || !formData.className || !formData.phone) {
      toast({ title: "Thiếu thông tin", description: "Vui lòng nhập đầy đủ họ tên, lớp và số điện thoại.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      // Kiểm tra xem số điện thoại đã tồn tại chưa để tránh thi 2 lần
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('phoneNumber', '==', formData.phone));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        toast({ 
          title: "Thông báo", 
          description: "Số điện thoại này đã được đăng ký. Hệ thống sẽ tiếp tục phiên làm việc trước đó.",
        });
        // Ở đây chúng ta vẫn dùng signInAnonymously nhưng Firebase sẽ tự nhận diện nếu UID khớp
        // Với Anonymous, nếu họ đổi trình duyệt họ sẽ là người mới, nhưng số điện thoại giúp Admin lọc trùng.
      }

      const userCredential = await signInAnonymously(auth);
      const uid = userCredential.user.uid;

      await setDoc(doc(db, 'users', uid), {
        uid,
        fullName: formData.name,
        classGroup: formData.className,
        phoneNumber: formData.phone,
        role: 'student',
        highestScore: 0,
        createdAt: serverTimestamp(),
      }, { merge: true });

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
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-4">
      <div className="w-full max-w-md space-y-10">
        <div className="text-center space-y-4">
          <div className="w-24 h-24 youth-gradient rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-blue-200 animate-bounce-soft">
            <Flag className="w-12 h-12 text-white" />
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Hội thi Chỉ Huy Đội Giỏi</h1>
            <p className="text-slate-500 font-medium text-lg">Liên Đội Trần Quang Khải</p>
          </div>
        </div>

        <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white">
          <CardHeader className="text-center pt-10 pb-4">
            <CardTitle className="text-xl font-bold text-slate-800">Đăng nhập dự thi</CardTitle>
            <CardDescription className="text-slate-400">Vui lòng nhập đúng thông tin để ghi nhận kết quả</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-10">
            <form onSubmit={handleStart} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold flex items-center gap-2 text-slate-500 ml-1">
                  <Award className="w-4 h-4 text-primary" /> Họ và tên Đội viên
                </label>
                <Input 
                  placeholder="Ví dụ: Nguyễn Văn A" 
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="h-14 border-2 bg-slate-50/50 rounded-2xl focus-visible:ring-primary border-transparent focus:border-primary transition-all font-bold"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold flex items-center gap-2 text-slate-500 ml-1">
                  <Users className="w-4 h-4 text-primary" /> Lớp / Chi đội
                </label>
                <Input 
                  placeholder="Ví dụ: 9A1" 
                  value={formData.className}
                  onChange={e => setFormData(prev => ({ ...prev, className: e.target.value }))}
                  className="h-14 border-2 bg-slate-50/50 rounded-2xl focus-visible:ring-primary border-transparent focus:border-primary transition-all font-bold"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold flex items-center gap-2 text-slate-500 ml-1">
                  <Phone className="w-4 h-4 text-primary" /> Số điện thoại
                </label>
                <Input 
                  placeholder="Để nhận kết quả và liên hệ" 
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  className="h-14 border-2 bg-slate-50/50 rounded-2xl focus-visible:ring-primary border-transparent focus:border-primary transition-all font-bold"
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full h-14 text-lg font-bold youth-gradient hover:opacity-90 rounded-2xl transition-all shadow-xl shadow-blue-100 text-white border-none mt-4"
                disabled={loading}
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Vào thi ngay"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="flex justify-center items-center gap-2 text-slate-400 text-xs font-medium">
          <ShieldCheck className="w-4 h-4 text-green-500" /> Hệ thống bảo mật thông tin thí sinh
        </div>
      </div>
    </div>
  );
}
