/// <reference lib="webworker" />
/**
 * ExamPrep service worker (built by @serwist/next into public/sw.js).
 *
 * What it does:
 *  - Precaches every file of the current build (JS, CSS, public files such as
 *    the hand-drawn diagrams and offline.html) so the app shell always works.
 *  - Pages:  network first, saved copy when the network is down or too slow,
 *            otherwise the static offline.html page.
 *  - API:    network first for GET /api/v1/*, saved copy as fallback, and a
 *            JSON 503 answer ("not downloaded yet") when nothing is saved.
 *  - Next.js in-app navigation data (RSC) is never cached. When it fails the
 *    Next router falls back to a full page load, which the page route above
 *    can answer from the saved copy.
 *  - Audio:  served from the opt-in audio cache with HTTP Range support so
 *            seeking works offline; otherwise straight from the network.
 *  - After a new deploy, saved pages are re-downloaded so they point at the new
 *    build, and older build files are kept until no saved page needs them.
 */
import type { PrecacheEntry, SerwistGlobalConfig } from 'serwist';
import { Serwist } from 'serwist';
import {
  HEADER_FROM_CACHE,
  HEADER_OFFLINE_MISS,
  META_PAGES_VERSION_KEY,
  OFFLINE_CACHES,
  OFFLINE_CACHE_NAMES,
  OFFLINE_FALLBACK_URL,
  SW_MESSAGES,
  extractStaticAssetPaths,
  pageCacheKey,
} from '@/lib/offline/constants';

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: ServiceWorkerGlobalScope;

const manifest = self.__SW_MANIFEST ?? [];

/** Stable id of this build, derived from the precache manifest. */
const BUILD_VERSION = (() => {
  const text = JSON.stringify(manifest);
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16);
})();

/** Wait this long for the network before using a saved copy. */
const PAGE_TIMEOUT_MS = 4500;
const API_TIMEOUT_MS = 5000;
const RSC_TIMEOUT_MS = 6000;

const MATCH_OPTS: CacheQueryOptions = { ignoreVary: true };

/**
 * Origins that serve the API and /uploads. In production the site may run on
 * one domain (examprep.joura.info) while the API is configured on another
 * (exam.joura.info), so both the site's own origin and the configured ones
 * count. The NEXT_PUBLIC_* values are inlined at build time.
 */
const BACKEND_ORIGINS = new Set<string>([self.location.origin]);
for (const raw of [process.env.NEXT_PUBLIC_API_URL, process.env.NEXT_PUBLIC_BACKEND_ORIGIN]) {
  try {
    if (raw) BACKEND_ORIGINS.add(new URL(raw, self.location.origin).origin);
  } catch {
    // Not a URL: ignore.
  }
}

/**
 * The in-app downloader asks for fresh data with `cache: 'reload'` (a custom
 * header would need a CORS preflight on a cross-origin API).
 */
function isDownloadRequest(request: Request): boolean {
  return request.cache === 'reload';
}

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

function isSameOrigin(url: URL): boolean {
  return url.origin === self.location.origin;
}

function isBackend(url: URL): boolean {
  return BACKEND_ORIGINS.has(url.origin);
}

function isOffline(): boolean {
  return self.navigator.onLine === false;
}

/** Resolve with the response, or with `null` after `ms` (the fetch keeps going). */
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve(null), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}

/** Copy a response and add one header (used to mark "answered from cache"). */
async function withHeader(response: Response, name: string, value: string): Promise<Response> {
  const headers = new Headers(response.headers);
  headers.set(name, value);
  const body = await response.blob();
  return new Response(body, { status: response.status, statusText: response.statusText, headers });
}

async function putSafe(cacheName: string, key: string | Request, response: Response): Promise<void> {
  try {
    const cache = await caches.open(cacheName);
    await cache.put(key, response);
  } catch {
    // Quota exceeded or the body was already used: the live response still works.
  }
}

function isHtmlResponse(res: Response): boolean {
  return (res.headers.get('content-type') || '').includes('text/html');
}

function isRscRequest(request: Request, url: URL): boolean {
  return (
    request.headers.get('RSC') === '1' ||
    request.headers.has('Next-Router-State-Tree') ||
    url.searchParams.has('_rsc')
  );
}

