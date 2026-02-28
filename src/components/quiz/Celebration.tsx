
"use client";

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Trophy, PartyPopper, RefreshCw, Home } from 'lucide-react';

interface CelebrationProps {
  score: number;
  total: number;
  onRestart: () => void;
}

export const Celebration: React.FC<CelebrationProps> = ({ score, total, onRestart }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-white/95 backdrop-blur-md overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute animate-confetti text-primary"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              fontSize: `${Math.random() * 20 + 10}px`
            }}
          >
            ★
          </div>
        ))}
      </div>

      <div className={`max-w-md w-full text-center transition-all duration-1000 transform ${showContent ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-95'}`}>
        <div className="relative inline-block mb-10">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse" />
          <div className="relative w-36 h-36 mx-auto rounded-[2.5rem] celebration-gradient flex items-center justify-center shadow-2xl border-4 border-white">
            <Trophy className="w-16 h-16 text-white" />
          </div>
          <div className="absolute -top-4 -right-4 bg-green-500 text-white p-4 rounded-2xl shadow-lg border-4 border-white animate-bounce-soft">
            <PartyPopper className="w-6 h-6" />
          </div>
        </div>

        <h1 className="text-4xl font-black mb-3 text-slate-900 tracking-tight">Hoàn thành xuất sắc!</h1>
        <p className="text-lg text-slate-500 mb-10 font-medium">
          Bạn đã hoàn thành bài thi Chỉ Huy Đội Giỏi 2026.
        </p>

        <div className="grid grid-cols-2 gap-6 mb-10">
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className="text-4xl font-black text-primary mb-1">{score}</div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Điểm thi</div>
          </div>
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className="text-4xl font-black text-slate-800 mb-1">60</div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Tối đa</div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Button 
            onClick={() => window.location.href = '/home'} 
            size="lg" 
            className="w-full h-16 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 youth-gradient border-none"
          >
            <Home className="w-5 h-5 mr-2" /> Quay về trang chủ
          </Button>
          <Button 
            variant="outline" 
            onClick={onRestart} 
            className="w-full h-14 rounded-2xl font-bold border-2 border-slate-100 text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw className="w-4 h-4 mr-2" /> Làm lại bài thi
          </Button>
        </div>
      </div>
    </div>
  );
};
