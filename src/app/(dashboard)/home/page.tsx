"use client";

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, BookOpen, PenTool, TrendingUp, Trophy } from 'lucide-react';

export default function HomePage() {
  const { profile } = useAuth();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Chào mừng, <span className="text-primary">{profile?.fullName || 'Đội viên'}</span>!
          </h1>
          <p className="text-muted-foreground mt-1">Chúc bạn có một ngày học tập và ôn luyện hiệu quả.</p>
        </div>
        <div className="bg-primary/10 px-4 py-2 rounded-2xl flex items-center gap-3">
          <Trophy className="text-primary w-6 h-6" />
          <div>
            <p className="text-[10px] font-bold text-primary uppercase">Lớp / Chi đội</p>
            <p className="font-bold text-foreground leading-none">{profile?.classGroup}</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-2 border-primary/20 shadow-lg bg-primary/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary rounded-xl text-white">
                <TrendingUp className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-primary px-2 py-1 bg-white rounded-full border border-primary/20 uppercase">Cao nhất</span>
            </div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Điểm số kỷ lục</h3>
            <p className="text-4xl font-black text-primary mt-1">{profile?.highestScore || 0}<span className="text-lg">/60</span></p>
          </CardContent>
        </Card>

        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          <Link href="/exam" className="group">
            <Card className="h-full border-2 hover:border-primary transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardContent className="pt-6 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <PenTool className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">Vào thi ngay</h3>
                <p className="text-xs text-muted-foreground">39 câu hỏi kiến thức & kỹ năng</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/library" className="group">
            <Card className="h-full border-2 hover:border-accent transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardContent className="pt-6 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-colors">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">Ôn tài liệu</h3>
                <p className="text-xs text-muted-foreground">Morse, Semaphore, Dấu đường...</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <Award className="text-primary w-5 h-5" />
          <h2 className="text-xl font-bold uppercase tracking-tight">Thông báo từ Liên Đội</h2>
        </div>
        <Card className="border-2 border-dashed border-muted-foreground/20 bg-muted/30">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground italic">"Hãy luôn sẵn sàng cho Hội thi Chỉ Huy Đội Giỏi cấp Thành phố!"</p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
