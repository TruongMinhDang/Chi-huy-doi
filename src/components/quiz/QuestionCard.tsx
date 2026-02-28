"use client";

import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { CheckCircle2, FileText, Star } from 'lucide-react';
import { MorseAudioPlayer } from './MorseAudioPlayer';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface QuestionCardProps {
  question: string;
  options?: string[];
  selectedOption: any;
  onSelect: (val: any) => void;
  index: number;
  points: number;
  mediaUrl?: string;
  mediaType?: 'image' | 'audio' | 'morse' | 'none';
  morseCode?: string;
  type: 'multiple-choice' | 'skill' | 'text' | 'matching';
  placeholder?: string;
  id: string;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  options,
  selectedOption,
  onSelect,
  index,
  points,
  mediaUrl,
  mediaType,
  morseCode,
  type,
  placeholder,
}) => {
  // Tìm hint từ placeholder system
  const placeholderInfo = PlaceHolderImages.find(img => img.imageUrl === mediaUrl);
  const imageHint = placeholderInfo?.imageHint || "exam illustration";

  return (
    <Card className="w-full border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white min-h-[500px] flex flex-col transition-all duration-700 animate-in fade-in zoom-in-95">
      <CardContent className="p-8 md:p-12 flex-1">
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-full border-2 border-slate-200">
              <FileText className="w-5 h-5 text-blue-600" />
              <span className="text-[#111111] font-black text-sm uppercase tracking-wider">CÂU {index + 1}</span>
            </div>
            <div className="flex items-center gap-3 bg-emerald-100 px-4 py-2 rounded-full border-2 border-emerald-200">
              <Star className="w-5 h-5 text-emerald-600 fill-emerald-600" />
              <span className="text-emerald-900 font-black text-sm">{points} ĐIỂM</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl md:text-3xl font-black leading-tight text-[#111111]">
              {question}
            </h3>
          </div>

          <div className="space-y-8">
            {mediaType === 'morse' && morseCode && (
              <MorseAudioPlayer code={morseCode} />
            )}

            {mediaUrl && mediaType === 'image' && (
              <div className="bg-white rounded-[2rem] p-6 border-2 border-slate-100 flex justify-center overflow-hidden shadow-inner">
                <Image 
                  src={mediaUrl} 
                  alt="Minh họa câu hỏi" 
                  width={850}
                  height={450}
                  data-ai-hint={imageHint}
                  className="max-h-[450px] w-auto rounded-2xl shadow-lg object-contain" 
                />
              </div>
            )}
            
            {mediaUrl && mediaType === 'audio' && (
              <div className="bg-slate-50 rounded-[2rem] p-10 border-2 border-blue-100 flex justify-center">
                <audio controls className="w-full max-w-lg shadow-md"><source src={mediaUrl} /></audio>
              </div>
            )}
          </div>

          {type === 'multiple-choice' && options ? (
            <div className="grid gap-4 md:gap-5 mt-6">
              {options.map((option, idx) => {
                const isSelected = selectedOption === option;
                const label = String.fromCharCode(65 + idx);
                return (
                  <button
                    key={idx}
                    onClick={() => onSelect(option)}
                    className={cn(
                      "group relative w-full text-left p-5 md:p-6 rounded-[1.8rem] border-2 transition-all duration-300 flex items-center gap-6",
                      isSelected 
                        ? "border-blue-600 bg-blue-50 shadow-lg scale-[1.01]" 
                        : "border-slate-300 bg-white hover:border-blue-400 hover:shadow-xl"
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center font-black text-xl transition-all shrink-0 shadow-sm",
                      isSelected 
                        ? "youth-gradient text-white" 
                        : "bg-slate-100 text-[#111111] group-hover:bg-blue-100 group-hover:text-blue-700"
                    )}>
                      {label}
                    </div>
                    <span className={cn(
                      "font-bold text-lg md:text-xl transition-colors flex-1 leading-snug",
                      isSelected ? "text-blue-950" : "text-[#111111]"
                    )}>{option}</span>
                    {isSelected && (
                      <CheckCircle2 className="w-8 h-8 text-blue-600 animate-in zoom-in duration-500" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-0.5 flex-1 bg-slate-200" />
                <p className="text-xs font-black tracking-[0.3em] text-slate-500 uppercase">Trình bày đáp án</p>
                <div className="h-0.5 flex-1 bg-slate-200" />
              </div>
              <Textarea 
                placeholder={placeholder || "Nhập đáp án tại đây..."}
                value={selectedOption || ""}
                onChange={(e) => onSelect(e.target.value)}
                className="min-h-[180px] rounded-[2rem] border-2 bg-slate-50 p-8 text-xl font-bold focus-visible:ring-blue-100 border-slate-300 focus:border-blue-600 transition-all resize-none shadow-inner leading-relaxed text-[#111111] placeholder:text-slate-400"
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
