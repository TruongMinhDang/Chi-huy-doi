
"use client";

import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Volume2, Loader2, Play } from 'lucide-react';

interface MorseAudioPlayerProps {
  code: string;
}

export const MorseAudioPlayer: React.FC<MorseAudioPlayerProps> = ({ code }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playMorse = async () => {
    if (isPlaying) return;
    setIsPlaying(true);

    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    const ctx = audioCtxRef.current;
    const dotTime = 0.12; // 120ms
    const dashTime = 0.36; // 360ms
    const gapTime = 0.12; // 120ms
    const letterGapTime = 0.36; // 360ms
    const wordGapTime = 0.84; // 840ms

    let currentTime = ctx.currentTime + 0.5;

    const playTone = (duration: number) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(700, ctx.currentTime);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      gainNode.gain.setValueAtTime(0, currentTime);
      gainNode.gain.linearRampToValueAtTime(0.5, currentTime + 0.01);
      gainNode.gain.setValueAtTime(0.5, currentTime + duration - 0.01);
      gainNode.gain.linearRampToValueAtTime(0, currentTime + duration);

      oscillator.start(currentTime);
      oscillator.stop(currentTime + duration);
      
      currentTime += duration;
    };

    const sequence = code.trim().split('');
    
    for (let i = 0; i < sequence.length; i++) {
      const char = sequence[i];
      const nextChar = sequence[i + 1];

      if (char === '.') {
        playTone(dotTime);
        if (nextChar && nextChar !== ' ') {
          currentTime += gapTime;
        }
      } else if (char === '-') {
        playTone(dashTime);
        if (nextChar && nextChar !== ' ') {
          currentTime += gapTime;
        }
      } else if (char === ' ') {
        // Kiểm tra xem là nghỉ giữa chữ cái hay nghỉ giữa từ
        if (nextChar === ' ') {
          // Gặp khoảng trắng kép (nghỉ giữa từ)
          currentTime += wordGapTime;
          // Bỏ qua các khoảng trắng tiếp theo
          while(sequence[i+1] === ' ') i++;
        } else {
          // Nghỉ giữa các chữ cái
          currentTime += letterGapTime;
        }
      }
    }

    const totalDuration = (currentTime - ctx.currentTime) * 1000;
    setTimeout(() => {
      setIsPlaying(false);
    }, totalDuration);
  };

  return (
    <div className="flex justify-center p-8 bg-white/50 backdrop-blur-sm rounded-[2rem] border-2 border-dashed border-blue-200 shadow-inner group">
      <Button
        onClick={playMorse}
        disabled={isPlaying}
        className="h-16 md:h-20 px-8 md:px-12 rounded-2xl text-lg font-black youth-gradient border-none text-white shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-4"
      >
        {isPlaying ? (
          <>
            <Loader2 className="w-6 h-6 animate-spin" />
            ĐANG PHÁT...
          </>
        ) : (
          <>
            <Volume2 className="w-7 h-7 group-hover:animate-bounce" />
            🔊 NGHE TÍN HIỆU CÒI
          </>
        )}
      </Button>
    </div>
  );
};
