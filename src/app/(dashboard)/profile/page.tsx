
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
        const q = query(
          collection(db, 'KetQuaThi'),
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
        <h1 className="text-3xl font-bold">Hồ sơ Đội viên</h1>
        <p className="text-muted-foreground">Lịch sử rèn luyện được lưu trữ bảo mật trên Cloud.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-2">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <UserIcon className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg">Cá nhân</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase">Họ và tên</p>
              <p className="text-lg font-bold">{profile?.fullName}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase">Lớp / Chi đội</p>
              <p className="text-lg font-bold">{profile?.classGroup}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase">Ngày tham gia</p>
              <p className="text-sm font-medium">
                {profile?.createdAt ? format(profile.createdAt.toDate(), 'dd MMMM yyyy', { locale: vi }) : '...'}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 bg-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg">Thành tích</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col justify-center h-[140px]">
            <p className="text-xs font-bold text-primary uppercase text-center">Điểm cao nhất</p>
            <p className="text-6xl font-black text-primary text-center leading-tight">
              {profile?.highestScore || 0}
            </p>
            <p className="text-xs font-bold text-muted-foreground text-center uppercase">Thang điểm 60</p>
          </CardContent>
        </Card>

        <Card className="border-2 md:col-span-1">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <History className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg">Tổng quan</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm font-medium text-muted-foreground">Số lần thi</span>
              <span className="text-lg font-bold">{results.length}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm font-medium text-muted-foreground">Trung bình</span>
              <span className="text-lg font-bold">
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
          <History className="text-primary w-5 h-5" />
          <h2 className="text-xl font-bold uppercase tracking-tight">Lịch sử bài thi (KetQuaThi)</h2>
        </div>
        
        <Card className="border-2 overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="font-bold">Ngày thi</TableHead>
                <TableHead className="font-bold">Điểm số</TableHead>
                <TableHead className="font-bold text-right">Trạng thái</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto text-primary" />
                  </TableCell>
                </TableRow>
              ) : results.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-8 text-muted-foreground italic">
                    Chưa có kết quả nào được lưu trong bộ sưu tập 'KetQuaThi'.
                  </TableCell>
                </TableRow>
              ) : (
                results.map((res) => (
                  <TableRow key={res.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3 text-muted-foreground" />
                        {res.submittedAt ? format(res.submittedAt.toDate(), 'HH:mm - dd/MM/yy') : '...'}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-bold text-primary">{res.score}</span>
                      <span className="text-xs text-muted-foreground">/60</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-[10px] font-bold uppercase">Lưu Cloud</span>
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