async function offlineFallbackPage(): Promise<Response> {
  const precached = await serwist.matchPrecache(OFFLINE_FALLBACK_URL);
  if (precached) return precached;
  return new Response(
    '<!doctype html><meta charset="utf-8"><title>অফলাইন</title><p style="font-family:sans-serif;padding:2rem">ইন্টারনেট সংযোগ নেই এবং এই পেজটি ডাউনলোড করা নেই।</p>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
}

// ---------------------------------------------------------------------------
// Route handlers
// ---------------------------------------------------------------------------

/** Next.js RSC data for in-app navigation: network only, fail fast when offline. */
async function handleRsc(request: Request): Promise<Response> {
  if (isOffline()) return Response.error();
  try {
    const res = await withTimeout(fetch(request), RSC_TIMEOUT_MS);
    return res ?? Response.error();
  } catch {
    return Response.error();
  }
}

/** Full page loads: network first, saved page on failure, offline.html last. */
async function handlePage(request: Request, url: URL, event: ExtendableEvent): Promise<Response> {
  const key = pageCacheKey(url, self.location.origin);
  const cache = await caches.open(OFFLINE_CACHES.pages);
  const cached = await cache.match(key, MATCH_OPTS);

  const network = fetch(request).then(async (res) => {
    if (res.ok && res.type === 'basic' && isHtmlResponse(res)) {
      await putSafe(OFFLINE_CACHES.pages, key, res.clone());
    }
    return res;
  });
  // Keep the service worker alive until the background update is stored.
  event.waitUntil(network.then(() => undefined, () => undefined));

  if (isOffline()) {
    return cached ?? offlineFallbackPage();
  }

  try {
    // With a saved copy, don't keep a student waiting on a weak connection.
    const res = cached ? await withTimeout(network, PAGE_TIMEOUT_MS) : await network;
    if (!res) return cached!;
    // Server error (e.g. 502 while redeploying): prefer the saved copy.
    if (res.status >= 500 && cached) return cached;
    return res;
  } catch {
    return cached ?? offlineFallbackPage();
  }
}

function jsonOfflineMiss(): Response {
  const body = JSON.stringify({
    success: false,
    statusCode: 503,
    message:
      'ইন্টারনেট সংযোগ নেই, আর এই তথ্যটি এখনো অফলাইনের জন্য ডাউনলোড করা হয়নি। অনলাইনে এসে "অফলাইন ডাউনলোড" থেকে বিষয়টি ডাউনলোড করো।',
    data: null,
  });
  return new Response(body, {
    status: 503,
    headers: { 'Content-Type': 'application/json; charset=utf-8', [HEADER_OFFLINE_MISS]: '1' },
  });
}

/** GET /api/v1/*: network first, saved JSON on failure, JSON 503 when nothing saved. */
async function handleApi(request: Request, event: ExtendableEvent): Promise<Response> {
  // The downloader must get fresh data or a clear failure, never an old copy.
  if (isDownloadRequest(request)) {
    const res = await fetch(request);
    if (res.ok) await putSafe(OFFLINE_CACHES.api, request.url, res.clone());
    return res;
  }

  const cache = await caches.open(OFFLINE_CACHES.api);
  const cached = await cache.match(request.url, MATCH_OPTS);
  const fromCache = async () => (cached ? withHeader(cached, HEADER_FROM_CACHE, '1') : jsonOfflineMiss());

  if (isOffline()) return fromCache();

  const network = fetch(request).then(async (res) => {
    if (res.ok) await putSafe(OFFLINE_CACHES.api, request.url, res.clone());
    return res;
  });
  event.waitUntil(network.then(() => undefined, () => undefined));

  try {
    const res = cached ? await withTimeout(network, API_TIMEOUT_MS) : await network;
    if (!res) return fromCache();
    if (res.status >= 500 && cached) return fromCache();
    return res;
  } catch {
    return fromCache();
  }
}

/** Build a 206 answer for a Range request from a fully saved file. */
async function partialResponse(request: Request, full: Response): Promise<Response> {
  const range = request.headers.get('Range');
  const blob = await full.blob();
  const type = full.headers.get('Content-Type') || blob.type || 'application/octet-stream';
  const size = blob.size;

  if (!range) {
    return new Response(blob, {
      status: 200,
      headers: { 'Content-Type': type, 'Content-Length': String(size), 'Accept-Ranges': 'bytes' },
    });
  }

  const match = /bytes=(\d*)-(\d*)/.exec(range);
  let start = match && match[1] ? Number(match[1]) : NaN;
  let end = match && match[2] ? Number(match[2]) : NaN;
  if (Number.isNaN(start)) {
    // "bytes=-500" means the last 500 bytes.
    const suffix = Number.isNaN(end) ? size : end;
    start = Math.max(size - suffix, 0);
    end = size - 1;
  } else if (Number.isNaN(end) || end >= size) {
    end = size - 1;
  }

  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  }

  const slice = blob.slice(start, end + 1, type);
  return new Response(slice, {
    status: 206,
    headers: {
      'Content-Type': type,
      'Content-Length': String(slice.size),
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Accept-Ranges': 'bytes',
    },
  });
}

