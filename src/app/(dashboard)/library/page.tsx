"use client";

import React from 'react';
import { LIBRARY_DATA } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MessageSquare, Flag, Compass, Star, ChevronRight } from 'lucide-react';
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold">Thư viện Ôn tập</h1>
        <p className="text-muted-foreground">Tổng hợp kiến thức trọng tâm dành cho Chỉ Huy Đội.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LIBRARY_DATA.map((item) => {
          const Icon = ICON_MAP[item.icon] || BookOpen;
          return (
            <Card key={item.id} className="overflow-hidden border-2 hover:border-primary transition-colors">
              <CardHeader className="flex flex-row items-center gap-4 bg-muted/30">
                <div className="p-3 rounded-2xl bg-white shadow-sm text-primary">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <Accordion type="single" collapsible>
                  <AccordionItem value="content" className="border-none">
                    <AccordionTrigger className="hover:no-underline py-0 text-primary font-bold text-sm">
                      Chi tiết tài liệu
                    </AccordionTrigger>
                    <AccordionContent className="pt-4 text-muted-foreground leading-relaxed whitespace-pre-wrap">
                      {item.content}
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

function BookOpen(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
