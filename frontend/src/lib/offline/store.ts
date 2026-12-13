'use client';

/**
 * Tiny external store for the offline feature.
 *
 * Download jobs keep running while the student moves between pages (the app is
 * a single-page app), so their progress lives here instead of in component
 * state. Components read it with `useOfflineState()`.
 */
import { useSyncExternalStore } from 'react';
import { OFFLINE_STORAGE_KEYS } from './constants';

export type TOfflineRecordStatus = 'complete' | 'partial' | 'missing';

export interface IOfflineSubjectRecord {
  slug: string;
  name: string;
  englishName: string;
  code: string;
  semesterSlug: string;
  chapterCount: number;
  questionCount: number;
  /** Page cache keys that belong only to this subject. */
  pages: string[];
  /** API URLs that belong only to this subject. */
  api: string[];
  /** Upload URLs (practical photos) saved for this subject. */
  media: string[];
  /** Audio URLs saved for this subject. */
  audio: string[];
  /** Chapters of this subject that have an audio lecture. */
  audioAvailable: number;
  includeAudio: boolean;
  /** Approximate stored size of text, pages and photos (bytes). */
  bytes: number;
  /** Stored size of audio (bytes). */
  audioBytes: number;
  savedAt: string;
  status: TOfflineRecordStatus;
}

export interface IOfflineRegistry {
  version: 1;
  subjects: Record<string, IOfflineSubjectRecord>;
}

export type TOfflineJobKind = 'download' | 'remove' | 'audio-remove';

export interface IOfflineJob {
  kind: TOfflineJobKind;
  /** Short Bangla label of the current step. */
  phase: string;
  done: number;
  total: number;
  /** Set while downloading audio: bytes received / expected. */
  bytesDone?: number;
  bytesTotal?: number;
  /** Silent background refresh (no toast, smaller UI). */
  silent: boolean;
  error?: string;
}

export interface IOfflineState {
  registry: IOfflineRegistry;
  jobs: Record<string, IOfflineJob>;
}

const EMPTY_REGISTRY: IOfflineRegistry = { version: 1, subjects: {} };
const SERVER_STATE: IOfflineState = { registry: EMPTY_REGISTRY, jobs: {} };

let state: IOfflineState = SERVER_STATE;
let loaded = false;
const listeners = new Set<() => void>();

function readRegistry(): IOfflineRegistry {
  try {
    const raw = localStorage.getItem(OFFLINE_STORAGE_KEYS.registry);
    if (!raw) return EMPTY_REGISTRY;
    const parsed = JSON.parse(raw) as IOfflineRegistry;
    if (parsed && parsed.version === 1 && parsed.subjects && typeof parsed.subjects === 'object') {
      return parsed;
    }
  } catch {
    // Corrupt value: start fresh.
  }
  return EMPTY_REGISTRY;
}

function ensureLoaded() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  state = { registry: readRegistry(), jobs: {} };
  // Another tab changed the list of downloads.
  window.addEventListener('storage', (e) => {
    if (e.key === OFFLINE_STORAGE_KEYS.registry) {
      state = { ...state, registry: readRegistry() };
      emit();
    }
  });
}

function emit() {
  listeners.forEach((l) => l());
}

export function getOfflineState(): IOfflineState {
  ensureLoaded();
  return state;
}

export function subscribeOffline(listener: () => void): () => void {
  ensureLoaded();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useOfflineState(): IOfflineState {
  return useSyncExternalStore(subscribeOffline, getOfflineState, () => SERVER_STATE);
}

export function getRecord(slug: string): IOfflineSubjectRecord | undefined {
  return getOfflineState().registry.subjects[slug];
}

function writeRegistry(registry: IOfflineRegistry) {
  try {
    localStorage.setItem(OFFLINE_STORAGE_KEYS.registry, JSON.stringify(registry));
  } catch {
    // localStorage full or blocked: the in-memory copy still drives the UI.
  }
  state = { ...state, registry };
  emit();
}

export function saveRecord(record: IOfflineSubjectRecord) {
  const registry = getOfflineState().registry;
  writeRegistry({ ...registry, subjects: { ...registry.subjects, [record.slug]: record } });
}

export function deleteRecord(slug: string) {
  const registry = getOfflineState().registry;
  const subjects = { ...registry.subjects };
  delete subjects[slug];
  writeRegistry({ ...registry, subjects });
}

export function setRecordStatus(slug: string, status: TOfflineRecordStatus) {
  const rec = getRecord(slug);
  if (rec && rec.status !== status) saveRecord({ ...rec, status });
}

export function setJob(slug: string, job: IOfflineJob | null) {
  const jobs = { ...getOfflineState().jobs };
  if (job) jobs[slug] = job;
  else delete jobs[slug];
  state = { ...state, jobs };
  emit();
}

export function patchJob(slug: string, patch: Partial<IOfflineJob>) {
  const current = getOfflineState().jobs[slug];
  if (!current) return;
  setJob(slug, { ...current, ...patch });
}
