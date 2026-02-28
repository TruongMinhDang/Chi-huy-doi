"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { CheckCircle2, FileText, Star } from 'lucide-react';

interface QuestionCardProps {
  question: string;
  options?: string[];
  selectedOption: any;
  onSelect: (val: any) => void;
  index: number;
  points: number;
  mediaUrl?: string;
  mediaType?: 'image' | 'audio' | 'none';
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
  type,
  placeholder,
}) => {
  return (
    <Card className="w-full border-none shadow-lg rounded-[2rem] overflow-hidden bg-white min-h-[450px] flex flex-col transition-all duration-700 animate-in fade-in zoom-in-95">
      <CardContent className="p-6 md:p-10 flex-1">
        <div className="space-y-6 md:space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100 shadow-sm">
              <FileText className="w-4 h-4 text-blue-500 animate-icon-cycle" />
              <span className="text-slate-600 font-bold text-[13px]">Câu {index + 1}</span>
            </div>
            <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100 shadow-sm">
              <Star className="w-4 h-4 text-emerald-500 fill-emerald-500" />
              <span className="text-emerald-700 font-bold text-[13px]">{points} điểm</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl md:text-2xl font-bold leading-tight text-[#111111]">
              {question}
            </h3>
          </div>

          {mediaUrl && mediaType && mediaType !== 'none' && (
            <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 flex justify-center overflow-hidden">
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
                        ? "border-blue-400 bg-blue-50/40 shadow-md" 
                        : "border-slate-50 bg-white hover:border-slate-200 hover:shadow-md"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center font-bold text-lg transition-all shrink-0",
                      isSelected 
                        ? "youth-gradient text-white shadow-md" 
                        : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                    )}>
                      {label}
                    </div>
                    <span className={cn(
                      "font-medium text-[17px] transition-colors flex-1 leading-snug",
                      isSelected ? "text-blue-700 font-bold" : "text-slate-600"
                    )}>{option}</span>
                    {isSelected && (
                      <CheckCircle2 className="w-6 h-6 text-blue-500 animate-in zoom-in duration-500" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-4 space-y-6">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="h-[1px] flex-1 bg-slate-100" />
                <p className="text-[11px] font-bold tracking-[0.2em]">Trả lời tự luận</p>
                <div className="h-[1px] flex-1 bg-slate-100" />
              </div>
              <Textarea 
                placeholder={placeholder || "Trình bày câu trả lời của bạn tại đây..."}
                value={selectedOption || ""}
                onChange={(e) => onSelect(e.target.value)}
                className="min-h-[200px] rounded-2xl border bg-slate-50/20 p-6 md:p-8 text-[17px] font-medium focus-visible:ring-blue-100 border-slate-100 focus:border-blue-300 transition-all resize-none shadow-inner leading-relaxed text-slate-700"
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
