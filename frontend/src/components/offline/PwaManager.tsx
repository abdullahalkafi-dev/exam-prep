'use client';

/**
 * Mounted once in the root layout. Responsible for:
 *  - registering the service worker (production builds only),
 *  - asking it to re-sync saved pages after a deploy,
 *  - checking for app updates and offering a refresh,
 *  - sending progress marks that were made offline,
 *  - refreshing downloaded subjects in the background,
 *  - the thin status strip under the header (offline / weak network / update).
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CloudOff, RefreshCw, Wifi, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { OFFLINE_DATA_EVENT } from '@/lib/api';
import { SW_MESSAGES } from '@/lib/offline/constants';
import { refreshStaleDownloads, verifyDownloads } from '@/lib/offline/downloads';
import { startInstallTracking } from '@/lib/offline/install';
import { flushProgressQueue } from '@/lib/offline/progressQueue';
import { useIsOnline } from '@/lib/offline/useNetworkStatus';
import { toBanglaDigits } from '@/lib/utils';

const UPDATE_CHECK_MS = 60 * 60 * 1000;

function askSwToSyncPages() {
  if (!navigator.onLine) return;
  navigator.serviceWorker?.controller?.postMessage({ type: SW_MESSAGES.syncPages });
}

export function PwaManager() {
  const { user, authLoading, notify } = useApp();
  const isOnline = useIsOnline();
  const [updateReady, setUpdateReady] = useState(false);
  const [weakNetwork, setWeakNetwork] = useState(false);
  const [backOnline, setBackOnline] = useState(false);
  const wasOffline = useRef(false);
  const weakTimer = useRef<number | null>(null);

  // --- Service worker registration and updates -----------------------------
  useEffect(() => {
    startInstallTracking();
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;

    let registration: ServiceWorkerRegistration | null = null;
    const hadController = Boolean(navigator.serviceWorker.controller);

    const onControllerChange = () => {
      // First install takes control silently; later changes mean a new version.
      if (hadController) setUpdateReady(true);
      askSwToSyncPages();
    };
    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);

    navigator.serviceWorker
      .register('/sw.js', { scope: '/', updateViaCache: 'none' })
      .then((reg) => {
        registration = reg;
        return navigator.serviceWorker.ready;
      })
      .then(() => askSwToSyncPages())
      .catch(() => {
        // Private mode or blocked by the browser: the site still works online.
      });

    const checkForUpdate = () => {
      if (navigator.onLine && document.visibilityState === 'visible') {
        registration?.update().catch(() => undefined);
      }
    };
    const interval = window.setInterval(checkForUpdate, UPDATE_CHECK_MS);
    document.addEventListener('visibilitychange', checkForUpdate);

    return () => {
      navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
      document.removeEventListener('visibilitychange', checkForUpdate);
      window.clearInterval(interval);
    };
  }, []);

  // --- Background work whenever we are (back) online ------------------------
  const syncEverything = useCallback(async () => {
    if (!navigator.onLine) return;
    askSwToSyncPages();
    if (user) {
      const synced = await flushProgressQueue(user._id).catch(() => 0);
      if (synced > 0) notify(`অফলাইনে দেওয়া ${toBanglaDigits(synced)}টি মার্ক সার্ভারে সেভ হয়েছে`);
    }
    // Give the current page time to load before downloading in the background.
    window.setTimeout(() => {
      refreshStaleDownloads().catch(() => undefined);
    }, 5000);
  }, [user, notify]);

  useEffect(() => {
    if (authLoading) return;
    verifyDownloads().catch(() => undefined);
    syncEverything();
  }, [authLoading, syncEverything]);

  useEffect(() => {
    if (!isOnline) {
      wasOffline.current = true;
      setBackOnline(false);
      return;
    }
    if (wasOffline.current) {
      wasOffline.current = false;
      setBackOnline(true);
      syncEverything();
      const t = window.setTimeout(() => setBackOnline(false), 3500);
      return () => window.clearTimeout(t);
    }
  }, [isOnline, syncEverything]);

  // --- "Showing saved copy" notice when the network is weak -----------------
  useEffect(() => {
    const onOfflineData = () => {
      if (!navigator.onLine) return; // the offline strip already says it
      setWeakNetwork(true);
      if (weakTimer.current) window.clearTimeout(weakTimer.current);
      weakTimer.current = window.setTimeout(() => setWeakNetwork(false), 6000);
    };
    window.addEventListener(OFFLINE_DATA_EVENT, onOfflineData);
    return () => window.removeEventListener(OFFLINE_DATA_EVENT, onOfflineData);
  }, []);

  if (!isOnline) {
    return (
      <div role="status" className="reading-hide border-b border-[#b07806]/40 bg-[#fff4d6] text-[#5c4100] dark:bg-[#2b2210] dark:text-[#f3d48a]">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-2 text-[14px] sm:px-8 lg:px-10">
          <span className="inline-flex items-center gap-2 font-semibold">
            <CloudOff className="h-4 w-4 shrink-0" />
            অফলাইন মোড — ডাউনলোড করা বিষয়গুলো পড়া যাবে
          </span>
          <Link href="/downloads" className="font-bold underline underline-offset-2">
            ডাউনলোড তালিকা
          </Link>
        </div>
      </div>
    );
  }

  if (updateReady) {
    return (
      <div role="status" className="reading-hide border-b border-teal/40 bg-surface-inset">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-[14px] sm:px-8 lg:px-10">
          <span className="font-semibold">অ্যাপের নতুন সংস্করণ চালু হয়েছে।</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal px-3 py-1 font-bold text-white"
            >
              <RefreshCw className="h-3.5 w-3.5" /> রিফ্রেশ
            </button>
            <button type="button" aria-label="বন্ধ করুন" onClick={() => setUpdateReady(false)} className="p-1 text-muted-foreground">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (weakNetwork || backOnline) {
    return (
      <div role="status" className="reading-hide border-b border-border bg-surface-inset">
        <div className="mx-auto flex max-w-[1260px] items-center gap-2 px-4 py-2 text-[14px] font-semibold sm:px-8 lg:px-10">
          {backOnline ? (
            <>
              <Wifi className="h-4 w-4 text-teal" /> আবার অনলাইন — নতুন তথ্য আনা হচ্ছে
            </>
          ) : (
            <>
              <CloudOff className="h-4 w-4 text-ochre" /> দুর্বল নেটওয়ার্ক — সংরক্ষিত (অফলাইন) কপি দেখানো হচ্ছে
            </>
          )}
        </div>
      </div>
    );
  }

  return null;
}
