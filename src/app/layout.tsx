import type {Metadata} from 'next';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Chỉ Huy Đội Giỏi 2026',
  description: 'Nền tảng thi trực tuyến chuyên nghiệp - Liên Đội Trần Quang Khải',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="font-sans text-[18px] leading-[1.6] text-[#222222] antialiased bg-[#f0f4f8] selection:bg-primary selection:text-white flex flex-col min-h-screen" suppressHydrationWarning>
        <AuthProvider>
          <div className="flex-grow flex flex-col min-h-screen">
            <main className="flex-grow">
              {children}
            </main>
            <footer className="w-full py-8 bg-white border-t border-border mt-auto">
              <p className="text-center text-[13px] font-bold text-[#111111] px-4 uppercase tracking-wider">
                Sản phẩm số của Liên Đội Trần Quang Khải — Bản quyền © 2026 Trương Minh Đăng
              </p>
            </footer>
          </div>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