const AUDIO_VIDEO_RE = /\.(m4a|mp3|aac|ogg|oga|wav|webm|mp4|m4v|mov)$/i;

/** /uploads/*: audio/video from the opt-in cache with Range support; images cache-first. */
async function handleUploads(request: Request, url: URL): Promise<Response> {
  const isMedia =
    request.destination === 'audio' || request.destination === 'video' || AUDIO_VIDEO_RE.test(url.pathname);

  if (isMedia) {
    const audioCache = await caches.open(OFFLINE_CACHES.audio);
    const saved = await audioCache.match(url.origin + url.pathname, { ignoreSearch: true, ignoreVary: true });
    if (saved) return partialResponse(request, saved);
    // Not downloaded: stream straight from the server (Range header is kept).
    return fetch(request);
  }

  const mediaCache = await caches.open(OFFLINE_CACHES.media);
  const saved = await mediaCache.match(request.url, MATCH_OPTS);
  if (saved) return saved;
  const res = await fetch(request);
  if (res.ok && res.status === 200) await putSafe(OFFLINE_CACHES.media, request.url, res.clone());
  return res;
}

/** Build files that are not in the current precache (older builds): cache first. */
async function handleStatic(request: Request, url: URL): Promise<Response> {
  const cache = await caches.open(OFFLINE_CACHES.static);
  const key = url.origin + url.pathname;
  const saved = await cache.match(key, { ignoreSearch: true, ignoreVary: true });
  if (saved) return saved;
  const res = await fetch(request);
  if (res.ok && res.status === 200) await putSafe(OFFLINE_CACHES.static, key, res.clone());
  return res;
}

/** Google Fonts: CSS stale-while-revalidate, font files cache-first. */
async function handleFonts(request: Request, url: URL, event: ExtendableEvent): Promise<Response> {
  const cache = await caches.open(OFFLINE_CACHES.fonts);
  const saved = await cache.match(request.url, MATCH_OPTS);
  const isCss = url.hostname === 'fonts.googleapis.com';

  const network = fetch(request).then(async (res) => {
    if (res.ok || res.type === 'opaque') await putSafe(OFFLINE_CACHES.fonts, request.url, res.clone());
    return res;
  });

  if (saved) {
    if (isCss && !isOffline()) event.waitUntil(network.then(() => undefined, () => undefined));
    return saved;
  }
  return network;
}

// ---------------------------------------------------------------------------
// Keeping saved pages in step with new builds
// ---------------------------------------------------------------------------

async function findPrecacheCacheNames(): Promise<string[]> {
  const names = await caches.keys();
  return names.filter((n) => n.includes('precache'));
}

/**
 * Copy build files of the currently installed build into the long-lived static
 * cache before the new service worker removes them from the precache. Saved
 * pages that were not refreshed yet can then still load their scripts.
 */
async function archiveCurrentBuildFiles(): Promise<void> {
  const target = await caches.open(OFFLINE_CACHES.static);
  for (const name of await findPrecacheCacheNames()) {
    const source = await caches.open(name);
    for (const req of await source.keys()) {
      const url = new URL(req.url);
      if (!url.pathname.startsWith('/_next/static/')) continue;
      const key = url.origin + url.pathname;
      if (await target.match(key, { ignoreSearch: true })) continue;
      const res = await source.match(req);
      if (res) await putSafe(OFFLINE_CACHES.static, key, res);
    }
  }
}

/**
 * Delete archived build files that no saved page needs any more, and those the
 * current precache already holds (no point storing them twice).
 */
