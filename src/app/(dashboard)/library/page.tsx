
"use client";

import React from 'react';
import { LIBRARY_DATA } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { MessageSquare, Flag, Compass, Star, BookOpen as BookIcon, ChevronDown } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, any> = {
  MessageSquare,
  Flag,
  Compass,
  Star
};

export default function LibraryPage() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700 max-w-5xl mx-auto pb-20 font-lexend">
      <div className="space-y-4 text-center md:text-left">
        <div className="inline-flex items-center gap-2 bg-emerald-50 px-5 py-1.5 rounded-full text-[11px] font-bold text-emerald-600 tracking-widest border border-emerald-100/50">
          Tài liệu huấn luyện số
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">Thư viện ôn tập</h1>
        <p className="text-slate-500 font-medium italic text-lg max-w-2xl">
          Tổng hợp kiến thức trọng tâm dành cho các bạn đội viên tham gia hội thi Chỉ huy Đội giỏi.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {LIBRARY_DATA.map((item) => {
          const Icon = ICON_MAP[item.icon] || BookIcon;
          return (
            <Card key={item.id} className="group overflow-hidden border-none shadow-2xl rounded-[3rem] bg-white transition-all duration-500 hover:shadow-blue-100/50 hover:-translate-y-2 flex flex-col">
              <CardHeader className="p-8 md:p-10 space-y-6 flex-1">
                <div className="w-16 h-16 rounded-[1.8rem] youth-gradient text-white shadow-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Icon className="w-8 h-8 animate-icon-cycle" />
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-2xl font-bold text-slate-800 tracking-tight group-hover:text-primary transition-colors">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-slate-500 font-medium text-base leading-relaxed">
                    {item.description}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="p-0 border-t border-slate-50">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="content" className="border-none">
                    <AccordionTrigger className="px-8 md:px-10 py-6 hover:no-underline font-bold text-primary hover:bg-blue-50/50 transition-all rounded-b-[3rem] data-[state=open]:rounded-b-none">
                      <span className="flex items-center gap-2">Xem chi tiết bài học</span>
                    </AccordionTrigger>
                    <AccordionContent className="px-8 md:px-10 pb-10 pt-4">
                      <div className="bg-slate-50/50 p-8 rounded-[2rem] border border-slate-100 text-slate-700 leading-relaxed whitespace-pre-wrap font-medium text-lg shadow-inner">
                        {item.content}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      <div className="bg-blue-50 p-10 rounded-[3rem] border border-blue-100/50 text-center space-y-4">
        <h3 className="text-xl font-bold text-blue-900">Bạn đã sẵn sàng cho hội thi?</h3>
        <p className="text-blue-700/70 font-medium">Hãy ôn tập kỹ các chuyên đề trên trước khi bắt đầu bài thi chính thức.</p>
      </div>
    </div>
  );
}
