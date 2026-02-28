
"use client";

import React from 'react';
import { LIBRARY_DATA } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { MessageSquare, Flag, Compass, Star, BookOpen as BookIcon, Calendar, User } from 'lucide-react';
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
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700 max-w-5xl mx-auto pb-24 font-lexend">
      {/* Header Blog */}
      <div className="space-y-4 text-center md:text-left">
        <div className="inline-flex items-center gap-2 bg-emerald-50 px-5 py-1.5 rounded-full text-[11px] font-bold text-emerald-600 tracking-widest border border-emerald-100/50">
          Chuyên mục huấn luyện kỹ năng
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-none">Thư viện đội viên</h1>
        <p className="text-slate-500 font-medium italic text-lg max-w-2xl">
          Nơi tổng hợp các bài viết chuyên sâu về kỹ năng nghiệp vụ Đội dành cho các bạn Chỉ huy tương lai.
        </p>
      </div>

      {/* Danh sách bài viết */}
      <div className="grid grid-cols-1 gap-10">
        {LIBRARY_DATA.map((item) => {
          const Icon = ICON_MAP[item.icon] || BookIcon;
          return (
            <Card key={item.id} className="group overflow-hidden border-none shadow-2xl rounded-[3rem] bg-white transition-all duration-500 hover:shadow-blue-100/40 flex flex-col">
              <div className="flex flex-col md:flex-row">
                {/* Ảnh đại diện bài viết giả lập bằng Gradient */}
                <div className="md:w-1/3 youth-gradient min-h-[200px] flex items-center justify-center p-8">
                  <div className="w-24 h-24 rounded-[2rem] bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-2xl transform group-hover:rotate-12 transition-transform duration-700">
                    <Icon className="w-12 h-12 animate-icon-cycle" />
                  </div>
                </div>

                <div className="flex-1">
                  <CardHeader className="p-8 md:p-10 space-y-4">
                    <div className="flex items-center gap-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                      <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> 20/05/2025</span>
                      <span className="w-1 h-1 bg-slate-200 rounded-full" />
                      <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> BGH Liên Đội</span>
                    </div>
                    <CardTitle className="text-3xl font-bold text-slate-800 tracking-tight group-hover:text-primary transition-colors">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-slate-500 font-medium text-lg leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="p-0 border-t border-slate-50">
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="content" className="border-none">
                        <AccordionTrigger className="px-8 md:px-10 py-8 hover:no-underline font-bold text-primary hover:bg-blue-50/50 transition-all rounded-b-[3rem] data-[state=open]:rounded-b-none text-xl">
                          <span>Đọc tiếp bài viết</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-8 md:px-10 pb-12 pt-6">
                          <div className="bg-slate-50/50 p-10 rounded-[2.5rem] border border-slate-100 text-slate-700 leading-relaxed whitespace-pre-wrap font-medium text-xl shadow-inner prose prose-slate max-w-none">
                            {item.content}
                          </div>
                          <div className="mt-8 flex items-center justify-between px-2">
                            <span className="text-sm font-bold text-slate-400 italic">Cảm ơn bạn đã đọc bài viết này!</span>
                            <div className="flex gap-2">
                              <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-500 cursor-pointer hover:scale-110 transition-transform">★</div>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      
      {/* Footer Blog */}
      <div className="bg-slate-900 text-white p-12 rounded-[3.5rem] text-center space-y-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 youth-gradient opacity-10 blur-[100px]" />
        <h3 className="text-3xl font-black tracking-tight">Cùng nhau rèn luyện kỹ năng Đội!</h3>
        <p className="text-slate-400 font-medium text-lg max-w-xl mx-auto">
          Mỗi bài học là một bước tiến gần hơn tới danh hiệu Chỉ Huy Đội Giỏi. Hãy chăm chỉ ôn tập bạn nhé!
        </p>
      </div>
    </div>
  );
}
