'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Image as ImageIcon, Plus, Trash2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';
import { apiFetch, resolveBackendUrl } from '@/lib/api';
import { toBanglaDigits } from '@/lib/utils';
import { IPractical } from '@/types';

interface PracticalsSectionProps {
  subjectId: string;
  subjectSlug: string;
  practicals: IPractical[];
  onRefresh: () => void;
}

export function PracticalsSection({
  subjectId,
  subjectSlug,
  practicals,
  onRefresh,
}: PracticalsSectionProps) {
  const { isSuperAdmin, notify } = useApp();
  const [createOpen, setCreateOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [files, setFiles] = useState<FileList | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('subjectId', subjectId);
      if (title.trim()) {
        formData.append('title', title.trim());
      }
      if (files) {
        Array.from(files).forEach((file) => {
          formData.append('images', file);
        });
      }

      await apiFetch('/practicals', {
        method: 'POST',
        body: formData,
      });

      notify('নতুন প্র্যাকটিক্যাল তৈরি হয়েছে');
      setTitle('');
      setFiles(null);
      setCreateOpen(false);
      onRefresh();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'আপলোড ব্যর্থ হয়েছে');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm('এই প্র্যাকটিক্যাল ও এর সব ছবি ডিলিট করতে চান?')) return;
    try {
      await apiFetch(`/practicals/${id}`, { method: 'DELETE' });
      notify('প্র্যাকটিক্যাল ডিলিট করা হয়েছে');
      onRefresh();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'ডিলিট করা যায়নি');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">সাবজেক্ট প্র্যাকটিক্যাল সমূহ</h2>
          <p className="text-base text-muted-foreground">
            যেকোনো প্র্যাকটিক্যালে ক্লিক করে ভেতরের সব ছবি বড় করে দেখো।
          </p>
        </div>

        {isSuperAdmin && (
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            <span>নতুন প্র্যাকটিক্যাল</span>
          </Button>
        )}
      </div>

      {practicals.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center space-y-3">
          <ImageIcon className="h-10 w-10 mx-auto text-muted-foreground" />
          <p className="text-lg font-medium text-muted-foreground">
            এখনো কোনো প্র্যাকটিক্যাল আপলোড করা হয়নি।
          </p>
          {isSuperAdmin && (
            <Button onClick={() => setCreateOpen(true)} variant="outline">
              প্রথম প্র্যাকটিক্যাল যোগ করুন
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {practicals.map((p) => {
            const cover = p.images?.[0];
            return (
              <Link
                key={p._id}
                href={`/subject/${subjectSlug}/practicals/${p._id}`}
                className="group rounded-xl border border-border bg-card overflow-hidden hover:border-accent transition flex flex-col"
              >
                <div className="h-44 bg-surface-inset flex items-center justify-center overflow-hidden border-b border-border">
                  {cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={resolveBackendUrl(cover.url)}
                      alt={p.title}
                      className="h-full w-full object-cover group-hover:scale-[1.02] transition"
                    />
                  ) : (
                    <ImageIcon className="h-10 w-10 text-muted-foreground" />
                  )}
                </div>

                <div className="p-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[13px] text-muted-foreground">
                      #{toBanglaDigits(p.indexNumber)}
                    </p>
                    <h3 className="text-lg font-bold group-hover:text-accent transition">
                      {p.title}
                    </h3>
                    <p className="text-[15px] text-muted-foreground mt-0.5">
                      {toBanglaDigits(p.images?.length || 0)}টি ছবি
                    </p>
                  </div>
                  {isSuperAdmin && (
                    <button
                      type="button"
                      onClick={(e) => handleDelete(e, p._id)}
                      className="rounded p-1.5 text-accent hover:bg-surface-inset transition"
                      title="ডিলিট"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <Dialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        title="নতুন প্র্যাকটিক্যাল তৈরি করুন"
        description="টাইটেল না দিলে স্বয়ংক্রিয়ভাবে প্র্যাকটিক্যাল ইনডেক্স নম্বর (যেমন: প্র্যাকটিক্যাল #১) বসে যাবে।"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">
              টাইটেল (ঐচ্ছিক)
            </label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={`খালি রাখলে "প্র্যাকটিক্যাল #${toBanglaDigits(practicals.length + 1)}" হবে`}
            />
          </div>

          <div>
            <label className="block text-[15px] font-semibold mb-1.5">
              ছবি আপলোড করুন (এক বা একাধিক)
            </label>
            <label className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-background p-6 text-center cursor-pointer hover:border-teal transition">
              <Upload className="h-7 w-7 text-muted-foreground mb-2" />
              <span className="text-[15px] font-medium">
                {files && files.length > 0
                  ? `${toBanglaDigits(files.length)}টি ছবি সিলেক্ট করা হয়েছে`
                  : 'ডিভাইস থেকে ছবি নির্বাচন করতে ক্লিক করুন'}
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => setFiles(e.target.files)}
              />
            </label>
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
              বাতিল
            </Button>
            <Button type="submit" disabled={uploading}>
              {uploading ? 'আপলোড হচ্ছে...' : 'প্র্যাকটিক্যাল সেভ করুন'}
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
