'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowRight, BookOpen, FlaskConical, Plus } from 'lucide-react';
import { NotesSection } from '@/components/study/NotesSection';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input, Textarea } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useApp } from '@/context/AppContext';
import { apiFetch } from '@/lib/api';
import { toBanglaDigits } from '@/lib/utils';
import { INote, ISemester, ISubject } from '@/types';

export default function SemesterHubPage() {
  const params = useParams<{ slug: string }>();
  const slug = String(params.slug);
  const { isSuperAdmin, notify } = useApp();

  const [semester, setSemester] = useState<ISemester | null>(null);
  const [subjects, setSubjects] = useState<ISubject[]>([]);
  const [globalNotes, setGlobalNotes] = useState<INote[]>([]);
  const [loading, setLoading] = useState(true);

  const [createSubOpen, setCreateSubOpen] = useState(false);
  const [subCode, setSubCode] = useState('');
  const [subName, setSubName] = useState('');
  const [subEn, setSubEn] = useState('');
  const [subTeacher, setSubTeacher] = useState('');
  const [subDesc, setSubDesc] = useState('');
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [semData, subData, noteData] = await Promise.all([
        apiFetch<ISemester>(`/semesters/${slug}`),
        apiFetch<ISubject[]>(`/subjects?semesterSlug=${slug}`),
        apiFetch<INote[]>(`/notes?semesterSlug=${slug}&scope=global`),
      ]);
      setSemester(semData);
      setSubjects(subData);
      setGlobalNotes(noteData);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'তথ্য লোড করা যায়নি');
    } finally {
      setLoading(false);
    }
  }, [slug, notify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreateSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!semester) return;
    setSaving(true);
    try {
      const generatedSlug = subEn
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      await apiFetch('/subjects', {
        method: 'POST',
        body: JSON.stringify({
          semesterId: semester._id,
          code: subCode.trim(),
          name: subName.trim(),
          englishName: subEn.trim(),
          slug: generatedSlug || `subject-${Date.now()}`,
          teacher: subTeacher.trim() || undefined,
          description: subDesc.trim() || undefined,
          order: subjects.length + 1,
        }),
      });
      notify('নতুন বিষয় যোগ হয়েছে');
      setCreateSubOpen(false);
      setSubCode('');
      setSubName('');
      setSubEn('');
      setSubTeacher('');
      setSubDesc('');
      loadData();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'বিষয় তৈরি করা যায়নি');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-28" />
        <Skeleton className="h-44" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Skeleton className="h-52" />
          <Skeleton className="h-52" />
          <Skeleton className="h-52" />
          <Skeleton className="h-52" />
        </div>
      </div>
    );
  }

  if (!semester) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-xl font-bold">সেমিস্টার খুঁজে পাওয়া যায়নি</p>
        <Link href="/" className="mt-4 inline-block text-teal font-semibold underline">
          হোম পেজে ফিরুন
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-[15px] font-bold text-accent">
            <Link href="/" className="hover:underline">হোম</Link> › {semester.department} · {semester.name}
          </p>
          <h1 className="mt-1.5 text-[2rem] sm:text-[2.5rem] font-bold leading-[1.25]">
            {semester.name} — বিষয়সমূহ ও গ্লোবাল নোট
          </h1>
          <p className="en-sub text-muted-foreground mt-1">
            {semester.englishName} ({semester.department}) · Subjects, Practicals &amp; Global Notes
          </p>
        </div>

        {isSuperAdmin && (
          <Button onClick={() => setCreateSubOpen(true)}>
            <Plus className="h-4 w-4" />
            <span>নতুন বিষয় যোগ করুন</span>
          </Button>
        )}
      </div>

      {/* Global Notes */}
      <NotesSection
        title="গ্লোবাল নোট (সবার জন্য)"
        subtitle="সেমিস্টারের জরুরি ঘোষণা, সাজেশন এবং গুরুত্বপূর্ণ নোট"
        semesterId={semester._id}
        subjectId={null}
        notes={globalNotes}
        onRefresh={loadData}
      />

      {/* Subjects Grid */}
      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-bold">
            সাবজেক্ট তালিকা ({toBanglaDigits(subjects.length)}টি বিষয়)
          </h2>
          <p className="text-base text-muted-foreground">
            যেকোনো বিষয়ের অধ্যায়, প্রশ্নোত্তর ও প্র্যাকটিক্যাল দেখতে কার্ডে ক্লিক করো।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {subjects.map((sub) => (
            <div
              key={sub._id}
              className={`rounded-xl border bg-card p-5 flex flex-col justify-between gap-4 transition ${
                sub.hasContent
                  ? 'border-2 border-accent'
                  : 'border-border hover:border-foreground/30'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[14px] font-bold text-accent">
                    {sub.code}
                  </span>
                  {sub.hasContent ? (
                    <Badge variant="teal">সক্রিয়</Badge>
                  ) : (
                    <Badge variant="outline">প্রস্তুত হচ্ছে</Badge>
                  )}
                </div>

                <Link href={`/subject/${sub.slug}`} className="block group">
                  <h3 className="text-xl font-bold leading-snug group-hover:text-accent transition">
                    {sub.name}
                  </h3>
                  <p className="en-sub text-muted-foreground mt-0.5">{sub.englishName}</p>
                </Link>

                {sub.teacher && (
                  <p className="text-[14px] text-muted-foreground">
                    শিক্ষক: {sub.teacher}
                  </p>
                )}
              </div>

              <div className="space-y-3 border-t border-border pt-3.5 text-[15px]">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    {toBanglaDigits(sub.chapterCount ?? 0)} অধ্যায় · {toBanglaDigits(sub.questionCount ?? 0)} প্রশ্ন
                  </span>
                  <span className="font-mono text-[13px]">
                    T:{sub.theoryCredits} P:{sub.practicalCredits}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={`/subject/${sub.slug}`}
                    className="inline-flex items-center gap-1 font-bold text-teal hover:underline"
                  >
                    পড়ুন <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/subject/${sub.slug}/practicals`}
                    className="inline-flex items-center gap-1 rounded border border-border bg-surface-inset px-2.5 py-1 text-[13px] font-semibold hover:border-accent transition"
                  >
                    <FlaskConical className="h-3.5 w-3.5 text-accent" />
                    <span>প্র্যাকটিক্যাল ({toBanglaDigits(sub.practicalCount ?? 0)})</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Create Subject Dialog */}
      <Dialog
        open={createSubOpen}
        onOpenChange={setCreateSubOpen}
        title="নতুন বিষয় যোগ করুন"
      >
        <form onSubmit={handleCreateSubject} className="space-y-4">
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">বিষয় কোড</label>
            <Input required value={subCode} onChange={(e) => setSubCode(e.target.value)} placeholder="যেমন: 28561" />
          </div>
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">বাংলা নাম</label>
            <Input required value={subName} onChange={(e) => setSubName(e.target.value)} placeholder="যেমন: ডাটাবেজ ম্যানেজমেন্ট সিস্টেম" />
          </div>
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">ইংরেজি নাম</label>
            <Input required value={subEn} onChange={(e) => setSubEn(e.target.value)} placeholder="Database Management System" />
          </div>
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">শিক্ষকের নাম (ঐচ্ছিক)</label>
            <Input value={subTeacher} onChange={(e) => setSubTeacher(e.target.value)} placeholder="শিক্ষকের নাম" />
          </div>
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">সংক্ষিপ্ত বিবরণ (ঐচ্ছিক)</label>
            <Textarea rows={3} value={subDesc} onChange={(e) => setSubDesc(e.target.value)} />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setCreateSubOpen(false)}>বাতিল</Button>
            <Button type="submit" disabled={saving}>{saving ? 'সেভ হচ্ছে...' : 'বিষয় তৈরি করুন'}</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