async function pruneStaticArchive(): Promise<void> {
  const precached = new Set(
    manifest.map((e) => new URL(typeof e === 'string' ? e : e.url, self.location.origin).pathname),
  );
  const keep = new Set<string>();
  const pages = await caches.open(OFFLINE_CACHES.pages);
  for (const req of await pages.keys()) {
    const res = await pages.match(req);
    if (!res) continue;
    const html = await res.text();
    for (const path of extractStaticAssetPaths(html)) keep.add(path);
  }
  const archive = await caches.open(OFFLINE_CACHES.static);
  for (const req of await archive.keys()) {
    const path = new URL(req.url).pathname;
    const neededBySavedPage = keep.has(path) || keep.has(decodeURIComponent(path));
    if (!neededBySavedPage || precached.has(path)) {
      await archive.delete(req);
    }
  }
}

let pageSyncRunning: Promise<void> | null = null;

/** Re-download saved pages once per build so they reference current files. */
async function syncSavedPages(): Promise<void> {
  if (pageSyncRunning) return pageSyncRunning;
  pageSyncRunning = (async () => {
    const meta = await caches.open(OFFLINE_CACHES.meta);
    const stored = await meta.match(META_PAGES_VERSION_KEY);
    const storedVersion = stored ? await stored.text() : '';
    if (storedVersion === BUILD_VERSION || isOffline()) return;

    const pages = await caches.open(OFFLINE_CACHES.pages);
    const keys = await pages.keys();
    let allOk = true;
    for (const req of keys) {
      try {
        const res = await fetch(req.url, { credentials: 'same-origin', cache: 'no-store' });
        if (res.ok && isHtmlResponse(res)) {
          await pages.put(req.url, res);
        } else if (res.status === 404) {
          await pages.delete(req); // the page no longer exists
        } else {
          allOk = false;
        }
      } catch {
        allOk = false; // keep the old copy; its build files stay archived
      }
    }

    if (allOk) {
      await meta.put(META_PAGES_VERSION_KEY, new Response(BUILD_VERSION));
    }
    await pruneStaticArchive();

    const clientsList = await self.clients.matchAll({ type: 'window' });
    for (const client of clientsList) {
      client.postMessage({ type: SW_MESSAGES.pagesSynced, version: BUILD_VERSION, complete: allOk });
    }
  })()
    .catch(() => undefined)
    .finally(() => {
      pageSyncRunning = null;
    });
  return pageSyncRunning;
}

// ---------------------------------------------------------------------------
// Serwist setup
// ---------------------------------------------------------------------------

const serwist = new Serwist({
  precacheEntries: manifest,
  precacheOptions: { cleanupOutdatedCaches: true, concurrency: 8 },
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: false,
  disableDevLogs: true,
  runtimeCaching: [
    {
      matcher: ({ request, url }) => isSameOrigin(url) && isRscRequest(request, url),
      handler: ({ request }) => handleRsc(request),
    },
    {
      matcher: ({ request, url }) =>
        request.mode === 'navigate' &&
        isSameOrigin(url) &&
        !url.pathname.startsWith('/api/') &&
        !url.pathname.startsWith('/uploads/'),
      handler: ({ request, url, event }) => handlePage(request, url, event),
    },
    {
      matcher: ({ url }) => isBackend(url) && url.pathname.startsWith('/api/'),
      handler: ({ request, event }) => handleApi(request, event),
    },
    {
      matcher: ({ url }) => isBackend(url) && url.pathname.startsWith('/uploads/'),
      handler: ({ request, url }) => handleUploads(request, url),
    },
    {
      matcher: ({ url }) => isSameOrigin(url) && url.pathname.startsWith('/_next/static/'),
      handler: ({ request, url }) => handleStatic(request, url),
    },
    {
      matcher: ({ url }) => url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com',
      handler: ({ request, url, event }) => handleFonts(request, url, event),
    },
  ],
});

// Runs before Serwist's own install handler finishes; nothing is deleted
// during install, so the previous build's files are still there to copy.
self.addEventListener('install', (event) => {
  event.waitUntil(archiveCurrentBuildFiles().catch(() => undefined));
});

self.addEventListener('activate', (event) => {
  // Remove caches from older versions of this offline layer.
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names
          .filter((n) => n.startsWith('examprep-') && !OFFLINE_CACHE_NAMES.includes(n))
          .map((n) => caches.delete(n)),
      ),
    ),
  );
});

self.addEventListener('message', (event) => {
  const data = event.data as { type?: string } | null;
  if (data?.type === SW_MESSAGES.syncPages) {
    event.waitUntil(syncSavedPages());
  }
});

serwist.addEventListeners();
