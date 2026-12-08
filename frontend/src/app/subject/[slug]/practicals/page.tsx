'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PracticalsSection } from '@/components/study/PracticalsSection';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useApp } from '@/context/AppContext';
import { apiFetch } from '@/lib/api';
import { IPractical, ISemester, ISubject } from '@/types';

export default function SubjectPracticalsPage() {
  const params = useParams<{ slug: string }>();
  const slug = String(params.slug);
  const { notify } = useApp();

  const [subject, setSubject] = useState<ISubject | null>(null);
  const [practicals, setPracticals] = useState<IPractical[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const [subData, pracData] = await Promise.all([
        apiFetch<ISubject>(`/subjects/${slug}`),
        apiFetch<IPractical[]>(`/practicals?subjectSlug=${slug}`),
      ]);
      setSubject(subData);
      setPracticals(pracData);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'প্র্যাকটিক্যাল লোড করা যায়নি');
    } finally {
      setLoading(false);
    }
  }, [slug, notify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-24" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!subject) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-xl font-bold">বিষয় খুঁজে পাওয়া যায়নি</p>
      </div>
    );
  }

  const semObj = typeof subject.semesterId === 'object' ? (subject.semesterId as ISemester) : null;

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6 space-y-3">
        <p className="text-[15px] font-bold text-accent">
          <Link href={`/semester/${semObj?.slug || '6th-semester'}`} className="hover:underline">
            {semObj?.name || '৬ষ্ঠ সেমিস্টার'}
          </Link>{' '}
          ›{' '}
          <Link href={`/subject/${subject.slug}`} className="hover:underline">
            {subject.name}
          </Link>{' '}
          › প্র্যাকটিক্যাল
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[2rem] sm:text-[2.4rem] font-bold">{subject.name} — প্র্যাকটিক্যাল</h1>
            <p className="en-sub text-muted-foreground">{subject.englishName} · Practicals</p>
          </div>
          <Link href={`/subject/${subject.slug}`}>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4" />
              <span>বিষয়ে ফিরুন</span>
            </Button>
          </Link>
        </div>
      </div>

      <PracticalsSection
        subjectId={subject._id}
        subjectSlug={subject.slug}
        practicals={practicals}
        onRefresh={loadData}
      />
    </div>
  );
}
