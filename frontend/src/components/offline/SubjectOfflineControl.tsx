'use client';

/**
 * Download / update / remove a subject for offline reading.
 * Shows live progress (the job keeps running across page changes) and the
 * saved size, date and audio state.
 */
import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CloudDownload,
  Headphones,
  Loader2,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { resolveBackendUrl } from '@/lib/api';
import {
  cancelDownload,
  clearJob,
  downloadSubject,
  formatBytes,
  isOfflineSupported,
  removeSubject,
  removeSubjectAudio,
} from '@/lib/offline/downloads';
import { useOfflineState } from '@/lib/offline/store';
import { useIsOnline } from '@/lib/offline/useNetworkStatus';
import { cn, toBanglaDigits } from '@/lib/utils';

const audioSizeCache = new Map<string, number>();

/** Total size of the given audio files (HEAD requests, remembered per session). */
function useAudioSize(urls: string[]): number | null {
  const [size, setSize] = useState<number | null>(null);
  const key = urls.join('|');
  useEffect(() => {
    if (urls.length === 0) {
      setSize(0);
      return;
    }
    let active = true;
    (async () => {
      let total = 0;
      for (const url of urls) {
        if (!audioSizeCache.has(url)) {
          try {
            const res = await fetch(url, { method: 'HEAD', cache: 'no-store' });
            audioSizeCache.set(url, Number(res.headers.get('Content-Length')) || 0);
          } catch {
            audioSizeCache.set(url, 0);
          }
        }
        total += audioSizeCache.get(url) || 0;
      }
      if (active) setSize(total || null);
    })();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return size;
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString('bn-BD', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  } catch {
    return iso;
  }
}

interface ISubjectOfflineControlProps {
  slug: string;
  name: string;
  /** Audio paths/URLs of this subject's chapters (for the "with audio" option). */
  audioPaths?: string[];
  compact?: boolean;
  className?: string;
}

export function SubjectOfflineControl({ slug, name, audioPaths = [], compact = false, className }: ISubjectOfflineControlProps) {
  const { notify } = useApp();
  const isOnline = useIsOnline();
  const { registry, jobs } = useOfflineState();
  const record = registry.subjects[slug];
  const job = jobs[slug];
  const [supported, setSupported] = useState(true);
  const audioUrls = audioPaths.filter(Boolean).map((p) => resolveBackendUrl(p));
  const audioSize = useAudioSize(isOnline ? audioUrls : []);
  const [withAudio, setWithAudio] = useState(false);

  useEffect(() => setSupported(isOfflineSupported()), []);
  useEffect(() => {
    if (record) setWithAudio(record.includeAudio);
  }, [record]);

  const busy = Boolean(job && !job.error);

  const start = async (includeAudio: boolean) => {
    try {
      const rec = await downloadSubject(slug, { includeAudio });
      notify(`${rec.name} অফলাইনের জন্য সংরক্ষিত হয়েছে ✓`);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'ডাউনলোড ব্যর্থ হয়েছে');
    }
  };

  const remove = async () => {
    if (!window.confirm(`"${name}" এর অফলাইন কপি মুছে ফেলবে? অনলাইনে আবার ডাউনলোড করা যাবে।`)) return;
    await removeSubject(slug);
    notify('অফলাইন কপি মুছে ফেলা হয়েছে');
  };

  const removeAudio = async () => {
    await removeSubjectAudio(slug);
    notify('অডিও মুছে ফেলা হয়েছে, লেখা ও চিত্র থাকছে');
  };

  if (!supported) {
    return (
      <div className={cn('rounded-xl border border-dashed border-border bg-card p-4 text-[14px] text-muted-foreground', className)}>
        এই ব্রাউজারে অফলাইন ডাউনলোড চলে না। Android-এ Chrome বা iPhone-এ Safari দিয়ে সাইটটি খোলো।
      </div>
    );
  }

  const audioLabel =
    audioUrls.length > 0
      ? `অডিওসহ (${toBanglaDigits(audioUrls.length)}টি${audioSize ? `, প্রায় ${formatBytes(audioSize)}` : ''})`
      : null;

  return (
    <div className={cn('rounded-xl border border-border bg-card p-4 sm:p-5 space-y-3', className)}>
      {/* Status line */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          {!compact && <p className="text-base font-bold">অফলাইনে পড়ার জন্য ডাউনলোড</p>}
          {record && record.status !== 'missing' ? (
            <p className="inline-flex flex-wrap items-center gap-1.5 text-[14px] text-teal font-semibold">
              <CheckCircle2 className="h-4 w-4" />
              সংরক্ষিত · {toBanglaDigits(record.chapterCount)} অধ্যায় · {formatBytes(record.bytes + record.audioBytes)}
              {record.audio.length > 0 && (
                <span className="inline-flex items-center gap-1">
                  · <Headphones className="h-3.5 w-3.5" /> অডিও
                </span>
              )}
              <span className="font-normal text-muted-foreground">· আপডেট {formatDate(record.savedAt)}</span>
            </p>
          ) : record?.status === 'missing' ? (
            <p className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent">
              <AlertTriangle className="h-4 w-4" />
              ফোন থেকে অফলাইন কপি মুছে গেছে — আবার ডাউনলোড করো
            </p>
          ) : (
            <p className="text-[14px] text-muted-foreground">
              একবার ডাউনলোড করলে ইন্টারনেট ছাড়াই সব অধ্যায়, প্রশ্নোত্তর ও চিত্র পড়া যাবে।
            </p>
          )}
        </div>
      </div>

      {/* Progress / error */}
      {job && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[14px]">
            <span className={cn('inline-flex items-center gap-1.5 font-medium', job.error ? 'text-accent' : '')}>
              {job.error ? <AlertTriangle className="h-4 w-4" /> : <Loader2 className="h-4 w-4 animate-spin" />}
              {job.phase}
            </span>
            {job.error ? (
              <button type="button" aria-label="বন্ধ করুন" onClick={() => clearJob(slug)} className="p-1 text-muted-foreground">
                <X className="h-4 w-4" />
              </button>
            ) : job.kind === 'download' ? (
              <button type="button" onClick={() => cancelDownload(slug)} className="text-[13px] font-semibold text-muted-foreground underline">
                বাতিল
              </button>
            ) : null}
          </div>
          {!job.error && (
            <div className="h-2 overflow-hidden rounded-full bg-surface-inset">
              <div
                className="h-full rounded-full bg-teal transition-[width] duration-300"
                style={{
                  width: `${Math.round(
                    (job.bytesTotal ? (job.bytesDone || 0) / job.bytesTotal : job.done / Math.max(job.total, 1)) * 100,
                  )}%`,
                }}
              />
            </div>
          )}
          {!job.error && job.bytesTotal ? (
            <p className="text-[13px] text-muted-foreground">
              {formatBytes(job.bytesDone || 0)} / {formatBytes(job.bytesTotal)}
            </p>
          ) : null}
        </div>
      )}

      {/* Actions */}
      {!busy && (
        <div className="flex flex-wrap items-center gap-2">
          {!isOnline ? (
            <p className="text-[13px] text-muted-foreground">ডাউনলোড বা আপডেটের জন্য ইন্টারনেট দরকার।</p>
          ) : record && record.status !== 'missing' ? (
            <>
              <Button size="sm" variant="outline" onClick={() => start(record.audio.length > 0)}>
                <RefreshCw className="h-4 w-4" /> আপডেট
              </Button>
              {audioUrls.length > 0 &&
                (record.audio.length > 0 ? (
                  <Button size="sm" variant="outline" onClick={removeAudio}>
                    <Headphones className="h-4 w-4" /> অডিও মুছুন
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => start(true)}>
                    <Headphones className="h-4 w-4" /> অডিও যোগ করুন{audioSize ? ` (${formatBytes(audioSize)})` : ''}
                  </Button>
                ))}
            </>
          ) : (
            <>
              <Button size="sm" onClick={() => start(withAudio)}>
                <CloudDownload className="h-4 w-4" /> অফলাইনের জন্য ডাউনলোড
              </Button>
              {audioLabel && (
                <label className="inline-flex cursor-pointer items-center gap-2 text-[14px]">
                  <input
                    type="checkbox"
                    checked={withAudio}
                    onChange={(e) => setWithAudio(e.target.checked)}
                    className="h-4 w-4 accent-[#0f9d90]"
                  />
                  {audioLabel}
                </label>
              )}
            </>
          )}
          {record && (
            <Button size="sm" variant="ghost" onClick={remove} className="text-accent">
              <Trash2 className="h-4 w-4" /> মুছুন
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
