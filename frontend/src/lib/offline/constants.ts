/**
 * Shared names for the offline (PWA) layer.
 *
 * This file is imported by BOTH the service worker (src/app/sw.ts) and the
 * browser code (download manager, banners). Keep it free of DOM / React code.
 *
 * Bump a cache version only when the stored format changes; the service
 * worker deletes any `examprep-*` cache that is not listed here on activate.
 */
export const OFFLINE_CACHES = {
  /** Full HTML documents of pages, keyed by origin + pathname (no query). */
  pages: 'examprep-pages-v1',
  /** JSON responses of GET /api/v1/... keyed by full URL. */
  api: 'examprep-api-v1',
  /** Images and other small files from /uploads (practical photos, etc.). */
  media: 'examprep-media-v1',
  /** Chapter audio files the user chose to download (large, opt-in). */
  audio: 'examprep-audio-v1',
  /**
   * /_next/static files that are no longer in the current precache manifest
   * but are still referenced by saved pages from an older build.
   */
  static: 'examprep-static-v1',
  /** Google Fonts CSS and font files. */
  fonts: 'examprep-fonts-v1',
  /** Small bookkeeping values used by the service worker itself. */
  meta: 'examprep-meta-v1',
} as const;

export const OFFLINE_CACHE_NAMES: string[] = Object.values(OFFLINE_CACHES);

/** Key in the meta cache that stores which build the saved pages belong to. */
export const META_PAGES_VERSION_KEY = '/__examprep__/pages-version';

/** Static fallback document shown when a page was never saved. */
export const OFFLINE_FALLBACK_URL = '/offline.html';

/** Response header set by the service worker when it answered from cache. */
export const HEADER_FROM_CACHE = 'X-Examprep-From-Cache';
/** Response header set on the synthetic 503 JSON reply ("not downloaded"). */
export const HEADER_OFFLINE_MISS = 'X-Examprep-Offline-Miss';

/** Request header set by the in-app downloader: SW must use the network, not a saved copy. */
export const HEADER_DOWNLOAD = 'X-Examprep-Download';

/** Messages exchanged between pages and the service worker. */
export const SW_MESSAGES = {
  /** Page → SW: make sure saved pages match the current build. */
  syncPages: 'EXAMPREP_SYNC_PAGES',
  /** SW → page: saved pages were refreshed for a new build. */
  pagesSynced: 'EXAMPREP_PAGES_SYNCED',
} as const;

/** localStorage keys used by the offline layer (browser side only). */
export const OFFLINE_STORAGE_KEYS = {
  registry: 'examprep_offline_registry',
  progressQueue: 'examprep_progress_queue',
  userCache: 'examprep_user_cache',
  fontsCachedAt: 'examprep_fonts_cached_at',
  installTipDismissed: 'examprep_install_tip_dismissed',
  refreshLock: 'examprep_offline_refresh_lock',
} as const;

/** Normalise a same-origin page URL to the key used in the pages cache. */
export function pageCacheKey(input: string | URL, origin: string): string {
  const url = new URL(input.toString(), origin);
  let path = url.pathname;
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return `${url.origin}${path}`;
}

/**
 * Pull every /_next/static/... file referenced by a saved HTML document.
 * Next writes chunk paths both as normal attributes ("/_next/static/...") and
 * inside the inline flight data ("static/chunks/..."), so both forms are read.
 */
export function extractStaticAssetPaths(html: string): string[] {
  const found = new Set<string>();
  const re = /(?:\/_next\/)?(static\/(?:chunks|css|media)\/[A-Za-z0-9_\-./~%[\]@]+?\.(?:js|css|woff2?|ttf|otf|png|jpe?g|svg|webp|avif|gif|ico))/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    found.add(`/_next/${m[1]}`);
  }
  return [...found];
}
