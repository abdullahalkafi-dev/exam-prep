'use client';

import React from 'react';
import Link from 'next/link';
import { CloudOff, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

/** Shown instead of "not found" when the data is missing only because we're offline. */
export function OfflineUnavailable({ backHref, backLabel }: { backHref: string; backLabel: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center space-y-3">
      <CloudOff className="mx-auto h-9 w-9 text-ochre" />
      <p className="text-xl font-bold">এই অংশটি অফলাইনে পাওয়া যাচ্ছে না</p>
      <p className="mx-auto max-w-xl text-[15px] text-muted-foreground">
        ইন্টারনেট সংযোগ নেই, আর এটি এখনো অফলাইনের জন্য ডাউনলোড করা হয়নি। নেট পেলে “অফলাইন ডাউনলোড” পেজ থেকে বিষয়টি
        ডাউনলোড করে রাখো।
      </p>
      <div className="flex flex-wrap justify-center gap-2 pt-1">
        <Button variant="outline" onClick={() => window.location.reload()}>
          <RefreshCw className="h-4 w-4" /> আবার চেষ্টা
        </Button>
        <Link href="/downloads">
          <Button variant="outline">অফলাইন ডাউনলোড</Button>
        </Link>
        <Link href={backHref}>
          <Button>{backLabel}</Button>
        </Link>
      </div>
    </div>
  );
}
