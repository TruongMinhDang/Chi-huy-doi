
"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { CheckCircle2, FileText, Star } from 'lucide-react';
import { MorseAudioPlayer } from './MorseAudioPlayer';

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
  return (
    <Card className="w-full border-none shadow-lg rounded-[2rem] overflow-hidden bg-white min-h-[450px] flex flex-col transition-all duration-700 animate-in fade-in zoom-in-95">
      <CardContent className="p-6 md:p-10 flex-1">
        <div className="space-y-6 md:space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
              <FileText className="w-4 h-4 text-blue-600" />
              <span className="text-slate-800 font-bold text-[13px]">Câu {index + 1}</span>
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

          {/* Media Section */}
          <div className="space-y-6">
            {mediaType === 'morse' && morseCode && (
              <MorseAudioPlayer code={morseCode} />
            )}

            {mediaUrl && mediaType && mediaType !== 'none' && mediaType !== 'morse' && (
              <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-200 flex justify-center overflow-hidden">
                {mediaType === 'image' && (
                  <img 
                    src={mediaUrl} 
                    alt="Minh họa" 
                    className="max-h-[300px] w-auto rounded-xl shadow-md object-contain bg-white" 
                  />
                )}
                {mediaType === 'audio' && (
                  <audio controls className="w-full max-w-md"><source src={mediaUrl} /></audio>
                )}
              </div>
            )}
          </div>

          {type === 'multiple-choice' && options ? (
            <div className="grid gap-3 md:gap-4 mt-4">
              {options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const label = String.fromCharCode(65 + idx);
                return (
                  <button
                    key={idx}
                    onClick={() => onSelect(idx)}
                    className={cn(
                      "group relative w-full text-left p-4 md:p-5 rounded-2xl border-2 transition-all duration-300 flex items-center gap-4",
                      isSelected 
                        ? "border-blue-500 bg-blue-50 shadow-md" 
                        : "border-slate-200 bg-white hover:border-blue-300 hover:shadow-md"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center font-bold text-lg transition-all shrink-0",
                      isSelected 
                        ? "youth-gradient text-white shadow-md" 
                        : "bg-slate-200 text-slate-700 group-hover:bg-slate-300"
                    )}>
                      {label}
                    </div>
                    <span className={cn(
                      "font-bold text-[17px] transition-colors flex-1 leading-snug",
                      isSelected ? "text-blue-800" : "text-slate-800"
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
              <div className="flex items-center gap-4 text-slate-400">
                <div className="h-[1px] flex-1 bg-slate-200" />
                <p className="text-[11px] font-bold tracking-[0.2em] text-slate-600">TRẢ LỜI TỰ LUẬN</p>
                <div className="h-[1px] flex-1 bg-slate-200" />
              </div>
              <Textarea 
                placeholder={placeholder || "Trình bày câu trả lời của bạn tại đây..."}
                value={selectedOption || ""}
                onChange={(e) => onSelect(e.target.value)}
                className="min-h-[200px] rounded-2xl border bg-slate-50 p-6 md:p-8 text-[17px] font-bold focus-visible:ring-blue-100 border-slate-300 focus:border-blue-500 transition-all resize-none shadow-inner leading-relaxed text-slate-900 placeholder:text-slate-400"
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
