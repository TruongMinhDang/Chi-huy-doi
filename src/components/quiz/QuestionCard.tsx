
"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { CheckCircle2, FileText } from 'lucide-react';

interface QuestionCardProps {
  question: string;
  options?: string[];
  selectedOption: any;
  onSelect: (val: any) => void;
  index: number;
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
  mediaUrl,
  mediaType,
  type,
  placeholder
}) => {
  return (
    <Card className="w-full border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white min-h-[500px] flex flex-col">
      <CardContent className="p-8 md:p-12 flex-1">
        <div className="space-y-8">
          <div className="space-y-3">
            <span className="text-primary font-black uppercase tracking-widest text-xs flex items-center gap-2">
              <FileText className="w-4 h-4" /> Câu {index + 1}
            </span>
            <h3 className="text-xl md:text-2xl font-black leading-tight text-slate-800">
              {question}
            </h3>
          </div>

          {mediaUrl && mediaType && mediaType !== 'none' && (
            <div className="bg-slate-50 rounded-3xl p-6 border-2 border-dashed border-slate-200 flex justify-center overflow-hidden">
              {mediaType === 'image' && (
                <img 
                  src={mediaUrl} 
                  alt="Minh họa" 
                  className="max-h-[300px] rounded-2xl shadow-lg object-contain bg-white" 
                />
              )}
              {mediaType === 'audio' && (
                <audio controls className="w-full max-w-sm"><source src={mediaUrl} /></audio>
              )}
            </div>
          )}

          {type === 'multiple-choice' && options ? (
            <div className="grid gap-4 mt-8">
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
                        ? "border-primary bg-primary/5 shadow-inner scale-[1.02]" 
                        : "border-slate-100 bg-white hover:border-primary/40 hover:bg-slate-50"
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg transition-all",
                      isSelected ? "bg-primary text-white" : "bg-slate-100 text-slate-500 group-hover:bg-primary/10 group-hover:text-primary"
                    )}>
                      {label}
                    </div>
                    <span className={cn(
                      "font-bold text-lg md:text-xl",
                      isSelected ? "text-primary" : "text-slate-700"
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
            <div className="mt-8 space-y-4">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Phần trả lời tự luận</p>
              <Textarea 
                placeholder={placeholder || "Nhập câu trả lời của bạn tại đây..."}
                value={selectedOption || ""}
                onChange={(e) => onSelect(e.target.value)}
                className="min-h-[150px] rounded-3xl border-2 bg-slate-50/50 p-6 text-lg font-bold focus-visible:ring-primary border-transparent focus:border-primary transition-all"
              />
              <p className="text-[11px] text-slate-400 italic">* Hệ thống sẽ tự động ghi nhận khi bạn chuyển câu.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
