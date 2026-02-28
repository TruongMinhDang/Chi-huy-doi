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
    <Card className="w-full border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white min-h-[450px] flex flex-col transition-all duration-700 animate-in fade-in zoom-in-95">
      <CardContent className="p-6 md:p-12 flex-1">
        <div className="space-y-8 md:space-y-10">
          {/* Nhãn thông tin riêng biệt */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 bg-emerald-50 px-4 py-2 rounded-2xl border border-emerald-100/50 shadow-sm">
              <FileText className="w-4 h-4 text-emerald-600 animate-icon-cycle" />
              <span className="text-emerald-700 font-bold text-xs md:text-sm">Câu số {index + 1}</span>
            </div>
            <div className="flex items-center gap-2.5 bg-blue-50 px-4 py-2 rounded-2xl border border-blue-100/50 shadow-sm">
              <Star className="w-4 h-4 text-blue-600 fill-blue-600 animate-icon-cycle" />
              <span className="text-blue-700 font-bold text-xs md:text-sm">{points} điểm</span>
            </div>
          </div>

          {/* Nội dung câu hỏi sạch sẽ */}
          <div className="space-y-4">
            <h3 className="text-xl md:text-2xl font-semibold leading-relaxed text-slate-800 tracking-tight">
              {question}
            </h3>
          </div>

          {/* Media Section */}
          {mediaUrl && mediaType && mediaType !== 'none' && (
            <div className="bg-slate-50/50 rounded-[2rem] p-6 border-2 border-dashed border-slate-200/60 flex justify-center overflow-hidden">
              {mediaType === 'image' && (
                <img 
                  src={mediaUrl} 
                  alt="Minh họa" 
                  className="max-h-[350px] w-auto rounded-2xl shadow-xl object-contain bg-white" 
                />
              )}
              {mediaType === 'audio' && (
                <audio controls className="w-full max-w-md"><source src={mediaUrl} /></audio>
              )}
            </div>
          )}

          {/* Khối đáp án trắc nghiệm riêng biệt với hiệu ứng hover */}
          {type === 'multiple-choice' && options ? (
            <div className="grid gap-4 md:gap-5 mt-4">
              {options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const label = String.fromCharCode(65 + idx);
                return (
                  <button
                    key={idx}
                    onClick={() => onSelect(idx)}
                    className={cn(
                      "group relative w-full text-left p-5 md:p-6 rounded-[1.8rem] border-2 transition-all duration-300 flex items-center gap-5 md:gap-6",
                      isSelected 
                        ? "border-emerald-400 bg-emerald-50/40 shadow-xl scale-[1.01]" 
                        : "border-slate-100 bg-white hover:border-blue-200 hover:bg-blue-50/20 hover:shadow-lg hover:-translate-y-1"
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center font-bold text-lg md:text-xl transition-all shrink-0",
                      isSelected 
                        ? "youth-gradient text-white shadow-lg" 
                        : "bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-500"
                    )}>
                      {label}
                    </div>
                    <span className={cn(
                      "font-medium text-base md:text-lg transition-colors flex-1 leading-tight",
                      isSelected ? "text-emerald-800 font-bold" : "text-slate-600"
                    )}>{option}</span>
                    {isSelected && (
                      <CheckCircle2 className="w-6 h-6 md:w-7 md:h-7 text-emerald-500 animate-in zoom-in duration-500" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-4 space-y-6">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="h-[1px] flex-1 bg-slate-100" />
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase">Câu trả lời tự luận</p>
                <div className="h-[1px] flex-1 bg-slate-100" />
              </div>
              <Textarea 
                placeholder={placeholder || "Trình bày câu trả lời của bạn tại đây..."}
                value={selectedOption || ""}
                onChange={(e) => onSelect(e.target.value)}
                className="min-h-[250px] rounded-[2rem] border-2 bg-slate-50/20 p-8 md:p-10 text-lg md:text-xl font-medium focus-visible:ring-emerald-100 border-slate-100 focus:border-emerald-300 transition-all resize-none shadow-inner leading-relaxed text-slate-700"
              />
              <p className="text-[11px] text-slate-400 italic text-center font-medium">Hệ thống tự động lưu bài khi bạn chuyển sang câu khác.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};