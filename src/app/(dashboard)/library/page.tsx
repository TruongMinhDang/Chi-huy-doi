
"use client";

import React from 'react';
import { LIBRARY_DATA } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MessageSquare, Flag, Compass, Star, BookOpen as BookIcon } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ICON_MAP: Record<string, any> = {
  MessageSquare,
  Flag,
  Compass,
  Star
};

export default function LibraryPage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-5xl mx-auto pb-16">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 bg-emerald-50 px-3 py-1 rounded-full text-[11px] font-bold text-emerald-600 tracking-wider uppercase">
          Tài liệu huấn luyện
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Thư viện Ôn tập</h1>
        <p className="text-slate-500 font-medium italic text-lg">Tổng hợp kiến thức trọng tâm dành cho Chỉ Huy Đội Giỏi.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {LIBRARY_DATA.map((item) => {
          const Icon = ICON_MAP[item.icon] || BookIcon;
          return (
            <Card key={item.id} className="overflow-hidden border-none shadow-xl rounded-[2.5rem] bg-white transition-all hover:shadow-2xl hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center gap-6 p-8 md:p-10 bg-slate-50/50 border-b border-slate-100">
                <div className="p-4 rounded-[1.5rem] youth-gradient text-white shadow-lg">
                  <Icon className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-2xl font-black text-slate-800 tracking-tight">{item.title}</CardTitle>
                  <CardDescription className="text-slate-500 font-medium">{item.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="content" className="border-none">
                    <AccordionTrigger className="px-8 md:px-10 py-6 hover:no-underline hover:bg-slate-50 transition-colors text-primary font-bold text-sm">
                      Mở rộng kiến thức chi tiết
                    </AccordionTrigger>
                    <AccordionContent className="px-8 md:px-10 pb-10 pt-4">
                      <div className="bg-slate-50 p-8 md:p-10 rounded-[2rem] border border-slate-100 text-slate-700 leading-relaxed whitespace-pre-wrap font-medium text-lg shadow-inner">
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
    </div>
  );
}
