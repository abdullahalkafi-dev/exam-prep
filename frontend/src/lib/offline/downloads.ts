'use client';

/**
 * Saves a whole subject for offline reading and keeps it up to date.
 *
 * A subject download stores, in Cache Storage:
 *  - the JSON every page of the subject asks the API for,
 *  - the HTML of those pages (home, semester, subject, every chapter, practicals),
 *  - any build file those pages reference that is not precached yet,
 *  - practical photos, the Bangla web fonts (once per device),
 *  - and, only if the student asks, the chapter audio files.
 *
 * The service worker (src/app/sw.ts) then answers from these caches when there
 * is no internet. Everything here is safe to run again: a second download of
 * the same subject simply refreshes it.
 */
import { API_BASE_URL, getStoredToken, resolveBackendUrl } from '@/lib/api';
import type { IChapter, IPractical, IQuestion, ISemester, ISubject } from '@/types';
import { HEADER_DOWNLOAD, OFFLINE_CACHES, OFFLINE_STORAGE_KEYS, extractStaticAssetPaths, pageCacheKey } from './constants';
import {
  IOfflineSubjectRecord,
  deleteRecord,
  getOfflineState,
  getRecord,
  patchJob,
  saveRecord,
  setJob,
  setRecordStatus,
} from './store';

const GOOGLE_FONTS_CSS =
  'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@400;500;600;700;800&display=swap';

/** Saved copies older than this are refreshed in the background when online. */
const AUTO_REFRESH_AFTER_MS = 6 * 60 * 60 * 1000;
const FONT_REFRESH_AFTER_MS = 30 * 24 * 60 * 60 * 1000;

export class OfflineDownloadError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OfflineDownloadError';
  }
}

// ---------------------------------------------------------------------------
// Feature detection and storage helpers
// ---------------------------------------------------------------------------

export function isOfflineSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'caches' in window &&
    'serviceWorker' in navigator &&
    window.isSecureContext
  );
}

export interface IStorageInfo {
  usage: number;
  quota: number;
  persisted: boolean;
}

export async function getStorageInfo(): Promise<IStorageInfo | null> {
  if (typeof navigator === 'undefined' || !navigator.storage?.estimate) return null;
  try {
    const { usage = 0, quota = 0 } = await navigator.storage.estimate();
    const persisted = navigator.storage.persisted ? await navigator.storage.persisted() : false;
    return { usage, quota, persisted };
  } catch {
    return null;
  }
}

