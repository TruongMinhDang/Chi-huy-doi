
"use client";

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Award, BookOpen, PenTool, TrendingUp, Trophy, Clock, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const { profile } = useAuth();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto pb-12 font-lexend">
      <header className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full text-[11px] font-bold text-slate-500 tracking-wider">
            Cổng thông tin Đội viên
          </div>
          <h1 className="text-4xl font-bold text-slate-900 leading-tight tracking-tight">
            Xin chào, <span className="text-emerald-600">{profile?.fullName || 'Đội viên'}</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-lg">"Vì Tổ quốc xã hội chủ nghĩa, vì lý tưởng của Bác Hồ vĩ đại: Sẵn sàng!"</p>
        </div>
        <div className="bg-slate-50 p-6 rounded-3xl flex items-center gap-5 border border-slate-100 min-w-[240px]">
          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm border border-slate-100">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Chi đội</p>
            <p className="font-bold text-slate-800 text-2xl tracking-tighter">{profile?.classGroup}</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="border-none shadow-2xl youth-gradient text-white overflow-hidden relative min-h-[220px] flex flex-col justify-center p-8 rounded-[2.5rem]">
          <div className="absolute -right-8 -bottom-8 opacity-20 transform rotate-12">
            <TrendingUp className="w-48 h-48" />
          </div>
          <div className="relative z-10 space-y-1">
            <p className="text-xs font-bold bg-white/20 w-fit px-3 py-1 rounded-full tracking-widest uppercase mb-4">Thành tích tốt nhất</p>
            <div className="flex items-baseline gap-2">
              <span className="text-7xl font-bold">{profile?.highestScore || 0}</span>
              <span className="text-xl font-bold opacity-70">/ 60 điểm</span>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link href="/exam" className="group">
            <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden bg-white rounded-[2.5rem] p-8">
              <div className="flex flex-col h-full">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <PenTool className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-2xl mb-2 text-slate-800">Vào thi ngay</h3>
                <p className="text-slate-500 text-sm mb-6 flex-1">Thực hiện bài thi trắc nghiệm và kỹ năng trong 90 phút.</p>
                <div className="flex items-center justify-between text-xs font-bold text-blue-600 pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" /> 90 phút | 39 câu hỏi
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/library" className="group">
            <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden bg-white rounded-[2.5rem] p-8">
              <div className="flex flex-col h-full">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-2xl mb-2 text-slate-800">Thư viện ôn</h3>
                <p className="text-slate-500 text-sm mb-6 flex-1">Xem lại kiến thức về Morse, Semaphore, Kỹ năng nút dây...</p>
                <div className="flex items-center justify-between text-xs font-bold text-emerald-600 pt-4 border-t border-slate-50">
                  <span>Tài liệu mới cập nhật</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </div>

      <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-dashed border-slate-200">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
            <Award className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-800">Thông báo từ Liên Đội</h2>
        </div>
        <div className="space-y-4">
          <div className="p-6 bg-slate-50 rounded-[2rem] border-l-4 border-emerald-500 font-medium text-slate-700 leading-relaxed shadow-sm">
            Hội thi Chỉ Huy Đội Giỏi năm học 2025-2026 chính thức bắt đầu vòng sơ khảo trực tuyến. Chúc các bạn Đội viên bình tĩnh, tự tin và hoàn thành tốt bài thi!
          </div>
        </div>
      </section>
    </div>
  );
}
