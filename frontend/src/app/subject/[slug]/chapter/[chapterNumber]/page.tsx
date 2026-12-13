'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  EyeOff,
  Headphones,
  Layers,
  Plus,
  Search,
  Video,
} from 'lucide-react';
import { OfflineUnavailable } from '@/components/offline/OfflineUnavailable';
import { QuestionCard } from '@/components/study/QuestionCard';
import { VisualLabSwitch } from '@/components/visuals/VisualLabSwitch';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input, Textarea } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useApp } from '@/context/AppContext';
import { apiFetch, isOfflineError, resolveBackendUrl } from '@/lib/api';
import { applyQueuedMarks, queueProgressMark } from '@/lib/offline/progressQueue';
import { useOfflineState } from '@/lib/offline/store';
import { useIsOnline } from '@/lib/offline/useNetworkStatus';
import { toBanglaDigits } from '@/lib/utils';
import {
  IChapter,
  IProgress,
  IQuestion,
  ISemester,
  ISubject,
  TProgressStatus,
  TQuestionCategory,
} from '@/types';

interface ChapterPageResponse {
  subject: ISubject;
  chapter: IChapter;
  chaptersNav: { _id: string; chapterNumber: number; title: string; englishTitle: string }[];
  questions: IQuestion[];
}

export default function ChapterStudyPage() {
  const params = useParams<{ slug: string; chapterNumber: string }>();
  const slug = String(params.slug);
  const chapterNumber = Number(params.chapterNumber);
  const { user, isSuperAdmin, notify } = useApp();

  const [data, setData] = useState<ChapterPageResponse | null>(null);
  const [progressMap, setProgressMap] = useState<Record<string, TProgressStatus>>({});
  const [loading, setLoading] = useState(true);
  const [offlineMiss, setOfflineMiss] = useState(false);
  const isOnline = useIsOnline();
  const { registry } = useOfflineState();

  // Filters
  const [categoryFilter, setCategoryFilter] = useState<'all' | TQuestionCategory>('all');
  const [importantOnly, setImportantOnly] = useState(false);
  const [revisionMode, setRevisionMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showChapterLab, setShowChapterLab] = useState(true);

  // Create / Edit Question modal
  const [qModalOpen, setQModalOpen] = useState(false);
  const [editingQ, setEditingQ] = useState<IQuestion | null>(null);
  const [qNo, setQNo] = useState('১');
  const [qCat, setQCat] = useState<TQuestionCategory>('small');
  const [qText, setQText] = useState('');
  const [qAlts, setQAlts] = useState('');
  const [qAnswer, setQAnswer] = useState('');
  const [qSummary, setQSummary] = useState('');
  const [qKeyLines, setQKeyLines] = useState('');
  const [qPageRef, setQPageRef] = useState('');
  const [qImportant, setQImportant] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadChapter = useCallback(async () => {
    try {
      const res = await apiFetch<ChapterPageResponse>(
        `/chapters/subject/${slug}/${chapterNumber}`,
      );
      setData(res);
      setOfflineMiss(false);

      if (user) {
        try {
          const progList = await apiFetch<IProgress[]>(
            `/progress?chapterId=${res.chapter._id}`,
          );
          const nextMap: Record<string, TProgressStatus> = {};
          progList.forEach((p) => {
            nextMap[p.questionId] = p.status;
          });
          // Marks made offline that are not synced yet win over saved data.
          setProgressMap(applyQueuedMarks(nextMap, user._id));
        } catch {
          // Progress not available (e.g. offline and never saved): show queued marks only.
          setProgressMap(applyQueuedMarks({}, user._id));
        }
      } else {
        setProgressMap({});
      }
    } catch (err) {
      if (isOfflineError(err)) {
        setOfflineMiss(true);
        return;
      }
      notify(err instanceof Error ? err.message : 'অধ্যায় লোড করা যায়নি');
    } finally {
      setLoading(false);
    }
  }, [slug, chapterNumber, user, notify]);

  useEffect(() => {
    loadChapter();
  }, [loadChapter]);

  const filteredQuestions = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    return data.questions.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (importantOnly && !item.isImportant) return false;
      if (q) {
        const hay = [
          item.questionText,
          ...item.alternativeQuestions,
          item.answerText,
          item.easySummary,
          ...item.keyLines,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [data, categoryFilter, importantOnly, searchQuery]);

  const studiedCount = useMemo(() => {
    if (!data) return 0;
    return data.questions.filter((q) => progressMap[q._id] === 'studied').length;
  }, [data, progressMap]);

  const handleToggleProgress = async (questionId: string, nextStatus: TProgressStatus) => {
    setProgressMap((prev) => ({ ...prev, [questionId]: nextStatus }));
    try {
      await apiFetch(`/progress/${questionId}`, {
        method: 'PUT',
        body: JSON.stringify({ status: nextStatus }),
      });
    } catch (err) {
      // No internet: keep the mark on this device and sync it later.
      if (user && isOfflineError(err)) {
        queueProgressMark(questionId, nextStatus, user._id);
        notify('অফলাইনে মার্ক রাখা হলো — ইন্টারনেট ফিরলে নিজে থেকেই সেভ হবে');
        return;
      }
      notify(err instanceof Error ? err.message : 'অগ্রগতি সেভ করা যায়নি');
    }
  };

  const handleToggleImportant = async (questionId: string) => {
    try {
      const updated = await apiFetch<IQuestion>(`/questions/${questionId}/important`, {
        method: 'PATCH',
        body: JSON.stringify({}),
      });
      setData((prev) =>
        prev
          ? {
              ...prev,
              questions: prev.questions.map((q) =>
                q._id === questionId ? { ...q, isImportant: updated.isImportant } : q,
              ),
            }
          : prev,
      );
      notify(
        updated.isImportant
          ? 'প্রশ্নটি ★ গুরুত্বপূর্ণ হিসেবে মার্ক করা হয়েছে'
          : 'গুরুত্বপূর্ণ মার্ক সরানো হয়েছে',
      );
    } catch (err) {
      notify(err instanceof Error ? err.message : 'মার্ক পরিবর্তন করা যায়নি');
    }
  };

  const openCreateQuestion = () => {
    setEditingQ(null);
    setQNo('');
    setQCat('small');
    setQText('');
    setQAlts('');
    setQAnswer('');
    setQSummary('');
    setQKeyLines('');
    setQPageRef('');
    setQImportant(true);
    setQModalOpen(true);
  };

  const openEditQuestion = (q: IQuestion) => {
    setEditingQ(q);
    setQNo(q.bookQuestionNo);
    setQCat(q.category);
    setQText(q.questionText);
    setQAlts(q.alternativeQuestions.join('\n'));
    setQAnswer(q.answerText);
    setQSummary(q.easySummary);
    setQKeyLines(q.keyLines.join('\n'));
    setQPageRef(q.pageRef || '');
    setQImportant(q.isImportant);
    setQModalOpen(true);
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data) return;
    setSaving(true);
    try {
      const payload = {
        chapterId: data.chapter._id,
        subjectId: data.subject._id,
        bookQuestionNo: qNo.trim() || '১',
        category: qCat,
        questionText: qText.trim(),
        alternativeQuestions: qAlts
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        answerText: qAnswer.trim(),
        easySummary: qSummary.trim(),
        keyLines: qKeyLines
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        pageRef: qPageRef.trim() || undefined,
        isImportant: qImportant,
        order: editingQ ? editingQ.order : data.questions.length + 1,
      };

      if (editingQ) {
        await apiFetch(`/questions/${editingQ._id}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
        notify('প্রশ্ন আপডেট হয়েছে');
      } else {
        await apiFetch('/questions', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        notify('নতুন প্রশ্ন যোগ হয়েছে');
      }
      setQModalOpen(false);
      loadChapter();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'প্রশ্ন সেভ করা যায়নি');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteQuestion = async (questionId: string) => {
    if (!window.confirm('এই প্রশ্নটি ডিলিট করতে চান?')) return;
    try {
      await apiFetch(`/questions/${questionId}`, { method: 'DELETE' });
      notify('প্রশ্ন ডিলিট করা হয়েছে');
      loadChapter();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'ডিলিট করা যায়নি');
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-28" />
        <Skeleton className="h-44" />
        <Skeleton className="h-72" />
      </div>
    );
  }

  if (!data && offlineMiss) {
    return <OfflineUnavailable backHref={`/subject/${slug}`} backLabel="বিষয় পেজে ফিরুন" />;
  }

  if (!data) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-xl font-bold">অধ্যায় খুঁজে পাওয়া যায়নি</p>
        <Link href={`/subject/${slug}`} className="mt-4 inline-block text-teal font-semibold underline">
          বিষয় পেজে ফিরুন
        </Link>
      </div>
    );
  }

  const { subject, chapter, chaptersNav, questions } = data;
  const semObj = typeof subject.semesterId === 'object' ? (subject.semesterId as ISemester) : null;
  const currentIdx = chaptersNav.findIndex((c) => c.chapterNumber === chapter.chapterNumber);
  const prevChapter = currentIdx > 0 ? chaptersNav[currentIdx - 1] : null;
  const nextChapter =
    currentIdx >= 0 && currentIdx < chaptersNav.length - 1 ? chaptersNav[currentIdx + 1] : null;

  const audioSavedOffline = Boolean(
    chapter.audioUrl && registry.subjects[subject.slug]?.audio.includes(resolveBackendUrl(chapter.audioUrl)),
  );

  const smallCount = questions.filter((q) => q.category === 'small').length;
  const mediumCount = questions.filter((q) => q.category === 'medium').length;
  const largeCount = questions.filter((q) => q.category === 'large').length;

  return (
    <div className="space-y-8">
      {/* Header & Chapter Switcher */}
      <div className="reading-hide border-b border-border pb-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[15px]">
          <p className="font-bold text-accent">
            <Link href={`/semester/${semObj?.slug || '6th-semester'}`} className="hover:underline">
              {semObj?.name || '৬ষ্ঠ সেমিস্টার'}
            </Link>{' '}
            ›{' '}
            <Link href={`/subject/${subject.slug}`} className="hover:underline">
              {subject.name}
            </Link>{' '}
            › অধ্যায় {toBanglaDigits(chapter.chapterNumber)}
          </p>

          {user && (
            <Badge variant="teal">
              পড়া শেষ: {toBanglaDigits(studiedCount)} / {toBanglaDigits(questions.length)}
            </Badge>
          )}
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[2rem] sm:text-[2.45rem] font-bold leading-[1.25]">
              অধ্যায় {toBanglaDigits(chapter.chapterNumber)}: {chapter.title}
            </h1>
            <p className="en-sub text-muted-foreground mt-1">{chapter.englishTitle}</p>
            {chapter.summary && (
              <p className="mt-2 text-base text-muted-foreground max-w-3xl">{chapter.summary}</p>
            )}
          </div>

          {isSuperAdmin && (
            <Button onClick={openCreateQuestion}>
              <Plus className="h-4 w-4" />
              <span>নতুন প্রশ্ন</span>
            </Button>
          )}
        </div>

        {/* Chapter Quick Pill Nav */}
        <div className="flex flex-wrap gap-2 pt-2">
          {chaptersNav.map((c) => (
            <Link
              key={c._id}
              href={`/subject/${subject.slug}/chapter/${c.chapterNumber}`}
              className={`rounded-lg border px-3.5 py-1.5 text-[15px] font-semibold transition ${
                c.chapterNumber === chapter.chapterNumber
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-card text-foreground hover:bg-surface-inset'
              }`}
            >
              অধ্যায় {toBanglaDigits(c.chapterNumber)}
            </Link>
          ))}
        </div>
      </div>

      {/* Chapter Audio & Video Media Bar */}
      {(chapter.audioUrl || chapter.videoUrl) && (
        <section className="reading-hide rounded-xl border border-border bg-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-bold">
                অধ্যায় {toBanglaDigits(chapter.chapterNumber)} অডিও ও ভিডিও লেকচার
              </h2>
              <p className="text-[15px] text-muted-foreground">
                শোনার বা দেখার পাশাপাশি প্রশ্নোত্তরগুলো নিচে অনুশীলন করো।
              </p>
            </div>
            {chapter.mediaNote && <Badge variant="ochre">{chapter.mediaNote}</Badge>}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {chapter.audioUrl && (
              <div className="rounded-lg border border-border bg-background p-4 space-y-2.5">
                <p className="text-[15px] font-bold inline-flex items-center gap-2 text-teal">
                  <Headphones className="h-4 w-4" />
                  <span>অডিও সারসংক্ষেপ</span>
                </p>
                <audio
                  controls
                  preload="metadata"
                  src={resolveBackendUrl(chapter.audioUrl)}
                  className="w-full"
                />
                {!isOnline && !audioSavedOffline && (
                  <p className="text-[13px] text-muted-foreground">
                    অফলাইনে এই অডিও শোনা যাবে না। নেট থাকলে বিষয় পেজ থেকে “অডিও যোগ করুন” চেপে ডাউনলোড করে রাখো।
                  </p>
                )}
              </div>
            )}

            {chapter.videoUrl && (
              <div className="rounded-lg border border-border bg-background p-4 space-y-2.5">
                <p className="text-[15px] font-bold inline-flex items-center gap-2 text-accent">
                  <Video className="h-4 w-4" />
                  <span>ভিডিও লেকচার</span>
                </p>
                <video
                  controls
                  preload="metadata"
                  src={resolveBackendUrl(chapter.videoUrl)}
                  className="w-full max-h-64 rounded-lg bg-black"
                />
                {!isOnline && (
                  <p className="text-[13px] text-muted-foreground">ভিডিও শুধু ইন্টারনেট থাকলে চলে।</p>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Chapter Interactive Visual Lab */}
      {chapter.visualKey && (
        <section className="reading-hide space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold inline-flex items-center gap-2">
              <Layers className="h-5 w-5 text-teal" />
              <span>অধ্যায়-ভিত্তিক ইন্টারেক্টিভ ভিজ্যুয়াল ল্যাব</span>
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowChapterLab((v) => !v)}
            >
              {showChapterLab ? 'ল্যাব লুকান' : 'ল্যাব দেখুন'}
            </Button>
          </div>
          {showChapterLab && <VisualLabSwitch visualKey={chapter.visualKey} />}
        </section>
      )}

      {/* Question Filter & Search Bar */}
      <div className="reading-hide rounded-xl border border-border bg-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`rounded-lg border px-3.5 py-1.5 text-[15px] font-semibold transition ${
                categoryFilter === 'all'
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-background hover:bg-surface-inset'
              }`}
            >
              সব ({toBanglaDigits(questions.length)})
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter('small')}
              className={`rounded-lg border px-3.5 py-1.5 text-[15px] font-semibold transition ${
                categoryFilter === 'small'
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-background hover:bg-surface-inset'
              }`}
            >
              অতি সংক্ষিপ্ত ({toBanglaDigits(smallCount)})
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter('medium')}
              className={`rounded-lg border px-3.5 py-1.5 text-[15px] font-semibold transition ${
                categoryFilter === 'medium'
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-background hover:bg-surface-inset'
              }`}
            >
              সংক্ষিপ্ত ({toBanglaDigits(mediumCount)})
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter('large')}
              className={`rounded-lg border px-3.5 py-1.5 text-[15px] font-semibold transition ${
                categoryFilter === 'large'
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-background hover:bg-surface-inset'
              }`}
            >
              রচনামূলক ({toBanglaDigits(largeCount)})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setImportantOnly((v) => !v)}
              className={`rounded-lg border px-3.5 py-1.5 text-[15px] font-semibold transition ${
                importantOnly
                  ? 'border-ochre bg-surface-inset text-ochre'
                  : 'border-border bg-background hover:bg-surface-inset'
              }`}
            >
              ★ গুরুত্বপূর্ণ
            </button>
            <button
              type="button"
              onClick={() => setRevisionMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-[15px] font-semibold transition ${
                revisionMode
                  ? 'border-teal bg-surface-inset text-teal'
                  : 'border-border bg-background hover:bg-surface-inset'
              }`}
            >
              <EyeOff className="h-4 w-4" />
              <span>{revisionMode ? 'সব উত্তর দেখান' : 'রিভিশন মোড'}</span>
            </button>
          </div>
        </div>

        <div className="relative">
          <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="প্রশ্ন, উত্তর বা কী-ওয়ার্ড দিয়ে খুঁজুন..."
            className="pl-10"
          />
        </div>
      </div>

      {/* Questions List */}
      <section className="space-y-6">
        {filteredQuestions.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center text-lg text-muted-foreground">
            নির্বাচিত ফিল্টারে কোনো প্রশ্ন পাওয়া যায়নি।
          </div>
        ) : (
          filteredQuestions.map((q, idx) => (
            <QuestionCard
              key={q._id}
              question={q}
              displayIndex={idx + 1}
              revisionMode={revisionMode}
              isLoggedIn={Boolean(user)}
              isSuperAdmin={isSuperAdmin}
              progressStatus={progressMap[q._id] || 'unseen'}
              onToggleProgress={handleToggleProgress}
              onToggleImportant={handleToggleImportant}
              onEdit={openEditQuestion}
              onDelete={handleDeleteQuestion}
            />
          ))
        )}
      </section>

      {/* Bottom Prev / Next Chapter Nav */}
      <div className="reading-hide flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-border pt-6">
        {prevChapter ? (
          <Link href={`/subject/${subject.slug}/chapter/${prevChapter.chapterNumber}`} className="w-full sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto whitespace-normal text-left h-auto py-2.5 justify-start">
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>
                অধ্যায় {toBanglaDigits(prevChapter.chapterNumber)}: {prevChapter.title}
              </span>
            </Button>
          </Link>
        ) : (
          <Link href={`/subject/${subject.slug}`} className="w-full sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto justify-start">
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>সব অধ্যায়</span>
            </Button>
          </Link>
        )}

        {nextChapter && (
          <Link href={`/subject/${subject.slug}/chapter/${nextChapter.chapterNumber}`} className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto whitespace-normal text-left h-auto py-2.5 justify-between sm:justify-center">
              <span>
                পরবর্তী: অধ্যায় {toBanglaDigits(nextChapter.chapterNumber)}: {nextChapter.title}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Button>
          </Link>
        )}
      </div>

      {/* Create / Edit Question Dialog */}
      <Dialog
        open={qModalOpen}
        onOpenChange={setQModalOpen}
        title={editingQ ? 'প্রশ্ন এডিট করুন' : 'নতুন প্রশ্ন যোগ করুন'}
        maxWidthClass="max-w-2xl"
      >
        <form onSubmit={handleSaveQuestion} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[14px] font-semibold mb-1">বইয়ের প্রশ্ন নং</label>
              <Input required value={qNo} onChange={(e) => setQNo(e.target.value)} placeholder="১" />
            </div>
            <div>
              <label className="block text-[14px] font-semibold mb-1">ক্যাটাগরি</label>
              <select
                value={qCat}
                onChange={(e) => setQCat(e.target.value as TQuestionCategory)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-[15px]"
              >
                <option value="small">অতি সংক্ষিপ্ত (Small)</option>
                <option value="medium">সংক্ষিপ্ত (Medium)</option>
                <option value="large">রচনামূলক (Large)</option>
              </select>
            </div>
            <div>
              <label className="block text-[14px] font-semibold mb-1">পৃষ্ঠা (ঐচ্ছিক)</label>
              <Input value={qPageRef} onChange={(e) => setQPageRef(e.target.value)} placeholder="পৃষ্ঠা ২৬" />
            </div>
          </div>

          <div>
            <label className="block text-[14px] font-semibold mb-1">মূল প্রশ্ন</label>
            <Input required value={qText} onChange={(e) => setQText(e.target.value)} />
          </div>

          <div>
            <label className="block text-[14px] font-semibold mb-1">অথবা প্রশ্নসমূহ (প্রতি লাইনে একটি)</label>
            <Textarea rows={2} value={qAlts} onChange={(e) => setQAlts(e.target.value)} />
          </div>

          <div>
            <label className="block text-[14px] font-semibold mb-1">মূল উত্তর</label>
            <Textarea required rows={4} value={qAnswer} onChange={(e) => setQAnswer(e.target.value)} />
          </div>

          <div>
            <label className="block text-[14px] font-semibold mb-1">সহজ সারসংক্ষেপ</label>
            <Textarea required rows={2} value={qSummary} onChange={(e) => setQSummary(e.target.value)} />
          </div>

          <div>
            <label className="block text-[14px] font-semibold mb-1">মনে রাখার মূল লাইন (প্রতি লাইনে একটি)</label>
            <Textarea required rows={3} value={qKeyLines} onChange={(e) => setQKeyLines(e.target.value)} />
          </div>

          <label className="flex items-center gap-2 text-[15px] font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={qImportant}
              onChange={(e) => setQImportant(e.target.checked)}
              className="h-4 w-4 accent-[#b07806]"
            />
            <span>★ গুরুত্বপূর্ণ হিসেবে মার্ক করুন</span>
          </label>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setQModalOpen(false)}>
              বাতিল
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'সেভ হচ্ছে...' : 'সেভ করুন'}
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
