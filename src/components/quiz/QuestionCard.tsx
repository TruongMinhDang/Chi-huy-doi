
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { CheckCircle2, FileText, Star, Link as LinkIcon } from 'lucide-react';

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
  id
}) => {
  // Matching specific logic (simple implementation)
  const [matchingPairs, setMatchingPairs] = useState<Record<string, string>>(selectedOption || {});

  const handleMatching = (left: string, right: string) => {
    const newPairs = { ...matchingPairs, [left]: right };
    setMatchingPairs(newPairs);
    onSelect(newPairs);
  };

  useEffect(() => {
    setMatchingPairs(selectedOption || {});
  }, [selectedOption, id]);

  return (
    <Card className="w-full border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white min-h-[500px] flex flex-col transition-all duration-500">
      <CardContent className="p-8 md:p-14 flex-1">
        <div className="space-y-10">
          {/* Header Info */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 bg-emerald-50 px-5 py-2.5 rounded-2xl border border-emerald-100 shadow-sm">
              <FileText className="w-5 h-5 text-emerald-600" />
              <span className="text-emerald-700 font-bold text-sm">Câu số {index + 1}</span>
            </div>
            <div className="flex items-center gap-3 bg-blue-50 px-5 py-2.5 rounded-2xl border border-blue-100 shadow-sm">
              <Star className="w-5 h-5 text-blue-600 fill-blue-600" />
              <span className="text-blue-700 font-bold text-sm">{points} điểm</span>
            </div>
          </div>

          {/* Question Text */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-medium leading-relaxed text-slate-800 tracking-tight">
              {question}
            </h3>
          </div>

          {/* Media */}
          {mediaUrl && mediaType && mediaType !== 'none' && (
            <div className="bg-slate-50/50 rounded-[2.5rem] p-8 border-2 border-dashed border-slate-200 flex justify-center overflow-hidden">
              {mediaType === 'image' && (
                <img 
                  src={mediaUrl} 
                  alt="Minh họa" 
                  className="max-h-[400px] rounded-3xl shadow-2xl object-contain bg-white" 
                />
              )}
              {mediaType === 'audio' && (
                <audio controls className="w-full max-w-md"><source src={mediaUrl} /></audio>
              )}
            </div>
          )}

          {/* Answer Options */}
          {type === 'multiple-choice' && options ? (
            <div className="grid gap-5 mt-6">
              {options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const label = String.fromCharCode(65 + idx);
                return (
                  <button
                    key={idx}
                    onClick={() => onSelect(idx)}
                    className={cn(
                      "group relative w-full text-left p-6 rounded-3xl border-2 transition-all duration-300 flex items-center gap-6",
                      isSelected 
                        ? "border-emerald-500 bg-emerald-50/50 shadow-inner scale-[1.02]" 
                        : "border-slate-100 bg-white hover:border-blue-300 hover:bg-slate-50"
                    )}
                  >
                    <div className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-xl transition-all",
                      isSelected ? "youth-gradient text-white shadow-lg" : "bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600"
                    )}>
                      {label}
                    </div>
                    <span className={cn(
                      "font-medium text-lg md:text-xl transition-colors flex-1",
                      isSelected ? "text-emerald-700 font-semibold" : "text-slate-700"
                    )}>{option}</span>
                    {isSelected && (
                      <CheckCircle2 className="w-8 h-8 text-emerald-600 animate-in zoom-in duration-300" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : type === 'matching' ? (
             <div className="mt-6 space-y-6">
               <div className="grid grid-cols-2 gap-10">
                 <div className="space-y-4">
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Hình ảnh (A, B, C, D)</p>
                   {['A', 'B', 'C', 'D'].map(l => (
                     <div key={l} className="p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-center font-bold text-slate-600">
                       Vị trí {l}
                     </div>
                   ))}
                 </div>
                 <div className="space-y-4">
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Tên chòm sao (1, 2, 3, 4)</p>
                   {['1', '2', '3', '4'].map(r => (
                     <div key={r} className="p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-center font-bold text-slate-600">
                       Lựa chọn {r}
                     </div>
                   ))}
                 </div>
               </div>
               <div className="p-6 bg-blue-50/50 rounded-3xl border border-blue-100">
                 <p className="text-sm font-medium text-blue-700 mb-4 flex items-center gap-2">
                   <LinkIcon className="w-4 h-4" /> Ghép cặp theo định dạng: A-2; B-1; C-4; D-3
                 </p>
                 <Textarea 
                    placeholder="Nhập chuỗi ghép cặp tại đây..."
                    value={selectedOption || ""}
                    onChange={(e) => onSelect(e.target.value)}
                    className="min-h-[120px] rounded-2xl border-2 bg-white p-6 text-lg font-medium focus-visible:ring-blue-200 border-slate-200 transition-all resize-none"
                  />
               </div>
             </div>
          ) : (
            <div className="mt-6 space-y-6">
              <div className="flex items-center gap-4 text-slate-400">
                <div className="h-[1px] flex-1 bg-slate-100" />
                <p className="text-xs font-bold italic tracking-widest uppercase">Câu trả lời tự luận</p>
                <div className="h-[1px] flex-1 bg-slate-100" />
              </div>
              <Textarea 
                placeholder={placeholder || "Trình bày câu trả lời của bạn tại đây..."}
                value={selectedOption || ""}
                onChange={(e) => onSelect(e.target.value)}
                className="min-h-[250px] rounded-[2rem] border-2 bg-slate-50/30 p-10 text-xl font-medium focus-visible:ring-emerald-200 border-slate-100 focus:border-emerald-400 transition-all resize-none shadow-inner leading-relaxed"
              />
              <p className="text-xs text-slate-400 italic text-center font-medium">Hệ thống tự động ghi nhận bài làm của bạn khi bạn chuyển câu.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
