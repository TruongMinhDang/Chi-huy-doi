import type {Metadata} from 'next';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'CHỈ HUY ĐỘI GIỎI 2026',
  description: 'Nền tảng thi trực tuyến chuyên nghiệp - Liên Đội Trần Quang Khải',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary selection:text-white flex flex-col min-h-screen" suppressHydrationWarning>
        <AuthProvider>
          <div className="flex-grow flex flex-col min-h-screen">
            <main className="flex-grow">
              {children}
            </main>
            <footer className="w-full py-4 bg-white/50 backdrop-blur-sm border-t border-border mt-auto">
              <p className="text-center text-[10px] font-bold text-muted-foreground px-4 uppercase tracking-tighter">
                Sản phẩm số Liên Đội Trần Quang Khải — Bản quyền 2025 Trương Minh Đăng
              </p>
            </footer>
          </div>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
