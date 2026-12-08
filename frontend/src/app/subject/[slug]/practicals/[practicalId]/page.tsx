'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ChevronLeft, ChevronRight, Plus, Trash2, Upload, X, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useApp } from '@/context/AppContext';
import { apiFetch, resolveBackendUrl } from '@/lib/api';
import { toBanglaDigits } from '@/lib/utils';
import { IPractical, ISubject } from '@/types';

export default function PracticalDetailPage() {
  const params = useParams<{ slug: string; practicalId: string }>();
  const slug = String(params.slug);
  const practicalId = String(params.practicalId);
  const router = useRouter();
  const { isSuperAdmin, notify } = useApp();

  const [practical, setPractical] = useState<IPractical | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [addImagesOpen, setAddImagesOpen] = useState(false);
  const [files, setFiles] = useState<FileList | null>(null);
  const [uploading, setUploading] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleInput, setTitleInput] = useState('');

  const loadPractical = useCallback(async () => {
    try {
      const data = await apiFetch<IPractical>(`/practicals/${practicalId}`);
      setPractical(data);
      setTitleInput(data.title);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'প্র্যাকটিক্যাল লোড করা যায়নি');
    } finally {
      setLoading(false);
    }
  }, [practicalId, notify]);

  useEffect(() => {
    loadPractical();
  }, [loadPractical]);

  useEffect(() => {
    if (lightboxIdx === null || !practical) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % practical.images.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null
            ? null
            : (i - 1 + practical.images.length) % practical.images.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, practical]);

  const handleAddImages = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!files || files.length === 0) {
      notify('কমপক্ষে একটি ছবি নির্বাচন করুন');
      return;
    }
    setUploading(true);
    try {
      const formData = new FormData();
      Array.from(files).forEach((f) => formData.append('images', f));
      await apiFetch(`/practicals/${practicalId}/images`, {
        method: 'POST',
        body: formData,
      });
      notify('ছবি যোগ করা হয়েছে');
      setFiles(null);
      setAddImagesOpen(false);
      loadPractical();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'আপলোড ব্যর্থ হয়েছে');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveTitle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim()) return;
    try {
      await apiFetch(`/practicals/${practicalId}`, {
        method: 'PATCH',
        body: JSON.stringify({ title: titleInput.trim() }),
      });
      notify('শিরোনাম আপডেট হয়েছে');
      setEditingTitle(false);
      loadPractical();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'আপডেট করা যায়নি');
    }
  };

  const handleDeleteImage = async (filename: string) => {
    if (!window.confirm('এই ছবিটি ডিলিট করতে চান?')) return;
    try {
      await apiFetch(`/practicals/${practicalId}/images/${encodeURIComponent(filename)}`, {
        method: 'DELETE',
      });
      notify('ছবি ডিলিট করা হয়েছে');
      loadPractical();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'ছবি ডিলিট করা যায়নি');
    }
  };

  const handleDeletePractical = async () => {
    if (!window.confirm('পুরো প্র্যাকটিক্যালটি ডিলিট করতে চান?')) return;
    try {
      await apiFetch(`/practicals/${practicalId}`, { method: 'DELETE' });
      notify('প্র্যাকটিক্যাল ডিলিট করা হয়েছে');
      router.push(`/subject/${slug}/practicals`);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'ডিলিট করা যায়নি');
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-24" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </div>
    );
  }

  if (!practical) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-xl font-bold">প্র্যাকটিক্যাল খুঁজে পাওয়া যায়নি</p>
        <Link href={`/subject/${slug}/practicals`} className="mt-4 inline-block text-teal font-semibold underline">
          প্র্যাকটিক্যাল তালিকায় ফিরুন
        </Link>
      </div>
    );
  }

  const subObj = typeof practical.subjectId === 'object' ? (practical.subjectId as ISubject) : null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-border pb-6 space-y-3">
        <p className="text-[15px] font-bold text-accent">
          <Link href={`/subject/${slug}`} className="hover:underline">
            {subObj?.name || slug}
          </Link>{' '}
          ›{' '}
          <Link href={`/subject/${slug}/practicals`} className="hover:underline">
            প্র্যাকটিক্যাল
          </Link>{' '}
          › #{toBanglaDigits(practical.indexNumber)}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            {editingTitle ? (
              <form onSubmit={handleSaveTitle} className="flex flex-wrap items-center gap-2">
                <Input
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  className="max-w-sm"
                />
                <Button type="submit" size="sm">সেভ</Button>
                <Button type="button" size="sm" variant="outline" onClick={() => setEditingTitle(false)}>
                  বাতিল
                </Button>
              </form>
            ) : (
              <h1 className="text-[2rem] sm:text-[2.3rem] font-bold">{practical.title}</h1>
            )}
            <p className="text-base text-muted-foreground">
              মোট {toBanglaDigits(practical.images.length)}টি ছবি · বড় করে দেখতে যেকোনো ছবিতে ক্লিক করো
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/subject/${slug}/practicals`}>
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4" />
                <span>সব প্র্যাকটিক্যাল</span>
              </Button>
            </Link>

            {isSuperAdmin && (
              <>
                <Button variant="outline" onClick={() => setEditingTitle(true)}>
                  টাইটেল এডিট
                </Button>
                <Button onClick={() => setAddImagesOpen(true)}>
                  <Plus className="h-4 w-4" />
                  <span>আরও ছবি যোগ</span>
                </Button>
                <Button variant="destructive" onClick={handleDeletePractical}>
                  <Trash2 className="h-4 w-4" />
                  <span>ডিলিট</span>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Images Grid */}
      {practical.images.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center text-lg text-muted-foreground">
          এই প্র্যাকটিক্যালে এখনো কোনো ছবি যোগ করা হয়নি।
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {practical.images.map((img, idx) => (
            <div
              key={img.filename}
              className="group relative rounded-xl border border-border bg-card overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="block w-full text-left relative"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveBackendUrl(img.url)}
                  alt={img.originalName}
                  className="w-full h-72 object-cover group-hover:scale-[1.02] transition"
                />
                <span className="absolute bottom-3 right-3 rounded-lg bg-black/70 px-2.5 py-1 text-white text-[13px] inline-flex items-center gap-1">
                  <ZoomIn className="h-3.5 w-3.5" /> বড় দেখুন
                </span>
              </button>

              <div className="p-3.5 flex items-center justify-between gap-2 border-t border-border text-[14px]">
                <span className="truncate text-muted-foreground">
                  ছবি #{toBanglaDigits(idx + 1)} · {img.originalName}
                </span>
                {isSuperAdmin && (
                  <button
                    type="button"
                    onClick={() => handleDeleteImage(img.filename)}
                    className="rounded p-1.5 text-accent hover:bg-surface-inset transition shrink-0"
                    title="ছবি ডিলিট"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxIdx !== null && practical.images[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="fixed top-3 right-3 sm:absolute sm:top-4 sm:right-4 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>

          {practical.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx(
                    (lightboxIdx - 1 + practical.images.length) % practical.images.length,
                  );
                }}
                aria-label="Previous image"
                className="fixed bottom-4 left-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-10 rounded-full bg-white/15 p-3 text-white hover:bg-white/25"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % practical.images.length);
                }}
                aria-label="Next image"
                className="fixed bottom-4 right-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-10 rounded-full bg-white/15 p-3 text-white hover:bg-white/25"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolveBackendUrl(practical.images[lightboxIdx].url)}
            alt={practical.images[lightboxIdx].originalName}
            className="max-h-[76vh] sm:max-h-[88vh] max-w-[94vw] sm:max-w-[92vw] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Add More Images Modal */}
      <Dialog
        open={addImagesOpen}
        onOpenChange={setAddImagesOpen}
        title="আরও ছবি যোগ করুন"
      >
        <form onSubmit={handleAddImages} className="space-y-4">
          <label className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-background p-6 text-center cursor-pointer hover:border-teal transition">
            <Upload className="h-7 w-7 text-muted-foreground mb-2" />
            <span className="text-[15px] font-medium">
              {files && files.length > 0
                ? `${toBanglaDigits(files.length)}টি ছবি সিলেক্ট করা হয়েছে`
                : 'ছবি নির্বাচন করতে ক্লিক করুন'}
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => setFiles(e.target.files)}
            />
          </label>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setAddImagesOpen(false)}>
              বাতিল
            </Button>
            <Button type="submit" disabled={uploading}>
              {uploading ? 'আপলোড হচ্ছে...' : 'আপলোড করুন'}
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
