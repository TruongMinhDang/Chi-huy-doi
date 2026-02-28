"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, PenTool, User, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';

const NAV_ITEMS = [
  { label: 'Trang Chủ', href: '/home', icon: Home },
  { label: 'Tài Liệu', href: '/library', icon: BookOpen },
  { label: 'Làm Bài Thi', href: '/exam', icon: PenTool },
  { label: 'Hồ Sơ', href: '/profile', icon: User },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-border h-screen sticky top-0">
      <div className="p-6 border-b border-border">
        <h1 className="text-xl font-bold text-primary tracking-tight">CHỈ HUY ĐỘI GIỎI</h1>
        <p className="text-[10px] font-bold text-muted-foreground uppercase">Trần Quang Khải 2026</p>
      </div>
      <nav className="flex-grow p-4 space-y-2">
        {NAV_ITEMS.map((item) => (
          <Link 
            key={item.href} 
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all",
              pathname === item.href 
                ? "bg-primary text-white shadow-md shadow-primary/20" 
                : "text-muted-foreground hover:bg-muted"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-border">
        <button 
          onClick={() => signOut(auth)}
          className="flex items-center gap-3 px-4 py-3 w-full text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium"
        >
          <LogOut className="w-5 h-5" />
          Đăng xuất
        </button>
      </div>
    </aside>
  );
};

export const BottomNav = () => {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border flex justify-around items-center h-16 px-2 z-50">
      {NAV_ITEMS.map((item) => (
        <Link 
          key={item.href} 
          href={item.href}
          className={cn(
            "flex flex-col items-center justify-center gap-1 w-full h-full transition-all",
            pathname === item.href ? "text-primary" : "text-muted-foreground"
          )}
        >
          <item.icon className={cn("w-5 h-5", pathname === item.href && "scale-110")} />
          <span className="text-[10px] font-bold">{item.label}</span>
          {pathname === item.href && <div className="absolute bottom-0 w-8 h-1 bg-primary rounded-t-full" />}
        </Link>
      ))}
    </nav>
  );
};