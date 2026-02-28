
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
    <Card className={cn(
      "w-full transition-all duration-300 border-2 overflow-hidden",
      selectedOption !== null ? "border-primary/30 bg-white" : "border-border bg-white shadow-sm"
    )}>
      <CardContent className="p-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shadow-md">
            {index + 1}
          </div>
          <h3 className="text-lg md:text-xl font-semibold leading-relaxed text-foreground/90">
            {question}
          </h3>
        </div>

        {/* Hiển thị Media (Hình ảnh hoặc Âm thanh) */}
        {mediaUrl && mediaType && mediaType !== 'none' && (
          <div className="mb-8 p-4 bg-muted/30 rounded-2xl border-2 border-dashed border-muted flex flex-col items-center justify-center gap-4">
            {mediaType === 'image' && (
              <div className="relative group">
                <img 
                  src={mediaUrl} 
                  alt="Câu hỏi" 
                  className="max-h-[300px] w-auto rounded-xl shadow-lg object-contain"
                />
                <div className="absolute top-2 right-2 bg-white/80 p-1.5 rounded-full shadow-sm">
                  <ImageIcon className="w-4 h-4 text-primary" />
                </div>
              </div>
            )}
            {mediaType === 'audio' && (
              <div className="w-full max-w-sm flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-border">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <Volume2 className="w-5 h-5" />
                </div>
                <audio controls className="w-full h-10">
                  <source src={mediaUrl} />
                  Trình duyệt không hỗ trợ âm thanh.
                </audio>
              </div>
            )}
          </div>
        )}

        <div className="grid gap-3">
          {options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            return (
              <button
                key={idx}
                onClick={() => onSelect(idx)}
                className={cn(
                  "group relative w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between",
                  isSelected 
                    ? "border-primary bg-primary/5 text-primary shadow-sm ring-1 ring-primary/20" 
                    : "border-muted bg-white hover:border-primary/40 hover:bg-muted/50"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className={cn(
                    "w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center font-medium text-sm transition-colors",
                    isSelected ? "bg-primary text-white" : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                  )}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="font-medium text-base md:text-lg">{option}</span>
                </div>
                {isSelected && (
                  <CheckCircle2 className="w-5 h-5 text-primary animate-in zoom-in duration-300" />
                )}
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
