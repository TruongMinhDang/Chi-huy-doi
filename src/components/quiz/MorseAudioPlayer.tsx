
"use client";

import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Volume2, Loader2 } from 'lucide-react';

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
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    // Nhịp chuẩn theo yêu cầu
    const unitTime = 0.12; // 120ms
    const dotTime = unitTime; 
    const dashTime = unitTime * 3; 
    const gapTime = unitTime; 
    const letterGapTime = unitTime * 3; 
    const wordGapTime = unitTime * 7; 

    let currentTime = ctx.currentTime + 0.1;

    const playTone = (duration: number) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(700, currentTime);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Tạo phong cách tiếng còi thực tế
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
        if (nextChar && nextChar !== ' ' && nextChar !== '/') {
          currentTime += gapTime;
        }
      } else if (char === '-') {
        playTone(dashTime);
        if (nextChar && nextChar !== ' ' && nextChar !== '/') {
          currentTime += gapTime;
        }
      } else if (char === ' ' || char === '/') {
        // Kiểm tra xem là nghỉ giữa chữ cái hay nghỉ giữa từ (/, hoặc nhiều dấu cách)
        if (char === '/' || nextChar === ' ' || nextChar === '/') {
          currentTime += wordGapTime;
          // Bỏ qua các dấu cách/gạch thừa phía sau
          while(sequence[i+1] === ' ' || sequence[i+1] === '/') i++;
        } else {
          currentTime += letterGapTime;
        }
      }
    }

    const totalDuration = (currentTime - ctx.currentTime) * 1000;
    setTimeout(() => {
      setIsPlaying(false);
    }, totalDuration + 200);
  };

  return (
    <div className="flex justify-center p-10 bg-white rounded-[2.5rem] border-2 border-dashed border-blue-300 shadow-inner group">
      <Button
        onClick={playMorse}
        disabled={isPlaying}
        className="h-20 md:h-24 px-10 md:px-16 rounded-[2rem] text-xl font-black youth-gradient border-none text-white shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-5"
      >
        {isPlaying ? (
          <>
            <Loader2 className="w-8 h-8 animate-spin" />
            ĐANG PHÁT...
          </>
        ) : (
          <>
            <Volume2 className="w-8 h-8 group-hover:animate-bounce" />
            🔊 NGHE TÍN HIỆU CÒI
          </>
        )}
      </Button>
    </div>
  );
};
