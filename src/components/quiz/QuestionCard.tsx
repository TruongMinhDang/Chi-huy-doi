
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
  // Tìm hint từ placeholder system nếu có
  const placeholderInfo = PlaceHolderImages.find(img => img.imageUrl === mediaUrl);
  const imageHint = placeholderInfo?.imageHint || "exam illustration";

  return (
    <Card className="w-full border-none shadow-lg rounded-[2rem] overflow-hidden bg-white min-h-[450px] flex flex-col transition-all duration-700 animate-in fade-in zoom-in-95">
      <CardContent className="p-6 md:p-10 flex-1">
        <div className="space-y-6 md:space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 bg-[#f0f4f8] px-3 py-1.5 rounded-full border border-blue-100 shadow-sm">
              <FileText className="w-4 h-4 text-blue-600" />
              <span className="text-[#111111] font-bold text-[13px]">Câu {index + 1}</span>
            </div>
            <div className="flex items-center gap-2 bg-emerald-100 px-3 py-1.5 rounded-full border border-emerald-200 shadow-sm">
              <Star className="w-4 h-4 text-emerald-600 fill-emerald-600" />
              <span className="text-emerald-800 font-bold text-[13px]">{points} điểm</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl md:text-2xl font-bold leading-tight text-[#111111]">
              {question}
            </h3>
          </div>

          <div className="space-y-6">
            {mediaType === 'morse' && morseCode && (
              <MorseAudioPlayer code={morseCode} />
            )}

            {mediaUrl && mediaType === 'image' && (
              <div className="bg-white rounded-2xl p-4 border border-slate-100 flex justify-center overflow-hidden shadow-inner">
                <Image 
                  src={mediaUrl} 
                  alt="Minh họa câu hỏi" 
                  width={800}
                  height={400}
                  data-ai-hint={imageHint}
                  className="max-h-[400px] w-auto rounded-xl shadow-md object-contain" 
                />
              </div>
            )}
            
            {mediaUrl && mediaType === 'audio' && (
              <div className="bg-[#f8fafc] rounded-2xl p-8 border border-blue-50 flex justify-center">
                <audio controls className="w-full max-w-md"><source src={mediaUrl} /></audio>
              </div>
            )}
          </div>

          {type === 'multiple-choice' && options ? (
            <div className="grid gap-3 md:gap-4 mt-4">
              {options.map((option, idx) => {
                const isSelected = selectedOption === option;
                const label = String.fromCharCode(65 + idx);
                return (
                  <button
                    key={idx}
                    onClick={() => onSelect(option)}
                    className={cn(
                      "group relative w-full text-left p-4 md:p-5 rounded-2xl border-2 transition-all duration-300 flex items-center gap-4",
                      isSelected 
                        ? "border-blue-500 bg-blue-50 shadow-md" 
                        : "border-[#cbd5e1] bg-white hover:border-blue-300 hover:shadow-md"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center font-bold text-lg transition-all shrink-0",
                      isSelected 
                        ? "youth-gradient text-white shadow-md" 
                        : "bg-[#f1f5f9] text-[#111111] group-hover:bg-[#e2e8f0]"
                    )}>
                      {label}
                    </div>
                    <span className={cn(
                      "font-bold text-[17px] transition-colors flex-1 leading-snug",
                      isSelected ? "text-blue-900" : "text-[#111111]"
                    )}>{option}</span>
                    {isSelected && (
                      <CheckCircle2 className="w-6 h-6 text-blue-600 animate-in zoom-in duration-500" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-4 space-y-6">
              <div className="flex items-center gap-4 text-[#111111]">
                <div className="h-[1px] flex-1 bg-[#e2e8f0]" />
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#111111] uppercase">Trình bày đáp án</p>
                <div className="h-[1px] flex-1 bg-[#e2e8f0]" />
              </div>
              <Textarea 
                placeholder={placeholder || "Nhập đáp án tại đây..."}
                value={selectedOption || ""}
                onChange={(e) => onSelect(e.target.value)}
                className="min-h-[150px] rounded-2xl border bg-[#f8fafc] p-6 md:p-8 text-[18px] font-bold focus-visible:ring-blue-100 border-[#cbd5e1] focus:border-blue-500 transition-all resize-none shadow-inner leading-relaxed text-[#111111] placeholder:text-[#64748b]"
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