/** Ask the browser not to clear our data when the phone runs low on space. */
export async function requestPersistentStorage(): Promise<boolean> {
  try {
    if (!navigator.storage?.persist) return false;
    if (navigator.storage.persisted && (await navigator.storage.persisted())) return true;
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes < 1024) return `${Math.max(0, Math.round(bytes || 0))} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function isQuotaError(err: unknown): boolean {
  return (
    err instanceof DOMException &&
    (err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED')
  );
}

function isAbort(err: unknown): boolean {
  return err instanceof DOMException && err.name === 'AbortError';
}

/** Read the live connection state (a function call, so TypeScript does not narrow it). */
function isOnlineNow(): boolean {
  return navigator.onLine !== false;
}

function controlledBySw(): boolean {
  return typeof navigator !== 'undefined' && Boolean(navigator.serviceWorker?.controller);
}

function absolute(path: string): string {
  return new URL(path, window.location.origin).toString();
}

async function putIn(cacheName: string, key: string, body: BodyInit, contentType: string): Promise<number> {
  const blob = body instanceof Blob ? body : new Blob([body as BlobPart], { type: contentType });
  const cache = await caches.open(cacheName);
  await cache.put(
    key,
    new Response(blob, {
      status: 200,
      headers: { 'Content-Type': contentType, 'Content-Length': String(blob.size) },
    }),
  );
  return blob.size;
}

// ---------------------------------------------------------------------------
// Fetchers used by a download
// ---------------------------------------------------------------------------

interface IDownloadCtx {
  signal: AbortSignal;
  bytes: number;
  staticPaths: Set<string>;
}

/** GET an API path, store the JSON in the API cache and return `data`. */
async function fetchApi<T>(ctx: IDownloadCtx, path: string): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const headers = new Headers({ 'Content-Type': 'application/json' });
  const token = getStoredToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (controlledBySw()) headers.set(HEADER_DOWNLOAD, '1');

  const res = await fetch(url, { headers, credentials: 'include', cache: 'no-store', signal: ctx.signal });
  const text = await res.text();
  let json: { success?: boolean; data?: T; message?: string } | null = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = null;
  }
  if (!res.ok || !json?.success) {
    throw new OfflineDownloadError(json?.message || `সার্ভার থেকে তথ্য আনা যায়নি (${res.status})`);
  }
  ctx.bytes += await putIn(OFFLINE_CACHES.api, url, text, 'application/json; charset=utf-8');
  return json.data as T;
}

/** Save the HTML of a page and remember which build files it needs. */
async function fetchPage(ctx: IDownloadCtx, path: string): Promise<string> {
  const key = pageCacheKey(path, window.location.origin);
  const headers = new Headers({ Accept: 'text/html' });
  if (controlledBySw()) headers.set(HEADER_DOWNLOAD, '1');
  const res = await fetch(key, { headers, credentials: 'same-origin', cache: 'no-store', signal: ctx.signal });
  if (!res.ok || !(res.headers.get('content-type') || '').includes('text/html')) {
    throw new OfflineDownloadError(`পেজ ডাউনলোড করা যায়নি: ${path} (${res.status})`);
  }
  const html = await res.text();
  extractStaticAssetPaths(html).forEach((p) => ctx.staticPaths.add(p));
  ctx.bytes += await putIn(OFFLINE_CACHES.pages, key, html, 'text/html; charset=utf-8');
  return key;
}

/** Make sure every build file used by the saved pages is available offline. */
async function ensureStaticFiles(ctx: IDownloadCtx, onStep: () => void): Promise<void> {
  for (const path of ctx.staticPaths) {
    const url = absolute(path);
    // Already precached by the service worker or saved earlier?
    if (await caches.match(url, { ignoreSearch: true, ignoreVary: true })) {
      onStep();
      continue;
    }
    try {
      const res = await fetch(url, { signal: ctx.signal });
      if (res.ok) {
        const blob = await res.blob();
        ctx.bytes += await putIn(OFFLINE_CACHES.static, url, blob, res.headers.get('content-type') || blob.type);
      }
    } catch (err) {
      if (isAbort(err)) throw err;
      // A missing optional file must not fail the whole download.
    }
    onStep();
  }
}

async function fetchMedia(ctx: IDownloadCtx, url: string): Promise<boolean> {
  if (await caches.match(url, { ignoreVary: true })) return true;
  try {
    const res = await fetch(url, { signal: ctx.signal });
    if (!res.ok) return false;
    const blob = await res.blob();
    ctx.bytes += await putIn(OFFLINE_CACHES.media, url, blob, res.headers.get('content-type') || blob.type);
    return true;
  } catch (err) {
    if (isAbort(err) || isQuotaError(err)) throw err;
    return false;
  }
}

/** Save the Bangla/Latin font files once a month; failures are harmless (system fonts take over). */
async function cacheFonts(signal: AbortSignal): Promise<void> {
  try {
    const last = Number(localStorage.getItem(OFFLINE_STORAGE_KEYS.fontsCachedAt) || 0);
    if (Date.now() - last < FONT_REFRESH_AFTER_MS) return;

    const cssRes = await fetch(GOOGLE_FONTS_CSS, { signal, mode: 'cors' });
    if (!cssRes.ok) return;
    const css = await cssRes.text();
    const cache = await caches.open(OFFLINE_CACHES.fonts);
    await cache.put(GOOGLE_FONTS_CSS, new Response(css, { headers: { 'Content-Type': 'text/css; charset=utf-8' } }));

    // Keep only the Bengali and basic Latin subsets that the pages actually use.
    const blocks = css.split('@font-face').slice(1);
    const urls = new Set<string>();
    for (const block of blocks) {
      const range = /unicode-range:\s*([^;]+);/.exec(block)?.[1] || '';
      const wanted = /U\+0980|U\+0000-00FF/i.test(range) || range === '';
      const src = /url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/.exec(block)?.[1];
      if (wanted && src) urls.add(src);
    }
    for (const url of urls) {
      if (await cache.match(url)) continue;
      const res = await fetch(url, { signal, mode: 'cors' });
      if (res.ok) await cache.put(url, res);
    }
    localStorage.setItem(OFFLINE_STORAGE_KEYS.fontsCachedAt, String(Date.now()));
  } catch (err) {
    if (isAbort(err)) throw err;
  }
}

/** Download one audio file with byte progress; resolves to its size. */
async function fetchAudio(
  signal: AbortSignal,
  url: string,
  onBytes: (received: number, total: number) => void,
): Promise<number> {
  const cache = await caches.open(OFFLINE_CACHES.audio);
  const existing = await cache.match(url, { ignoreSearch: true, ignoreVary: true });
  if (existing) {
    const size = Number(existing.headers.get('Content-Length')) || (await existing.clone().blob()).size;
    onBytes(size, size);
    return size;
  }

  const res = await fetch(url, { signal, cache: 'no-store' });
  if (!res.ok || !res.body) {
    throw new OfflineDownloadError(`অডিও ডাউনলোড করা যায়নি (${res.status})`);
  }
  const total = Number(res.headers.get('Content-Length')) || 0;
  const reader = res.body.getReader();
  const parts: BlobPart[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      parts.push(value);
      received += value.byteLength;
      onBytes(received, total);
    }
  }
  if (total && received < total) {
    throw new OfflineDownloadError('অডিও ডাউনলোড মাঝপথে থেমে গেছে। আবার চেষ্টা করো।');
  }
  const type = res.headers.get('Content-Type') || 'audio/mp4';
  const blob = new Blob(parts, { type });
  await putIn(OFFLINE_CACHES.audio, url, blob, type);
  return blob.size;
}

// ---------------------------------------------------------------------------
// Public actions
// ---------------------------------------------------------------------------

const controllers = new Map<string, AbortController>();
let queue: Promise<unknown> = Promise.resolve();

/** Run jobs one after another so two downloads never fight over bandwidth. */
function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.catch(() => undefined);
  return run;
}

export function isBusy(slug: string): boolean {
  return Boolean(getOfflineState().jobs[slug]);
}

export function cancelDownload(slug: string) {
  controllers.get(slug)?.abort();
}

export interface IDownloadOptions {
  includeAudio: boolean;
  /** Background refresh: no error is left on screen if it fails. */
  silent?: boolean;
}

export async function downloadSubject(slug: string, opts: IDownloadOptions): Promise<IOfflineSubjectRecord> {
  if (!isOfflineSupported()) {
    throw new OfflineDownloadError('এই ব্রাউজারে অফলাইন সুবিধা নেই। Chrome (Android) বা Safari (iPhone) ব্যবহার করো।');
  }
  if (isBusy(slug)) throw new OfflineDownloadError('এই বিষয়ের ডাউনলোড ইতিমধ্যে চলছে।');

  setJob(slug, { kind: 'download', phase: 'অপেক্ষমাণ…', done: 0, total: 1, silent: Boolean(opts.silent) });

  return enqueue(async () => {
    if (navigator.onLine === false) {
      setJob(slug, null);
      throw new OfflineDownloadError('ডাউনলোডের জন্য ইন্টারনেট সংযোগ দরকার।');
    }
    const controller = new AbortController();
    controllers.set(slug, controller);
    const ctx: IDownloadCtx = { signal: controller.signal, bytes: 0, staticPaths: new Set() };
    const previous = getRecord(slug);

    try {
      await requestPersistentStorage();

      // 1) Subject, its lists and the shared pages' data.
      patchJob(slug, { phase: 'বিষয়ের তথ্য আনা হচ্ছে…' });
      const subject = await fetchApi<ISubject>(ctx, `/subjects/${slug}`);
      const semester = typeof subject.semesterId === 'object' ? (subject.semesterId as ISemester) : null;
      const semSlug = semester?.slug || '6th-semester';

      const [chapters, practicals] = await Promise.all([
        fetchApi<IChapter[]>(ctx, `/chapters?subjectSlug=${slug}`),
        fetchApi<IPractical[]>(ctx, `/practicals?subjectSlug=${slug}`),
        fetchApi(ctx, `/notes?subjectSlug=${slug}&scope=subject`),
      ]);
      // Shared by every subject: home, semester page, login state.
      await Promise.all([
        fetchApi(ctx, '/semesters'),
        fetchApi(ctx, `/semesters/${semSlug}`),
        fetchApi(ctx, `/subjects?semesterSlug=${semSlug}`),
        fetchApi(ctx, `/notes?semesterSlug=${semSlug}&scope=global`),
        fetchApi(ctx, '/auth/me').catch(() => undefined),
      ]);

      const ownApi = [
        `/subjects/${slug}`,
        `/chapters?subjectSlug=${slug}`,
        `/practicals?subjectSlug=${slug}`,
        `/notes?subjectSlug=${slug}&scope=subject`,
      ];
      const loggedIn = Boolean(getStoredToken());
      const ownPages = [`/subject/${slug}`, `/subject/${slug}/practicals`];
      const sharedPages = ['/', `/semester/${semSlug}`, '/downloads'];
      const media: string[] = [];
      let questionCount = 0;

      const total =
        chapters.length + practicals.length + ownPages.length + sharedPages.length + chapters.length + practicals.length + 1;
      let done = 0;
      const step = (phase?: string) => {
        done += 1;
        patchJob(slug, { done, total: Math.max(total, done), ...(phase ? { phase } : {}) });
      };
      patchJob(slug, { total, done });

      // 2) Every chapter with its questions (and saved progress if logged in).
      for (const ch of chapters) {
        patchJob(slug, { phase: `অধ্যায় ${ch.chapterNumber} ডাউনলোড হচ্ছে…` });
        const chPath = `/chapters/subject/${slug}/${ch.chapterNumber}`;
        const data = await fetchApi<{ questions: IQuestion[] }>(ctx, chPath);
        questionCount += data.questions?.length || 0;
        ownApi.push(chPath);
        if (loggedIn) {
          const progPath = `/progress?chapterId=${ch._id}`;
          await fetchApi(ctx, progPath).catch(() => undefined);
          ownApi.push(progPath);
        }
        ownPages.push(`/subject/${slug}/chapter/${ch.chapterNumber}`);
        step();
      }

      // 3) Practicals and their photos.
      for (const pr of practicals) {
        patchJob(slug, { phase: `প্র্যাকটিক্যাল ${pr.indexNumber} ডাউনলোড হচ্ছে…` });
        const prPath = `/practicals/${pr._id}`;
        const detail = await fetchApi<IPractical>(ctx, prPath);
        ownApi.push(prPath);
        ownPages.push(`/subject/${slug}/practicals/${pr._id}`);
        for (const img of detail.images || []) {
          const url = resolveBackendUrl(img.url);
          if (await fetchMedia(ctx, url)) media.push(url);
        }
        step();
      }

      // 4) The pages themselves.
      patchJob(slug, { phase: 'পেজগুলো সংরক্ষণ হচ্ছে…' });
      const pageKeys: string[] = [];
      for (const p of [...sharedPages, ...ownPages]) {
        const key = await fetchPage(ctx, p);
        if (ownPages.includes(p)) pageKeys.push(key);
        step();
      }

      // 5) Build files the pages need, then fonts.
      patchJob(slug, { phase: 'অ্যাপের ফাইল যাচাই হচ্ছে…' });
      await ensureStaticFiles(ctx, () => undefined);
      await cacheFonts(controller.signal);
      step();

      // 6) Optional audio.
      const audioUrls = chapters.filter((c) => c.audioUrl).map((c) => resolveBackendUrl(c.audioUrl));
      const savedAudio: string[] = [];
      let audioBytes = 0;
      if (opts.includeAudio) {
        for (let i = 0; i < audioUrls.length; i += 1) {
          patchJob(slug, { phase: `অডিও ${i + 1}/${audioUrls.length} ডাউনলোড হচ্ছে…`, bytesDone: 0, bytesTotal: 0 });
          audioBytes += await fetchAudio(controller.signal, audioUrls[i], (r, t) =>
            patchJob(slug, { bytesDone: r, bytesTotal: t }),
          );
          savedAudio.push(audioUrls[i]);
        }
      } else if (previous?.audio?.length) {
        // Audio was saved before but is not wanted now: free the space.
        const cache = await caches.open(OFFLINE_CACHES.audio);
        await Promise.all(previous.audio.map((u) => cache.delete(u, { ignoreSearch: true })));
      }

      // Remove saved pages/data of chapters or practicals that no longer exist.
      if (previous) {
        const stalePages = previous.pages.filter((k) => !pageKeys.includes(k));
        const staleApi = previous.api.filter((p) => !ownApi.includes(p));
        const pagesCache = await caches.open(OFFLINE_CACHES.pages);
        const apiCache = await caches.open(OFFLINE_CACHES.api);
        await Promise.all([
          ...stalePages.map((k) => pagesCache.delete(k)),
          ...staleApi.map((p) => apiCache.delete(`${API_BASE_URL}${p}`)),
        ]);
      }

      const record: IOfflineSubjectRecord = {
        slug,
        name: subject.name,
        englishName: subject.englishName,
        code: subject.code,
        semesterSlug: semSlug,
        chapterCount: chapters.length,
        questionCount,
        pages: pageKeys,
        api: ownApi,
        media,
        audio: savedAudio,
        audioAvailable: audioUrls.length,
        includeAudio: opts.includeAudio,
        bytes: ctx.bytes,
        audioBytes,
        savedAt: new Date().toISOString(),
        status: 'complete',
      };
      saveRecord(record);
      setJob(slug, null);
      return record;
    } catch (err) {
      let message: string;
      if (isAbort(err)) message = 'ডাউনলোড বাতিল করা হয়েছে।';
      else if (isQuotaError(err)) message = 'ফোনে জায়গা কম। কিছু ফাইল মুছে বা অডিও ছাড়া আবার চেষ্টা করো।';
      else if (err instanceof OfflineDownloadError) message = err.message;
      else message = 'ডাউনলোড সম্পূর্ণ হয়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করো।';

      // A failed refresh leaves the older saved copy untouched and usable;
      // background refreshes fail quietly and are retried on the next visit.
      setJob(
        slug,
        opts.silent ? null : { kind: 'download', phase: message, done: 0, total: 1, silent: false, error: message },
      );
      throw new OfflineDownloadError(message);
    } finally {
      controllers.delete(slug);
    }
  });
}

/** Forget a finished/failed job message (the "✕" on an error). */
export function clearJob(slug: string) {
  const job = getOfflineState().jobs[slug];
  if (job?.error) setJob(slug, null);
}

/** Delete everything saved for a subject. Shared pages (home, semester) stay. */
export async function removeSubject(slug: string): Promise<void> {
  const rec = getRecord(slug);
  if (!rec) return;
  cancelDownload(slug);
  setJob(slug, { kind: 'remove', phase: 'মুছে ফেলা হচ্ছে…', done: 0, total: 1, silent: false });
  try {
    const [pages, api, media, audio] = await Promise.all([
      caches.open(OFFLINE_CACHES.pages),
      caches.open(OFFLINE_CACHES.api),
      caches.open(OFFLINE_CACHES.media),
      caches.open(OFFLINE_CACHES.audio),
    ]);
    await Promise.all([
      ...rec.pages.map((k) => pages.delete(k)),
      ...rec.api.map((p) => api.delete(`${API_BASE_URL}${p}`)),
      ...rec.media.map((u) => media.delete(u)),
      ...rec.audio.map((u) => audio.delete(u, { ignoreSearch: true })),
    ]);
  } finally {
    deleteRecord(slug);
    setJob(slug, null);
  }
}

/** Delete only the audio of a subject. */
export async function removeSubjectAudio(slug: string): Promise<void> {
  const rec = getRecord(slug);
  if (!rec || rec.audio.length === 0) return;
  setJob(slug, { kind: 'audio-remove', phase: 'অডিও মুছে ফেলা হচ্ছে…', done: 0, total: 1, silent: false });
  try {
    const cache = await caches.open(OFFLINE_CACHES.audio);
    await Promise.all(rec.audio.map((u) => cache.delete(u, { ignoreSearch: true })));
    saveRecord({ ...rec, audio: [], audioBytes: 0, includeAudio: false });
  } finally {
    setJob(slug, null);
  }
}

/**
 * Check that what the list says is saved is really still on the device
 * (iPhone may clear website data when storage is very low).
 */
export async function verifyDownloads(): Promise<void> {
  if (!isOfflineSupported()) return;
  const { subjects } = getOfflineState().registry;
  const pages = await caches.open(OFFLINE_CACHES.pages);
  for (const rec of Object.values(subjects)) {
    if (getOfflineState().jobs[rec.slug]) continue;
    const subjectPage = pageCacheKey(`/subject/${rec.slug}`, window.location.origin);
    const ok = Boolean(await pages.match(subjectPage, { ignoreVary: true }));
    setRecordStatus(rec.slug, ok ? 'complete' : 'missing');
  }
}

/** Refresh saved subjects older than a few hours, one by one, quietly. */
export async function refreshStaleDownloads(): Promise<void> {
  if (!isOfflineSupported() || navigator.onLine === false) return;

  // Only one tab at a time.
  const now = Date.now();
  const lock = Number(localStorage.getItem(OFFLINE_STORAGE_KEYS.refreshLock) || 0);
  if (now - lock < 10 * 60 * 1000) return;
  localStorage.setItem(OFFLINE_STORAGE_KEYS.refreshLock, String(now));

  try {
    const records = Object.values(getOfflineState().registry.subjects);
    for (const rec of records) {
      const age = now - new Date(rec.savedAt).getTime();
      if (rec.status === 'complete' && age < AUTO_REFRESH_AFTER_MS) continue;
      if (isBusy(rec.slug) || !isOnlineNow()) continue;
      try {
        await downloadSubject(rec.slug, { includeAudio: rec.includeAudio, silent: true });
      } catch {
        // Try again next time the app opens online.
      }
    }
  } finally {
    localStorage.removeItem(OFFLINE_STORAGE_KEYS.refreshLock);
  }
}

/** Remove the logged-in user's saved private data (login state, progress). */
export async function clearUserOfflineData(): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const api = await caches.open(OFFLINE_CACHES.api);
    for (const req of await api.keys()) {
      const { pathname } = new URL(req.url);
      if (pathname.endsWith('/auth/me') || pathname.endsWith('/progress')) await api.delete(req);
    }
  } catch {
    // Nothing saved or storage blocked.
  }
}
