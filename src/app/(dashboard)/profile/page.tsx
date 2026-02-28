
"use client";

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { ExamResult } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Award, Calendar, History, Loader2, User as UserIcon, Phone } from 'lucide-react';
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div>
        <h1 className="text-3xl font-black text-slate-800">Hồ sơ Đội viên</h1>
        <p className="text-slate-500 font-medium italic">Thông tin định danh và lịch sử rèn luyện cá nhân.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-xl rounded-[2rem] bg-white overflow-hidden">
          <CardHeader className="flex flex-row items-center gap-4 border-b border-slate-50 bg-slate-50/50">
            <div className="w-12 h-12 rounded-2xl youth-gradient flex items-center justify-center text-white shadow-lg shadow-blue-100">
              <UserIcon className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold text-slate-800">Cá nhân</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Họ và tên</p>
              <p className="text-xl font-black text-slate-800 tracking-tight">{profile?.fullName}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Lớp / Chi đội</p>
              <p className="text-xl font-black text-slate-800 tracking-tight">{profile?.classGroup}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Số điện thoại</p>
              <p className="text-xl font-black text-primary tracking-tight flex items-center gap-2">
                <Phone className="w-4 h-4" /> {profile?.phoneNumber || 'Chưa cập nhật'}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl rounded-[2rem] bg-white overflow-hidden">
          <CardHeader className="flex flex-row items-center gap-4 border-b border-slate-50 bg-slate-50/50">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold text-slate-800">Thành tích</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col justify-center h-[200px] pt-6">
            <p className="text-[10px] font-bold text-slate-400 uppercase text-center tracking-widest mb-2">Điểm tốt nhất</p>
            <p className="text-7xl font-black text-primary text-center leading-none tracking-tighter">
              {profile?.highestScore || 0}
            </p>
            <p className="text-xs font-bold text-slate-400 text-center mt-3 italic">Thang điểm 60</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl rounded-[2rem] bg-white overflow-hidden">
          <CardHeader className="flex flex-row items-center gap-4 border-b border-slate-50 bg-slate-50/50">
            <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-600">
              <History className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold text-slate-800">Tổng quan</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="flex justify-between items-center py-4 border-b border-slate-50">
              <span className="text-sm font-bold text-slate-500">Số lần thi</span>
              <span className="text-2xl font-black text-slate-800">{results.length}</span>
            </div>
            <div className="flex justify-between items-center py-4">
              <span className="text-sm font-bold text-slate-500">Điểm trung bình</span>
              <span className="text-2xl font-black text-slate-800">
                {results.length > 0 
                  ? (results.reduce((acc, curr) => acc + curr.score, 0) / results.length).toFixed(1) 
                  : 0}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-2 h-8 youth-gradient rounded-full" />
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">Lịch sử dự thi</h2>
        </div>
        
        <Card className="border-none shadow-xl overflow-hidden rounded-[2rem] bg-white">
          <Table>
            <TableHeader className="bg-slate-50/50 border-b">
              <TableRow>
                <TableHead className="font-bold text-xs text-slate-400 py-6 px-8">Ngày giờ nộp bài</TableHead>
                <TableHead className="font-bold text-xs text-slate-400 py-6 px-8">Điểm đạt được</TableHead>
                <TableHead className="font-bold text-xs text-slate-400 py-6 px-8 text-right">Trạng thái</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-16">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
                  </TableCell>
                </TableRow>
              ) : results.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-16 text-slate-400 font-medium italic">
                    Bạn chưa thực hiện bài thi nào.
                  </TableCell>
                </TableRow>
              ) : (
                results.map((res) => (
                  <TableRow key={res.id} className="hover:bg-slate-50/30 transition-colors border-b border-slate-50 last:border-0">
                    <TableCell className="font-bold text-slate-700 py-6 px-8">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-4 h-4 text-primary" />
                        {res.submittedAt ? format(res.submittedAt.toDate(), 'HH:mm - dd/MM/yyyy', { locale: vi }) : '...'}
                      </div>
                    </TableCell>
                    <TableCell className="py-6 px-8">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-primary">{res.score}</span>
                        <span className="text-xs font-bold text-slate-400">/60</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right py-6 px-8">
                      <span className="px-4 py-1.5 rounded-full bg-green-50 text-green-600 text-[10px] font-bold tracking-wider">
                        ĐÃ GHI NHẬN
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
