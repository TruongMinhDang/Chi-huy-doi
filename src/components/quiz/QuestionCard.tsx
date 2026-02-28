
"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { CheckCircle2, Volume2, Image as ImageIcon } from 'lucide-react';

interface QuestionCardProps {
  question: string;
  options: string[];
  selectedOption: number | null;
  onSelect: (index: number) => void;
  index: number;
  mediaUrl?: string;
  mediaType?: 'image' | 'audio' | 'none';
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  options,
  selectedOption,
  onSelect,
  index,
  mediaUrl,
  mediaType
}) => {
  return (
    <Card className="w-full border-none shadow-xl rounded-3xl overflow-hidden bg-white min-h-[450px] flex flex-col">
      <CardContent className="p-8 md:p-12 flex-1">
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-primary font-black uppercase tracking-widest text-sm">Câu {index + 1}</span>
            <h3 className="text-xl md:text-2xl font-bold leading-snug text-slate-800">
              {question}
            </h3>
          </div>

          {mediaUrl && mediaType && mediaType !== 'none' && (
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex justify-center">
              {mediaType === 'image' && (
                <img src={mediaUrl} alt="Câu hỏi" className="max-h-[250px] rounded-lg shadow-sm object-contain" />
              )}
              {mediaType === 'audio' && (
                <audio controls className="w-full max-w-sm"><source src={mediaUrl} /></audio>
              )}
            </div>
          )}

          <div className="grid gap-4 mt-8">
            {options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const label = String.fromCharCode(65 + idx);
              return (
                <button
                  key={idx}
                  onClick={() => onSelect(idx)}
                  className={cn(
                    "group relative w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 flex items-center gap-4",
                    isSelected 
                      ? "border-primary bg-primary/5 shadow-inner" 
                      : "border-slate-100 bg-white hover:border-primary/30 hover:bg-slate-50"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center font-black text-sm transition-all",
                    isSelected ? "bg-primary text-white scale-110" : "bg-slate-100 text-slate-500 group-hover:bg-primary/10 group-hover:text-primary"
                  )}>
                    {label}
                  </div>
                  <span className={cn(
                    "font-bold text-lg",
                    isSelected ? "text-primary" : "text-slate-700"
                  )}>{option}</span>
                  {isSelected && (
                    <div className="ml-auto">
                      <CheckCircle2 className="w-6 h-6 text-primary animate-in zoom-in duration-300" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
