'use client';

/**
 * Offline downloads: install the app, see storage use, and download / update
 * / remove each subject. Works offline too (lists what is saved).
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CloudDownload, HardDrive, ShieldCheck } from 'lucide-react';
import { InstallAppCard } from '@/components/offline/InstallAppCard';
import { SubjectOfflineControl } from '@/components/offline/SubjectOfflineControl';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useApp } from '@/context/AppContext';
import { apiFetch } from '@/lib/api';
import {
  IStorageInfo,
  downloadSubject,
  formatBytes,
  getStorageInfo,
  isOfflineSupported,
  requestPersistentStorage,
} from '@/lib/offline/downloads';
import { useOfflineState } from '@/lib/offline/store';
import { useIsOnline } from '@/lib/offline/useNetworkStatus';
import { toBanglaDigits } from '@/lib/utils';
import type { IChapter, ISemester, ISubject } from '@/types';

interface ISubjectRow {
  slug: string;
  name: string;
  englishName: string;
  code: string;
  chapterCount: number;
  audioPaths: string[];
}

export default function DownloadsPage() {
  const { notify } = useApp();
  const isOnline = useIsOnline();
  const { registry, jobs } = useOfflineState();
  const [rows, setRows] = useState<ISubjectRow[] | null>(null);
  const [storage, setStorage] = useState<IStorageInfo | null>(null);
  const [supported, setSupported] = useState(true);
  const [bulkRunning, setBulkRunning] = useState(false);

  const loadSubjects = useCallback(async () => {
    try {
      const semesters = await apiFetch<ISemester[]>('/semesters');
      const all: ISubjectRow[] = [];
      for (const sem of semesters) {
        const subjects = await apiFetch<ISubject[]>(`/subjects?semesterSlug=${sem.slug}`);
        for (const s of subjects) {
          if (!s.hasContent && !s.chapterCount) continue;
          let audioPaths: string[] = [];
          let chapterCount = s.chapterCount || 0;
          try {
            const chapters = await apiFetch<IChapter[]>(`/chapters?subjectSlug=${s.slug}`);
            audioPaths = chapters.map((c) => c.audioUrl || '').filter(Boolean);
            chapterCount = chapters.length;
          } catch {
            // Offline and this subject isn't saved: no audio info, that's fine.
          }
          all.push({ slug: s.slug, name: s.name, englishName: s.englishName, code: s.code, chapterCount, audioPaths });
        }
      }
      setRows(all);
    } catch {
      setRows([]); // offline with nothing saved: show saved list only
    }
  }, []);

  const refreshStorage = useCallback(() => {
    getStorageInfo().then(setStorage);
  }, []);

  useEffect(() => {
    setSupported(isOfflineSupported());
    loadSubjects();
  }, [loadSubjects]);

  // Re-measure storage whenever downloads change.
  useEffect(() => {
    refreshStorage();
  }, [registry, refreshStorage]);

  // Subjects that are saved but not in the online list (e.g. offline view).
  const allRows = useMemo(() => {
    const list = [...(rows || [])];
    for (const rec of Object.values(registry.subjects)) {
      if (!list.some((r) => r.slug === rec.slug)) {
        list.push({
          slug: rec.slug,
          name: rec.name,
          englishName: rec.englishName,
          code: rec.code,
          chapterCount: rec.chapterCount,
          audioPaths: [],
        });
      }
    }
    return list;
  }, [rows, registry]);

  const notSaved = allRows.filter((r) => !registry.subjects[r.slug] || registry.subjects[r.slug].status === 'missing');
  const anyJob = Object.values(jobs).some((j) => !j.error);

  const downloadAll = async () => {
    setBulkRunning(true);
    let ok = 0;
    for (const r of notSaved) {
      try {
        await downloadSubject(r.slug, { includeAudio: false });
        ok += 1;
      } catch {
        // Each subject shows its own error.
      }
    }
    setBulkRunning(false);
    notify(`${toBanglaDigits(ok)}টি বিষয় অফলাইনের জন্য সংরক্ষিত হয়েছে`);
  };

  const askPersist = async () => {
    const granted = await requestPersistentStorage();
    refreshStorage();
    notify(granted ? 'স্থায়ী স্টোরেজ চালু হয়েছে' : 'ব্রাউজার এখন অনুমতি দেয়নি; অ্যাপ ইনস্টল করলে সাধারণত দেয়');
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6 space-y-2">
        <p className="text-[15px] font-bold text-accent">
          <Link href="/" className="hover:underline">হোম</Link> › অফলাইন ডাউনলোড
        </p>
        <h1 className="text-[2rem] sm:text-[2.45rem] font-bold leading-[1.25]">অফলাইন ডাউনলোড</h1>
        <p className="max-w-3xl text-base text-muted-foreground">
          ইন্টারনেট থাকতে বিষয়গুলো একবার ডাউনলোড করে রাখো। এরপর বাসে বা যেখানে নেট নেই, সেখানেও বিষয় ও অধ্যায় বদলে পড়া যাবে।
          নেট পেলে সংরক্ষিত কপি নিজে থেকেই আপডেট হয়।
        </p>
      </div>

      <InstallAppCard />

      {!supported ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-6 text-[15px]">
          এই ব্রাউজারে অফলাইন সুবিধা নেই (যেমন Private/Incognito মোড বা Facebook-এর ভেতরের ব্রাউজার)।
          Android-এ <b>Chrome</b>, iPhone-এ <b>Safari</b> দিয়ে examprep.joura.info খোলো।
        </div>
      ) : (
        <>
          {/* Storage */}
          <div className="rounded-xl border border-border bg-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1 text-[15px]">
              <p className="inline-flex items-center gap-2 font-bold">
                <HardDrive className="h-4 w-4 text-teal" /> ফোনের স্টোরেজ
              </p>
              <p className="text-muted-foreground">
                {storage
                  ? `এই সাইট ব্যবহার করছে ${formatBytes(storage.usage)}${storage.quota ? ` (সর্বোচ্চ প্রায় ${formatBytes(storage.quota)})` : ''}`
                  : 'হিসাব করা যাচ্ছে না'}
              </p>
              {storage && (
                <p className={storage.persisted ? 'text-teal font-semibold' : 'text-muted-foreground'}>
                  {storage.persisted
                    ? 'স্থায়ী স্টোরেজ চালু — জায়গা কম হলেও ব্রাউজার ডাউনলোড মুছবে না।'
                    : 'স্থায়ী স্টোরেজ বন্ধ — ফোনে জায়গা খুব কম হলে ব্রাউজার ডাউনলোড মুছে দিতে পারে।'}
                </p>
              )}
            </div>
            {storage && !storage.persisted && (
              <Button size="sm" variant="outline" onClick={askPersist}>
                <ShieldCheck className="h-4 w-4" /> স্থায়ী রাখার অনুমতি চাও
              </Button>
            )}
          </div>

          {/* Subjects */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold">বিষয়সমূহ</h2>
              {isOnline && notSaved.length > 0 && (
                <Button onClick={downloadAll} disabled={bulkRunning || anyJob}>
                  <CloudDownload className="h-4 w-4" />
                  {bulkRunning ? 'ডাউনলোড চলছে…' : `সব বিষয় ডাউনলোড (${toBanglaDigits(notSaved.length)}টি, অডিও ছাড়া)`}
                </Button>
              )}
            </div>

            {rows === null ? (
              <div className="space-y-3">
                <Skeleton className="h-28" />
                <Skeleton className="h-28" />
              </div>
            ) : allRows.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center text-[15px] text-muted-foreground">
                {isOnline ? 'কোনো বিষয় পাওয়া যায়নি।' : 'ইন্টারনেট নেই এবং এখনো কোনো বিষয় ডাউনলোড করা হয়নি।'}
              </div>
            ) : (
              <div className="space-y-4">
                {allRows.map((r) => {
                  const saved = registry.subjects[r.slug];
                  return (
                    <div key={r.slug} className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-xl font-bold leading-snug">{r.name}</p>
                          <p className="en-sub text-muted-foreground">
                            {r.englishName} · {r.code} · {toBanglaDigits(r.chapterCount)} অধ্যায়
                          </p>
                        </div>
                        {(isOnline || (saved && saved.status !== 'missing')) && (
                          <Link href={`/subject/${r.slug}`} className="inline-flex items-center gap-1 text-[15px] font-semibold text-teal hover:underline">
                            পড়ো <ArrowRight className="h-4 w-4" />
                          </Link>
                        )}
                      </div>
                      <SubjectOfflineControl
                        slug={r.slug}
                        name={r.name}
                        audioPaths={r.audioPaths}
                        compact
                        className="border-dashed bg-background p-3 sm:p-4"
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* How it works */}
          <section className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-2 text-[15px]">
            <p className="text-lg font-bold">কীভাবে কাজ করে</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>ডাউনলোড করলে বিষয়ের সব অধ্যায়, প্রশ্নোত্তর, চিত্র, ভিজ্যুয়াল ল্যাব ও প্র্যাকটিক্যাল ফোনে জমা থাকে।</li>
              <li>অডিও বড় ফাইল, তাই আলাদা করে বেছে নিতে হয়। ভিডিও শুধু অনলাইনে চলে।</li>
              <li>অফলাইনে “পড়া শেষ” মার্ক দিলে ফোনে জমা থাকে, নেট পেলে নিজে থেকেই সার্ভারে সেভ হয়।</li>
              <li>প্রশ্ন যোগ/এডিট, নোট লেখা ও লগইনের জন্য ইন্টারনেট লাগে।</li>
              <li>নেট পেলে কয়েক ঘণ্টা পরপর সংরক্ষিত কপি নিজে থেকে আপডেট হয়; চাইলে “আপডেট” চেপে এখনই করা যায়।</li>
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
