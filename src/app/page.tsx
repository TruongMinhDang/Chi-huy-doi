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
import { Award, Users, Loader2, AlertTriangle, RefreshCw } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function LandingPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', className: '' });
  const [configError, setConfigError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && user) {
      router.push('/home');
    }
    
    // Kiểm tra cấu hình Firebase khi mount
    if (!auth) {
      setConfigError("Hệ thống chưa được kết nối với Firebase. Vui lòng nhấn nút 'Connect to Firebase' ở phía trên màn hình.");
    }
  }, [user, authLoading, router]);

  const handleStart = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!auth) {
      toast({
        title: "Lỗi kết nối",
        description: "Vui lòng kết nối Firebase trước khi bắt đầu.",
        variant: "destructive"
      });
      return;
    }

    if (!formData.name || !formData.className) {
      toast({
        title: "Thông tin chưa đủ",
        description: "Vui lòng nhập họ tên và lớp của bạn.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    setConfigError(null);
    try {
      const userCredential = await signInAnonymously(auth);
      const uid = userCredential.user.uid;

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
      let errorMsg = "Không thể khởi tạo phiên thi. Hãy đảm bảo Anonymous Auth đã được bật.";
      
      if (error.code === 'auth/invalid-api-key' || error.code === 'auth/network-request-failed') {
        errorMsg = "Lỗi cấu hình: API Key không hợp lệ hoặc lỗi mạng. Vui lòng kiểm tra lại kết nối Firebase.";
      } else if (error.code === 'auth/admin-restricted-operation') {
        errorMsg = "Lỗi: Bạn cần bật 'Anonymous Sign-in' trong Firebase Console -> Authentication.";
      }
      
      setConfigError(errorMsg);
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
      
      <div className="w-full max-w-md space-y-4 relative z-10">
        {configError && (
          <Alert variant="destructive" className="border-2 bg-destructive/10 animate-in fade-in slide-in-from-top-2">
            <AlertTriangle className="h-5 w-5" />
            <AlertTitle className="font-bold">Lỗi hệ thống</AlertTitle>
            <AlertDescription className="space-y-3">
              <p>{configError}</p>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full bg-white/50" 
                onClick={() => window.location.reload()}
              >
                <RefreshCw className="w-4 h-4 mr-2" /> Thử tải lại trang
              </Button>
            </AlertDescription>
          </Alert>
        )}

        <Card className="border-2 shadow-xl overflow-hidden">
          <div className="h-2 celebration-gradient" />
          <CardHeader className="text-center pt-8">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary animate-bounce-soft">
              <Award className="w-10 h-10" />
            </div>
            <CardTitle className="text-3xl font-bold tracking-tight text-primary uppercase">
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
                  disabled={!auth}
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
                  disabled={!auth}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full h-14 text-lg font-bold celebration-gradient hover:opacity-90 rounded-xl transition-all shadow-lg"
                disabled={loading || !auth}
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "VÀO HỆ THỐNG"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
