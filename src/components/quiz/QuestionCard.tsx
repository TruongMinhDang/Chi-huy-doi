"use client";

import React from 'react';
import Image from 'next/image';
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
    <Card className="w-full border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white min-h-[500px] flex flex-col">
      <CardContent className="p-8 md:p-12 flex-1">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-full border-2 border-[#111111]">
              <FileText className="w-5 h-5" />
              <span className="text-[#111111] font-black text-sm uppercase">CÂU {index + 1}</span>
            </div>
            <div className="flex items-center gap-3 bg-emerald-100 px-4 py-2 rounded-full border-2 border-[#111111]">
              <Star className="w-5 h-5 fill-[#111111]" />
              <span className="text-[#111111] font-black text-sm">{points} ĐIỂM</span>
            </div>
          </div>

          <h3 className="text-2xl md:text-3xl font-black leading-tight text-[#111111]">
            {question}
          </h3>

          <div className="space-y-8">
            {mediaType === 'morse' && morseCode && (
              <MorseAudioPlayer code={morseCode} />
            )}

            {mediaUrl && mediaType === 'image' && (
              <div className="bg-white rounded-[2rem] p-4 border-2 border-[#111111] flex justify-center">
                <Image 
                  src={mediaUrl} 
                  alt="Exam illustration" 
                  width={1200}
                  height={600}
                  className="max-h-[500px] w-auto rounded-xl object-contain" 
                />
              </div>
            )}
          </div>

          {type === 'multiple-choice' && options ? (
            <div className="grid gap-4 mt-6">
              {options.map((option, idx) => {
                const isSelected = selectedOption === option;
                const label = String.fromCharCode(65 + idx);
                return (
                  <button
                    key={idx}
                    onClick={() => onSelect(option)}
                    className={cn(
                      "group w-full text-left p-6 rounded-[1.8rem] border-2 transition-all flex items-center gap-6",
                      isSelected 
                        ? "border-[#111111] bg-blue-50 shadow-lg" 
                        : "border-slate-300 bg-white hover:border-[#111111]"
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl border-2 border-[#111111]",
                      isSelected ? "youth-gradient text-white" : "bg-slate-100 text-[#111111]"
                    )}>
                      {label}
                    </div>
                    <span className="font-bold text-lg md:text-xl text-[#111111] flex-1">{option}</span>
                    {isSelected && <CheckCircle2 className="w-8 h-8 text-blue-600" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-8">
              <Textarea 
                placeholder={placeholder || "Nhập đáp án tại đây..."}
                value={selectedOption || ""}
                onChange={(e) => onSelect(e.target.value)}
                className="min-h-[200px] rounded-[2rem] border-2 border-[#111111] bg-slate-50 p-8 text-xl font-bold focus-visible:ring-0 text-[#111111]"
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
