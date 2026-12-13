import { HEADER_FROM_CACHE, HEADER_OFFLINE_MISS } from '@/lib/offline/constants';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export const BACKEND_ORIGIN =
  process.env.NEXT_PUBLIC_BACKEND_ORIGIN || 'http://localhost:5000';

export function resolveBackendUrl(pathOrUrl?: string): string {
  if (!pathOrUrl) return '';
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  return `${BACKEND_ORIGIN}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('examprep_token');
}

export function setStoredToken(token: string | null): void {
  if (typeof window === 'undefined') return;
  if (token) {
    localStorage.setItem('examprep_token', token);
  } else {
    localStorage.removeItem('examprep_token');
  }
}

/**
 * Thrown when a request could not reach the server (no internet, very weak
 * signal, or the data was never downloaded for offline use). Pages can check
 * `isOfflineError(err)` to show a friendlier message or queue the action.
 */
export class OfflineError extends Error {
  readonly offline = true;
  constructor(message: string) {
    super(message);
    this.name = 'OfflineError';
  }
}

export function isOfflineError(err: unknown): err is OfflineError {
  return err instanceof OfflineError || (typeof err === 'object' && err !== null && (err as { offline?: boolean }).offline === true);
}

export const OFFLINE_WRITE_MESSAGE =
  'ইন্টারনেট সংযোগ নেই। অফলাইনে শুধু পড়া যায়; এই কাজটি অনলাইনে এসে আবার করো।';
const NETWORK_FAIL_MESSAGE =
  'সার্ভারে পৌঁছানো যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করো।';

/** Fired on window when an API answer came from the saved offline copy. */
export const OFFLINE_DATA_EVENT = 'examprep:offline-data';

interface ApiEnvelope<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getStoredToken();
  const isFormData = options.body instanceof FormData;
  const method = (options.method || 'GET').toUpperCase();

  // Edits can't be saved offline; fail fast with a clear message instead of
  // waiting for a network timeout.
  if (method !== 'GET' && typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new OfflineError(OFFLINE_WRITE_MESSAGE);
  }

  const headers = new Headers(options.headers || {});
  if (!isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
      credentials: 'include',
      cache: 'no-store',
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    throw new OfflineError(method === 'GET' ? NETWORK_FAIL_MESSAGE : OFFLINE_WRITE_MESSAGE);
  }

  if (res.headers.get(HEADER_FROM_CACHE) === '1' && typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OFFLINE_DATA_EVENT));
  }

  let json: (ApiEnvelope<T> & { message?: string }) | null = null;
  try {
    json = (await res.json()) as ApiEnvelope<T> & { message?: string };
  } catch {
    json = null;
  }

  if (res.headers.get(HEADER_OFFLINE_MISS) === '1') {
    throw new OfflineError(json?.message || NETWORK_FAIL_MESSAGE);
  }
  if (!json) {
    throw new Error(`সার্ভার থেকে সঠিক উত্তর পাওয়া যায়নি (${res.status})`);
  }
  if (!res.ok || !json.success) {
    throw new Error(json.message || `Request failed (${res.status})`);
  }
  return json.data;
}
