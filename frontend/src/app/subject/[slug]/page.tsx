'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Headphones,
  Layers,
  Plus,
  Video,
} from 'lucide-react';
import { OfflineUnavailable } from '@/components/offline/OfflineUnavailable';
import { SubjectOfflineControl } from '@/components/offline/SubjectOfflineControl';
import { NotesSection } from '@/components/study/NotesSection';
import { PracticalsSection } from '@/components/study/PracticalsSection';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input, Textarea } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useApp } from '@/context/AppContext';
import { apiFetch, isOfflineError } from '@/lib/api';
import { toBanglaDigits } from '@/lib/utils';
import { IChapter, INote, IPractical, ISemester, ISubject } from '@/types';

type TSubjectTab = 'chapters' | 'practicals' | 'notes';

export default function SubjectPage() {
  const params = useParams<{ slug: string }>();
  const slug = String(params.slug);
  const { isSuperAdmin, notify } = useApp();

  const [subject, setSubject] = useState<ISubject | null>(null);
  const [chapters, setChapters] = useState<IChapter[]>([]);
  const [practicals, setPracticals] = useState<IPractical[]>([]);
  const [notes, setNotes] = useState<INote[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TSubjectTab>('chapters');
  const [offlineMiss, setOfflineMiss] = useState(false);

  const [createChOpen, setCreateChOpen] = useState(false);
  const [chNumber, setChNumber] = useState('1');
  const [chTitle, setChTitle] = useState('');
  const [chEnTitle, setChEnTitle] = useState('');
  const [chSummary, setChSummary] = useState('');
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [subData, chData, pracData, noteData] = await Promise.all([
        apiFetch<ISubject>(`/subjects/${slug}`),
        apiFetch<IChapter[]>(`/chapters?subjectSlug=${slug}`),
        apiFetch<IPractical[]>(`/practicals?subjectSlug=${slug}`),
        apiFetch<INote[]>(`/notes?subjectSlug=${slug}&scope=subject`),
      ]);
      setSubject(subData);
      setChapters(chData);
      setPracticals(pracData);
      setNotes(noteData);
      setChNumber(String(chData.length + 1));
      setOfflineMiss(false);
    } catch (err) {
      if (isOfflineError(err)) {
        setOfflineMiss(true);
        return;
      }
      notify(err instanceof Error ? err.message : 'তথ্য লোড করা যায়নি');
    } finally {
      setLoading(false);
    }
  }, [slug, notify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreateChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject) return;
    setSaving(true);
    try {
      const num = Number(chNumber);
      await apiFetch('/chapters', {
        method: 'POST',
        body: JSON.stringify({
          subjectId: subject._id,
          chapterNumber: num,
          title: chTitle.trim(),
          englishTitle: chEnTitle.trim(),
          summary: chSummary.trim() || undefined,
          order: num,
        }),
      });
      notify('নতুন অধ্যায় যোগ হয়েছে');
      setCreateChOpen(false);
      setChTitle('');
      setChEnTitle('');
      setChSummary('');
      loadData();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'অধ্যায় তৈরি করা যায়নি');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!subject && offlineMiss) {
    return <OfflineUnavailable backHref="/semester/6th-semester" backLabel="সব বিষয়" />;
  }

  if (!subject) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-xl font-bold">বিষয়টি খুঁজে পাওয়া যায়নি</p>
        <Link href="/semester/6th-semester" className="mt-4 inline-block text-teal font-semibold underline">
          ৬ষ্ঠ সেমিস্টারে ফিরুন
        </Link>
      </div>
    );
  }

  const semObj = typeof subject.semesterId === 'object' ? (subject.semesterId as ISemester) : null;
  const semSlug = semObj?.slug || '6th-semester';
  const semId = semObj?._id || String(subject.semesterId);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-border pb-6 space-y-3">
        <p className="text-[15px] font-bold text-accent">
          <Link href="/" className="hover:underline">হোম</Link> ›{' '}
          <Link href={`/semester/${semSlug}`} className="hover:underline">
            {semObj?.name || '৬ষ্ঠ সেমিস্টার'}
          </Link>{' '}
          › বিষয় কোড <span className="font-mono">{subject.code}</span>
        </p>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[2rem] sm:text-[2.5rem] font-bold leading-[1.25]">
              {subject.name}
            </h1>
            <p className="en-sub text-muted-foreground mt-1">
              {subject.englishName} · Subject Code {subject.code}
              {subject.teacher ? ` · ${subject.teacher}` : ''}
            </p>
            {subject.description && (
              <p className="mt-2 text-base text-muted-foreground max-w-3xl">
                {subject.description}
              </p>
            )}
          </div>

          <Link href={`/subject/${subject.slug}/practicals`}>
            <Button variant="outline">
              <FlaskConical className="h-4 w-4 text-accent" />
              <span>প্র্যাকটিক্যাল পেজ ({toBanglaDigits(practicals.length)})</span>
            </Button>
          </Link>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-border">
          <button
            type="button"
            onClick={() => setActiveTab('chapters')}
            className={`pb-2.5 border-b-2 text-base font-bold transition inline-flex items-center gap-2 ${
              activeTab === 'chapters'
                ? 'border-accent text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>অধ্যায়সমূহ ({toBanglaDigits(chapters.length)})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('practicals')}
            className={`pb-2.5 border-b-2 text-base font-bold transition inline-flex items-center gap-2 ${
              activeTab === 'practicals'
                ? 'border-accent text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <FlaskConical className="h-4 w-4" />
            <span>প্র্যাকটিক্যাল ({toBanglaDigits(practicals.length)})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('notes')}
            className={`pb-2.5 border-b-2 text-base font-bold transition inline-flex items-center gap-2 ${
              activeTab === 'notes'
                ? 'border-accent text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <span>সাবজেক্ট নোটস ({toBanglaDigits(notes.length)})</span>
          </button>
        </div>
      </div>

      {/* Offline download for this subject */}
      {chapters.length > 0 && (
        <SubjectOfflineControl
          slug={subject.slug}
          name={subject.name}
          audioPaths={chapters.map((c) => c.audioUrl || '')}
          className="reading-hide"
        />
      )}

      {/* Tab Content: Chapters */}
      {activeTab === 'chapters' && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold">অধ্যায় তালিকা</h2>
            {isSuperAdmin && (
              <Button onClick={() => setCreateChOpen(true)} size="sm">
                <Plus className="h-4 w-4" />
                <span>নতুন অধ্যায়</span>
              </Button>
            )}
          </div>

          {chapters.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center space-y-2">
              <p className="text-xl font-bold">এই বিষয়ের অধ্যায়গুলো শীঘ্রই যুক্ত করা হবে</p>
              <p className="text-base text-muted-foreground">
                আপাতত প্র্যাকটিক্যাল ট্যাবে গিয়ে ল্যাবের ছবি আপলোড বা নোট দেখতে পারো।
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {chapters.map((ch) => (
                <Link
                  key={ch._id}
                  href={`/subject/${subject.slug}/chapter/${ch.chapterNumber}`}
                  className="group block rounded-xl border border-border bg-card p-6 hover:border-accent transition space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-[15px] font-bold text-accent">
                        অধ্যায় {toBanglaDigits(ch.chapterNumber)}
                      </p>
                      <h3 className="text-2xl font-bold group-hover:text-accent transition">
                        {ch.title}
                      </h3>
                      <p className="en-sub text-muted-foreground">{ch.englishTitle}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {ch.audioUrl && (
                        <Badge variant="outline">
                          <Headphones className="h-3.5 w-3.5" /> অডিও
                        </Badge>
                      )}
                      {ch.videoUrl && (
                        <Badge variant="outline">
                          <Video className="h-3.5 w-3.5" /> ভিডিও
                        </Badge>
                      )}
                      {ch.visualKey && (
                        <Badge variant="teal">
                          <Layers className="h-3.5 w-3.5" /> ভিজ্যুয়াল ল্যাব
                        </Badge>
                      )}
                    </div>
                  </div>

                  {ch.summary && (
                    <p className="text-[17px] text-muted-foreground leading-relaxed">
                      {ch.summary}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-[15px]">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="teal">
                        অতি সংক্ষিপ্ত: {toBanglaDigits(ch.counts?.small ?? 0)}
                      </Badge>
                      <Badge variant="ochre">
                        সংক্ষিপ্ত: {toBanglaDigits(ch.counts?.medium ?? 0)}
                      </Badge>
                      <Badge variant="accent">
                        রচনামূলক: {toBanglaDigits(ch.counts?.large ?? 0)}
                      </Badge>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-bold text-teal group-hover:translate-x-0.5 transition">
                      অধ্যায় পড়ুন <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Tab Content: Practicals */}
      {activeTab === 'practicals' && (
        <PracticalsSection
          subjectId={subject._id}
          subjectSlug={subject.slug}
          practicals={practicals}
          onRefresh={loadData}
        />
      )}

      {/* Tab Content: Subject Notes */}
      {activeTab === 'notes' && (
        <NotesSection
          title={`${subject.name} — বিষয়ভিত্তিক নোট`}
          subtitle="শুধু এই বিষয়ের জন্য সংরক্ষিত গুরুত্বপূর্ণ নোট"
          semesterId={semId}
          subjectId={subject._id}
          notes={notes}
          onRefresh={loadData}
        />
      )}

      {/* Create Chapter Dialog */}
      <Dialog
        open={createChOpen}
        onOpenChange={setCreateChOpen}
        title="নতুন অধ্যায় যোগ করুন"
      >
        <form onSubmit={handleCreateChapter} className="space-y-4">
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">অধ্যায় নম্বর</label>
            <Input type="number" min={1} required value={chNumber} onChange={(e) => setChNumber(e.target.value)} />
          </div>
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">বাংলা শিরোনাম</label>
            <Input required value={chTitle} onChange={(e) => setChTitle(e.target.value)} placeholder="যেমন: নেটওয়ার্ক লেয়ার" />
          </div>
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">ইংরেজি শিরোনাম</label>
            <Input required value={chEnTitle} onChange={(e) => setChEnTitle(e.target.value)} placeholder="Network Layer" />
          </div>
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">সারসংক্ষেপ (ঐচ্ছিক)</label>
            <Textarea rows={3} value={chSummary} onChange={(e) => setChSummary(e.target.value)} />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setCreateChOpen(false)}>বাতিল</Button>
            <Button type="submit" disabled={saving}>{saving ? 'সেভ হচ্ছে...' : 'অধ্যায় তৈরি করুন'}</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
