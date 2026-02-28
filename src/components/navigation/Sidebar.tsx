
"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, PenTool, User, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';

const NAV_ITEMS = [
  { label: 'Trang chủ', href: '/home', icon: Home },
  { label: 'Thư viện', href: '/library', icon: BookOpen },
  { label: 'Vào thi', href: '/exam', icon: PenTool },
  { label: 'Hồ sơ', href: '/profile', icon: User },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-100 h-screen sticky top-0 font-lexend">
      <div className="p-8">
        <h1 className="text-xl font-bold text-emerald-600 tracking-tight leading-tight">Chỉ Huy Đội Giỏi</h1>
        <p className="text-[10px] font-bold mt-1 tracking-widest">
          <span className="text-blue-500">Trần Quang Khải</span> <span className="text-red-500">2026</span>
        </p>
      </div>
      <nav className="flex-grow px-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <Link 
            key={item.href} 
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-5 py-4 rounded-2xl font-bold transition-all duration-300",
              pathname === item.href 
                ? "youth-gradient text-white shadow-lg shadow-blue-100" 
                : "text-slate-500 hover:bg-slate-50 hover:text-primary"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="p-6 border-t border-slate-50">
        <button 
          onClick={() => signOut(auth)}
          className="flex items-center gap-3 px-5 py-4 w-full text-red-500 hover:bg-red-50 rounded-2xl transition-colors font-bold"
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
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center h-20 px-4 z-50 font-lexend">
      {NAV_ITEMS.map((item) => (
        <Link 
          key={item.href} 
          href={item.href}
          className={cn(
            "flex flex-col items-center justify-center gap-1 w-full h-full relative transition-all duration-300",
            pathname === item.href ? "text-primary" : "text-slate-400"
          )}
        >
          <item.icon className={cn("w-6 h-6", pathname === item.href && "scale-110")} />
          <span className="text-[10px] font-bold">{item.label}</span>
          {pathname === item.href && (
            <div className="absolute top-0 w-8 h-1.5 youth-gradient rounded-b-full shadow-sm" />
          )}
        </Link>
      ))}
    </nav>
  );
};
