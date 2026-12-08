'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpenCheck, GraduationCap, Plus } from 'lucide-react';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useApp } from '@/context/AppContext';
import { apiFetch } from '@/lib/api';
import { toBanglaDigits } from '@/lib/utils';
import { ISemester } from '@/types';

export default function HomePage() {
  const { isSuperAdmin, notify } = useApp();
  const [semesters, setSemesters] = useState<ISemester[]>([]);
  const [loading, setLoading] = useState(true);
  const [createOpen, setCreateOpen] = useState(false);
  const [number, setNumber] = useState('7');
  const [name, setName] = useState('');
  const [englishName, setEnglishName] = useState('');
  const [department, setDepartment] = useState('CST');
  const [saving, setSaving] = useState(false);

  const loadSemesters = useCallback(async () => {
    try {
      const data = await apiFetch<ISemester[]>('/semesters');
      setSemesters(data);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'সেমিস্টার লোড করা যায়নি');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    loadSemesters();
  }, [loadSemesters]);

  const handleCreateSemester = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const num = Number(number);
      const slug = `${num}th-semester`.toLowerCase();
      await apiFetch('/semesters', {
        method: 'POST',
        body: JSON.stringify({
          number: num,
          name: name.trim(),
          englishName: englishName.trim(),
          department: department.trim() || 'CST',
          slug,
          order: num,
        }),
      });
      notify('নতুন সেমিস্টার যোগ হয়েছে');
      setCreateOpen(false);
      setName('');
      setEnglishName('');
      loadSemesters();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'তৈরি করা যায়নি');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="rounded-xl border border-border bg-card p-6 sm:p-10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-start gap-4 max-w-3xl">
            <BrandLogo size="lg" className="mt-0.5 shadow-md rounded-2xl" />
            <div className="space-y-2">
              <p className="text-[15px] font-bold tracking-wide text-accent inline-flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                <span>ডিপ্লোমা ইন ইঞ্জিনিয়ারিং · পরীক্ষা প্রস্তুতি প্ল্যাটফর্ম</span>
              </p>
              <h1 className="text-[2rem] sm:text-[2.6rem] font-bold leading-[1.25] tracking-tight">
                সহজ বাংলায় ডিপ্লোমা অধ্যায়ভিত্তিক নোট, প্রশ্নোত্তর ও ভিজ্যুয়াল ল্যাব
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                লগইন ছাড়াই তোমার সেমিস্টার বেছে নাও — প্রতিটি বিষয়ের ছোট, মাঝারি ও রচনামূলক প্রশ্ন, সহজ সারসংক্ষেপ, ইন্টারেক্টিভ সিমুলেশন, অডিও-ভিডিও এবং প্র্যাকটিক্যাল সব এক জায়গায়।
              </p>
            </div>
          </div>

          {isSuperAdmin && (
            <Button onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              <span>নতুন সেমিস্টার</span>
            </Button>
          )}
        </div>
      </section>

      {/* Semesters Selection Grid */}
      <section className="space-y-5">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 className="text-2xl font-bold">তোমার সেমিস্টার নির্বাচন করো</h2>
            <p className="en-sub text-muted-foreground">Select Your Semester to View Subjects &amp; Global Notes</p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <Skeleton className="h-48" />
            <Skeleton className="h-48" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {semesters.map((sem) => (
              <Link
                key={sem._id}
                href={`/semester/${sem.slug}`}
                className="group rounded-xl border border-border bg-card p-6 sm:p-7 hover:border-accent transition flex flex-col justify-between gap-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="rounded border border-border bg-surface-inset px-3 py-0.5 font-mono text-[14px] font-bold text-teal">
                      {sem.department}
                    </span>
                    <BookOpenCheck className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold group-hover:text-accent transition">
                    {sem.name}
                  </h3>
                  <p className="en-sub text-muted-foreground">{sem.englishName}</p>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4 text-base">
                  <span className="text-muted-foreground">
                    মোট <strong className="text-foreground">{toBanglaDigits(sem.subjectCount ?? 0)}টি</strong> বিষয়
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-bold text-teal group-hover:translate-x-0.5 transition">
                    প্রবেশ করুন <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Dialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        title="নতুন সেমিস্টার যোগ করুন"
      >
        <form onSubmit={handleCreateSemester} className="space-y-4">
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">সেমিস্টার নম্বর</label>
            <Input type="number" min={1} max={12} required value={number} onChange={(e) => setNumber(e.target.value)} />
          </div>
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">বাংলা নাম</label>
            <Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="যেমন: ৭ম সেমিস্টার" />
          </div>
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">ইংরেজি নাম</label>
            <Input required value={englishName} onChange={(e) => setEnglishName(e.target.value)} placeholder="যেমন: 7th Semester" />
          </div>
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">ডিপার্টমেন্ট</label>
            <Input required value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="CST" />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>বাতিল</Button>
            <Button type="submit" disabled={saving}>{saving ? 'সেভ হচ্ছে...' : 'তৈরি করুন'}</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
