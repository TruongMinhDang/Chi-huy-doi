
"use client";

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { LIBRARY_DATA } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Calendar, User, MessageSquare, Flag, Compass, Star, BookOpen as BookIcon, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, any> = {
  MessageSquare,
  Flag,
  Compass,
  Star
};

export default function ArticleDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  
  const article = LIBRARY_DATA.find(item => item.id === id);

  if (!article) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Không tìm thấy bài viết</h2>
        <Button onClick={() => router.push('/library')}>Quay lại thư viện</Button>
      </div>
    );
  }

  const Icon = ICON_MAP[article.icon] || BookIcon;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl mx-auto pb-24 font-lexend">
      {/* Nút quay lại */}
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-slate-500 hover:text-primary font-bold transition-colors mb-8 group"
      >
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Quay lại thư viện
      </button>

      <article className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
        {/* Header bài viết */}
        <header className="relative">
          <div className="h-64 md:h-80 youth-gradient flex items-center justify-center p-12">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2.5rem] bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-2xl animate-bounce-soft">
              <Icon className="w-12 h-12 md:w-16 md:h-16 animate-icon-cycle" />
            </div>
          </div>
          
          <div className="p-8 md:p-12 space-y-6">
            <div className="flex flex-wrap items-center gap-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              <span className="flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-full"><Calendar className="w-3.5 h-3.5 text-primary" /> 20/05/2025</span>
              <span className="flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-full"><User className="w-3.5 h-3.5 text-primary" /> Ban Giám Hiệu</span>
              <div className="flex-1 md:text-right">
                 <button className="text-slate-300 hover:text-primary transition-colors"><Share2 className="w-4 h-4" /></button>
              </div>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
              {article.title}
            </h1>
            
            <p className="text-xl text-slate-500 font-medium italic border-l-4 border-primary/30 pl-6 py-2">
              {article.description}
            </p>
          </div>
        </header>

        {/* Nội dung chính */}
        <main className="px-8 md:px-12 pb-16">
          <div className="prose prose-slate max-w-none">
            <div className="bg-slate-50/50 p-8 md:p-12 rounded-[2.5rem] border border-slate-100 text-slate-700 leading-relaxed whitespace-pre-wrap font-medium text-lg md:text-xl shadow-inner">
              {article.content}
            </div>
          </div>
          
          {/* Footer bài viết */}
          <footer className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-sm font-bold text-slate-400 italic">
              Chúc các bạn học tập tốt và đạt kết quả cao!
            </div>
            <div className="flex gap-4">
              <Button 
                variant="outline" 
                className="rounded-2xl border-2 font-bold hover:bg-slate-50"
                onClick={() => router.push('/exam')}
              >
                Vào ôn luyện ngay
              </Button>
            </div>
          </footer>
        </main>
      </article>

      {/* Gợi ý thêm */}
      <section className="mt-16 space-y-8">
        <h3 className="text-2xl font-black text-slate-800 tracking-tight">Kỹ năng khác bạn nên xem</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LIBRARY_DATA.filter(item => item.id !== id).slice(0, 2).map(item => (
            <button 
              key={item.id}
              onClick={() => router.push(`/library/${item.id}`)}
              className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-lg hover:shadow-xl transition-all text-left group"
            >
              <h4 className="font-bold text-slate-800 group-hover:text-primary transition-colors line-clamp-1">{item.title}</h4>
              <p className="text-sm text-slate-500 mt-2 line-clamp-1 font-medium">{item.description}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
