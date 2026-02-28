
"use client";

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { ExamResult } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Award, Calendar, History, Loader2, User as UserIcon } from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

export default function ProfilePage() {
  const { profile, user } = useAuth();
  const [results, setResults] = useState<ExamResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      if (!user || !db) return;
      try {
        // Đồng bộ hóa với bộ sưu tập 'exam_attempts' thay vì 'KetQuaThi'
        const q = query(
          collection(db, 'exam_attempts'),
          where('uid', '==', user.uid),
          orderBy('submittedAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const fetchedResults: ExamResult[] = [];
        querySnapshot.forEach((doc) => {
          fetchedResults.push({ id: doc.id, ...doc.data() } as ExamResult);
        });
        setResults(fetchedResults);
      } catch (error) {
        console.error("Fetch results error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [user]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-black text-primary uppercase">Hồ sơ Đội viên</h1>
        <p className="text-muted-foreground font-medium">Lịch sử rèn luyện được lưu trữ bảo mật trên Cloud.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-2 shadow-sm rounded-2xl">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <UserIcon className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold">Cá nhân</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Họ và tên</p>
              <p className="text-lg font-bold text-slate-800">{profile?.fullName}</p>
            </div>
            <div>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Lớp / Chi đội</p>
              <p className="text-lg font-bold text-slate-800">{profile?.classGroup}</p>
            </div>
            <div>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Ngày tham gia</p>
              <p className="text-sm font-bold text-slate-600">
                {profile?.createdAt ? format(profile.createdAt.toDate(), 'dd MMMM yyyy', { locale: vi }) : '...'}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 bg-primary/5 border-primary/20 shadow-sm rounded-2xl">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold">Thành tích</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col justify-center h-[140px]">
            <p className="text-[10px] font-black text-primary uppercase text-center tracking-widest mb-1">Điểm cao nhất</p>
            <p className="text-7xl font-black text-primary text-center leading-none">
              {profile?.highestScore || 0}
            </p>
            <p className="text-[10px] font-black text-muted-foreground text-center uppercase mt-2">Thang điểm 60</p>
          </CardContent>
        </Card>

        <Card className="border-2 shadow-sm rounded-2xl">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary-foreground">
              <History className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold">Tổng quan</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-slate-100">
              <span className="text-sm font-bold text-muted-foreground uppercase tracking-tight">Số lần thi</span>
              <span className="text-xl font-black text-slate-800">{results.length}</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-sm font-bold text-muted-foreground uppercase tracking-tight">Trung bình</span>
              <span className="text-xl font-black text-slate-800">
                {results.length > 0 
                  ? (results.reduce((acc, curr) => acc + curr.score, 0) / results.length).toFixed(1) 
                  : 0}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-8 bg-primary rounded-full" />
          <h2 className="text-xl font-black uppercase tracking-tighter text-slate-800">Lịch sử rèn luyện</h2>
        </div>
        
        <Card className="border-2 overflow-hidden rounded-2xl shadow-sm">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="font-black text-xs uppercase text-slate-500">Ngày thi</TableHead>
                <TableHead className="font-black text-xs uppercase text-slate-500">Điểm số</TableHead>
                <TableHead className="font-black text-xs uppercase text-slate-500 text-right">Trạng thái</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
                  </TableCell>
                </TableRow>
              ) : results.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-12 text-muted-foreground font-bold italic">
                    Bạn chưa thực hiện bài thi nào. Hãy bắt đầu ngay!
                  </TableCell>
                </TableRow>
              ) : (
                results.map((res) => (
                  <TableRow key={res.id} className="hover:bg-slate-50/50">
                    <TableCell className="font-bold text-slate-700">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        {res.submittedAt ? format(res.submittedAt.toDate(), 'HH:mm - dd/MM/yyyy') : '...'}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-xl font-black text-primary">{res.score}</span>
                      <span className="text-xs font-bold text-muted-foreground">/60</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-wider">
                        Đã ghi nhận
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </section>
    </div>
  );
}
