"use client";

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Award, BookOpen, PenTool, TrendingUp, Trophy, Clock, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const { profile } = useAuth();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto pb-32 font-sans">
      <header className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-full text-[11px] font-bold text-slate-500 tracking-wider">
            Cổng thông tin Đội viên
          </div>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            Chào <span className="text-emerald-600">{profile?.fullName || 'Đội viên'}</span>,
          </h1>
          <p className="text-slate-500 font-medium italic text-lg">"Vì Tổ quốc xã hội chủ nghĩa, vì lý tưởng của Bác Hồ vĩ đại: Sẵn sàng!"</p>
          <div className="flex gap-1 mt-2 font-bold text-lg">
            <span className="text-emerald-600">CHỈ HUY ĐỘI GIỎI</span>
            <span className="text-blue-600">TRẦN QUANG KHẢI</span>
            <span className="text-red-600">2026</span>
          </div>
        </div>
        <div className="bg-slate-50 p-6 rounded-3xl flex items-center gap-5 border border-slate-100 min-w-[220px]">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm border border-slate-100">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Chi đội</p>
            <p className="font-bold text-slate-800 text-xl tracking-tighter">{profile?.classGroup}</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="border-none shadow-xl youth-gradient text-white overflow-hidden relative min-h-[200px] flex flex-col justify-center p-8 rounded-[2.5rem]">
          <div className="absolute -right-6 -bottom-6 opacity-20 transform rotate-12">
            <TrendingUp className="w-40 h-40" />
          </div>
          <div className="relative z-10 space-y-1">
            <p className="text-[12px] font-bold bg-white/20 w-fit px-3 py-1 rounded-full tracking-widest mb-4 uppercase">Thành tích tốt nhất</p>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-black">{profile?.highestScore || 0}</span>
              <span className="text-lg font-bold opacity-70">/ 60 điểm</span>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link href="/exam" className="group">
            <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden bg-white rounded-[2.5rem] p-8">
              <div className="flex flex-col h-full">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <PenTool className="w-7 h-7" />
                </div>
                <h3 className="text-xl mb-2 font-bold text-slate-800">Vào thi ngay</h3>
                <p className="text-slate-500 text-[15px] mb-6 flex-1 font-medium">Thực hiện bài thi trắc nghiệm và kỹ năng trong 90 phút.</p>
                <div className="flex items-center justify-between text-[12px] font-bold text-blue-600 pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" /> 90 phút | 39 câu
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/library" className="group">
            <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden bg-white rounded-[2.5rem] p-8">
              <div className="flex flex-col h-full">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <BookOpen className="w-7 h-7" />
                </div>
                <h3 className="text-xl mb-2 font-bold text-slate-800">Thư viện ôn</h3>
                <p className="text-slate-500 text-[15px] mb-6 flex-1 font-medium">Xem lại kiến thức về Morse, Semaphore, Kỹ năng nút dây...</p>
                <div className="flex items-center justify-between text-[12px] font-bold text-emerald-600 pt-4 border-t border-slate-50">
                  <span>Tài liệu huấn luyện</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </div>

      <section className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-dashed border-slate-200">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
            <Award className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-800">Thông báo từ Liên Đội</h2>
        </div>
        <div className="space-y-4">
          <div className="p-6 bg-slate-50 rounded-[1.5rem] border-l-4 border-emerald-500 font-medium text-slate-700 leading-relaxed shadow-sm">
            Hội thi Chỉ Huy Đội Giỏi năm học 2025-2026 chính thức bắt đầu vòng sơ khảo trực tuyến. Chúc các bạn Đội viên bình tĩnh, tự tin và hoàn thành tốt bài thi!
          </div>
        </div>
      </section>
    </div>
  );
}
