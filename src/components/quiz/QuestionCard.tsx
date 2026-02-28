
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
  type: 'multiple-choice' | 'skill' | 'text';
  placeholder?: string;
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
  placeholder
}) => {
  return (
    <Card className="w-full border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white min-h-[500px] flex flex-col transition-all duration-500 hover:shadow-primary/5">
      <CardContent className="p-8 md:p-12 flex-1">
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-2xl border border-primary/10">
              <FileText className="w-4 h-4 text-primary" />
              <span className="text-primary font-bold text-sm tracking-tight">Câu số {index + 1}</span>
            </div>
            <div className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-2xl border border-orange-100">
              <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span className="text-orange-700 font-bold text-sm tracking-tight">{points} điểm</span>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-semibold leading-snug text-slate-800 tracking-tight">
              {question}
            </h3>
          </div>

          {mediaUrl && mediaType && mediaType !== 'none' && (
            <div className="bg-slate-50 rounded-[2rem] p-6 border-2 border-dashed border-slate-200 flex justify-center overflow-hidden">
              {mediaType === 'image' && (
                <img 
                  src={mediaUrl} 
                  alt="Minh họa" 
                  className="max-h-[350px] rounded-2xl shadow-xl object-contain bg-white" 
                />
              )}
              {mediaType === 'audio' && (
                <audio controls className="w-full max-w-sm"><source src={mediaUrl} /></audio>
              )}
            </div>
          )}

          {type === 'multiple-choice' && options ? (
            <div className="grid gap-4 mt-10">
              {options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const label = String.fromCharCode(65 + idx);
                return (
                  <button
                    key={idx}
                    onClick={() => onSelect(idx)}
                    className={cn(
                      "group relative w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 flex items-center gap-5",
                      isSelected 
                        ? "border-primary bg-primary/5 shadow-inner scale-[1.01]" 
                        : "border-slate-100 bg-white hover:border-primary/30 hover:bg-slate-50/50"
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg transition-all",
                      isSelected ? "bg-primary text-white shadow-lg" : "bg-slate-100 text-slate-500 group-hover:bg-primary/10 group-hover:text-primary"
                    )}>
                      {label}
                    </div>
                    <span className={cn(
                      "font-medium text-lg md:text-xl transition-colors",
                      isSelected ? "text-primary font-bold" : "text-slate-700"
                    )}>{option}</span>
                    {isSelected && (
                      <div className="ml-auto">
                        <CheckCircle2 className="w-7 h-7 text-primary animate-in zoom-in duration-300" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-2 text-slate-400">
                <div className="h-[1px] flex-1 bg-slate-100" />
                <p className="text-xs font-medium italic tracking-wide">Phần trả lời tự luận</p>
                <div className="h-[1px] flex-1 bg-slate-100" />
              </div>
              <Textarea 
                placeholder={placeholder || "Nhập câu trả lời của bạn tại đây..."}
                value={selectedOption || ""}
                onChange={(e) => onSelect(e.target.value)}
                className="min-h-[180px] rounded-[1.5rem] border-2 bg-slate-50/30 p-8 text-lg font-medium focus-visible:ring-primary/20 border-slate-100 focus:border-primary transition-all resize-none shadow-inner"
              />
              <p className="text-[11px] text-slate-400 italic text-center">* Hệ thống tự động ghi nhận khi bạn chuyển câu hoặc nộp bài.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
