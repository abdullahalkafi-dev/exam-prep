'use client';

/**
 * "Install app" support.
 *
 * Android/desktop Chrome fire `beforeinstallprompt`; we keep that event so a
 * button can open the real install dialog later. iPhone/iPad Safari has no
 * such event, so the UI shows the Share → "Add to Home Screen" steps instead.
 */
import { useEffect, useSyncExternalStore } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export type TInstallPlatform = 'ios' | 'android' | 'desktop';

interface IInstallState {
  canPrompt: boolean;
  installed: boolean;
  platform: TInstallPlatform;
  /** iOS but not Safari (e.g. Chrome/Facebook on iPhone): must open in Safari. */
  iosNonSafari: boolean;
}

let deferred: BeforeInstallPromptEvent | null = null;
let state: IInstallState = { canPrompt: false, installed: false, platform: 'desktop', iosNonSafari: false };
const listeners = new Set<() => void>();
let started = false;

function detect(): IInstallState {
  const ua = navigator.userAgent;
  const isIos =
    /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const standalone =
    window.matchMedia?.('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  const iosNonSafari = isIos && /CriOS|FxiOS|EdgiOS|FBAN|FBAV|Instagram|Line\//.test(ua);
  return {
    canPrompt: Boolean(deferred),
    installed: Boolean(standalone),
    platform: isIos ? 'ios' : isAndroid ? 'android' : 'desktop',
    iosNonSafari,
  };
}

function update() {
  state = detect();
  listeners.forEach((l) => l());
}

/** Call once (from PwaManager) as early as possible so the event isn't missed. */
export function startInstallTracking() {
  if (started || typeof window === 'undefined') return;
  started = true;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); // we show our own button instead of the mini-infobar
    deferred = e as BeforeInstallPromptEvent;
    update();
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    update();
  });
  window.matchMedia?.('(display-mode: standalone)').addEventListener?.('change', update);
  update();
}

/** Opens the browser's install dialog. Resolves true if the user accepted. */
export async function promptInstall(): Promise<boolean> {
  if (!deferred) return false;
  const event = deferred;
  deferred = null;
  await event.prompt();
  const choice = await event.userChoice.catch(() => ({ outcome: 'dismissed' as const }));
  update();
  return choice.outcome === 'accepted';
}

const SERVER: IInstallState = { canPrompt: false, installed: false, platform: 'desktop', iosNonSafari: false };

export function useInstallState(): IInstallState {
  useEffect(() => startInstallTracking(), []);
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => SERVER,
  );
}
