"use client";

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, BookOpen, PenTool, TrendingUp, Trophy, Clock } from 'lucide-react';

export default function HomePage() {
  const { profile } = useAuth();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-900 leading-tight">
            Sẵn sàng chưa, <span className="text-primary">{profile?.fullName || 'Đội viên'}</span>?
          </h1>
          <p className="text-muted-foreground font-medium italic">"Vì Tổ quốc xã hội chủ nghĩa, vì lý tưởng của Bác Hồ vĩ đại: Sẵn sàng!"</p>
        </div>
        <div className="bg-primary/5 border border-primary/10 p-4 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-primary uppercase">Chi đội</p>
            <p className="font-bold text-slate-800 text-lg">{profile?.classGroup}</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-xl bg-primary text-white overflow-hidden relative">
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <TrendingUp className="w-32 h-32" />
          </div>
          <CardContent className="pt-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black bg-white/20 px-3 py-1 rounded-full uppercase tracking-widest">Thành tích tốt nhất</span>
            </div>
            <p className="text-6xl font-black mt-2">{profile?.highestScore || 0}<span className="text-xl opacity-60">/60</span></p>
          </CardContent>
        </Card>

        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link href="/exam" className="group">
            <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden bg-white">
              <div className="h-2 youth-gradient" />
              <CardContent className="pt-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <PenTool className="w-8 h-8" />
                </div>
                <h3 className="font-black text-xl mb-1 uppercase tracking-tighter">Vào thi ngay</h3>
                <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                  <Clock className="w-3 h-3" /> 90 Phút | 39 Câu hỏi
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/library" className="group">
            <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden bg-white">
              <div className="h-2 bg-secondary" />
              <CardContent className="pt-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 text-secondary-foreground flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-8 h-8" />
                </div>
                <h3 className="font-black text-xl mb-1 uppercase tracking-tighter">Thư viện ôn</h3>
                <p className="text-xs font-bold text-muted-foreground">Morse, Semaphore, Kỹ năng...</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>

      <section className="bg-white p-8 rounded-3xl border border-dashed border-primary/30">
        <div className="flex items-center gap-3 mb-6">
          <Award className="text-primary w-6 h-6" />
          <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-800">Thông báo từ Liên Đội</h2>
        </div>
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-2xl border-l-4 border-primary font-medium text-slate-700">
            Hội thi Chỉ Huy Đội Giỏi 2026 chính thức bắt đầu vòng sơ khảo trực tuyến. Chúc các bạn hoàn thành tốt!
          </div>
        </div>
      </section>
    </div>
  );
}