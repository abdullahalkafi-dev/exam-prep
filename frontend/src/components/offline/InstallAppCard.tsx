'use client';

import React from 'react';
import { CheckCircle2, Download, Share, SquarePlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { promptInstall, useInstallState } from '@/lib/offline/install';

/** Explains (or triggers) installing the site as an app on this device. */
export function InstallAppCard() {
  const { canPrompt, installed, platform, iosNonSafari } = useInstallState();

  if (installed) {
    return (
      <div className="rounded-xl border border-border bg-card p-4 sm:p-5 text-[15px] inline-flex w-full items-center gap-2 font-semibold text-teal">
        <CheckCircle2 className="h-5 w-5 shrink-0" /> অ্যাপ হিসেবে ইনস্টল করা আছে — হোম স্ক্রিনের আইকন থেকে খোলো।
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-3">
      <p className="text-lg font-bold">ফোনে অ্যাপ হিসেবে ইনস্টল করো</p>

      {platform === 'ios' ? (
        iosNonSafari ? (
          <p className="text-[15px]">
            iPhone-এ ইনস্টল করতে এই পেজটি <b>Safari</b> দিয়ে খোলো (Chrome/Facebook ব্রাউজার থেকে হয় না)। তারপর নিচের ধাপগুলো অনুসরণ করো।
          </p>
        ) : (
          <ol className="list-decimal space-y-1.5 pl-5 text-[15px]">
            <li>
              Safari-র নিচে <Share className="inline h-4 w-4 align-[-2px]" /> <b>Share</b> বাটনে চাপো।
            </li>
            <li>
              তালিকা থেকে <SquarePlus className="inline h-4 w-4 align-[-2px]" /> <b>Add to Home Screen</b> বেছে নাও, তারপর <b>Add</b>।
            </li>
            <li>এরপর সবসময় হোম স্ক্রিনের ExamPrep আইকন থেকে খোলো — তাহলে ডাউনলোড করা বিষয় iPhone নিজে থেকে মুছে ফেলে না।</li>
          </ol>
        )
      ) : canPrompt ? (
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => promptInstall()}>
            <Download className="h-4 w-4" /> অ্যাপ ইনস্টল করুন
          </Button>
          <span className="text-[14px] text-muted-foreground">কোনো APK লাগবে না; আকারে খুব ছোট।</span>
        </div>
      ) : (
        <p className="text-[15px]">
          {platform === 'android'
            ? 'Chrome-এর ⋮ মেনু থেকে "Install app" বা "Add to Home screen" চাপো।'
            : 'ব্রাউজারের ঠিকানা-বারের ইনস্টল আইকন বা মেনু থেকে "Install" বেছে নাও।'}
        </p>
      )}
    </div>
  );
}
