"use client";

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Trophy, Star, RefreshCw, PartyPopper } from 'lucide-react';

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
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/95 backdrop-blur-md overflow-hidden">
      {/* Decorative Confetti Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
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
        <div className="relative inline-block mb-8">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse" />
          <div className="relative w-32 h-32 mx-auto rounded-full celebration-gradient flex items-center justify-center shadow-2xl border-4 border-white">
            <Trophy className="w-16 h-16 text-white" />
          </div>
          <div className="absolute -top-2 -right-2 bg-accent text-white p-3 rounded-full shadow-lg">
            <PartyPopper className="w-6 h-6" />
          </div>
        </div>

        <h1 className="text-4xl font-bold mb-2 font-headline text-foreground uppercase">XUẤT SẮC!</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Bạn đã hoàn thành bài thi <span className="font-bold text-primary">Chỉ Huy Đội Giỏi</span>
        </p>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
            <div className="text-3xl font-bold text-primary">{score}</div>
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Câu đúng</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
            <div className="text-3xl font-bold text-accent">{total > 0 ? Math.round((score/total) * 10) : 0}/10</div>
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Điểm số</div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Button 
            onClick={() => window.location.reload()} 
            size="lg" 
            className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg"
          >
            Về Trang Chủ
          </Button>
          <Button 
            variant="outline" 
            onClick={onRestart} 
            className="w-full h-12 rounded-2xl font-medium border-2"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Làm Lại Bài Thi
          </Button>
        </div>
      </div>
    </div>
  );
};