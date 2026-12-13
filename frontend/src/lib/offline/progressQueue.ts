'use client';

/**
 * Offline queue for study-progress marks ("পড়া শেষ" / "রিভিশন দরকার").
 *
 * When a mark can't reach the server it is kept in localStorage, shown on the
 * chapter page as if it was saved, and sent automatically the next time the
 * app is online. Only the latest mark per question is kept. Marks belong to
 * the user who made them and are dropped on logout or user switch.
 */
import { apiFetch, isOfflineError } from '@/lib/api';
import type { TProgressStatus } from '@/types';
import { OFFLINE_STORAGE_KEYS } from './constants';

interface IQueuedMark {
  status: TProgressStatus;
  userId: string;
  at: number;
}

type TQueue = Record<string, IQueuedMark>;

function read(): TQueue {
  try {
    const raw = localStorage.getItem(OFFLINE_STORAGE_KEYS.progressQueue);
    const parsed = raw ? (JSON.parse(raw) as TQueue) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function write(queue: TQueue) {
  try {
    if (Object.keys(queue).length === 0) localStorage.removeItem(OFFLINE_STORAGE_KEYS.progressQueue);
    else localStorage.setItem(OFFLINE_STORAGE_KEYS.progressQueue, JSON.stringify(queue));
  } catch {
    // Storage blocked: the mark simply isn't kept.
  }
}

export function queueProgressMark(questionId: string, status: TProgressStatus, userId: string) {
  const queue = read();
  queue[questionId] = { status, userId, at: Date.now() };
  write(queue);
}

export function pendingProgressCount(userId?: string): number {
  return Object.values(read()).filter((m) => !userId || m.userId === userId).length;
}

/** Overlay not-yet-synced marks on top of statuses loaded from the server/cache. */
export function applyQueuedMarks(
  map: Record<string, TProgressStatus>,
  userId: string,
): Record<string, TProgressStatus> {
  const queue = read();
  const next = { ...map };
  for (const [questionId, mark] of Object.entries(queue)) {
    if (mark.userId === userId) next[questionId] = mark.status;
  }
  return next;
}

export function clearProgressQueue() {
  write({});
}

let flushing: Promise<number> | null = null;

/**
 * Send queued marks for `userId`. Resolves to how many were synced.
 * Marks of other users are discarded; marks the server rejects (e.g. the
 * question was deleted) are dropped; network failures stay queued.
 */
export function flushProgressQueue(userId: string): Promise<number> {
  if (flushing) return flushing;
  flushing = (async () => {
    let synced = 0;
    const snapshot = read();
    for (const [questionId, mark] of Object.entries(snapshot)) {
      if (mark.userId !== userId) {
        removeIfUnchanged(questionId, mark.at);
        continue;
      }
      try {
        await apiFetch(`/progress/${questionId}`, {
          method: 'PUT',
          body: JSON.stringify({ status: mark.status }),
        });
        synced += 1;
        removeIfUnchanged(questionId, mark.at);
      } catch (err) {
        if (isOfflineError(err)) break; // still offline: keep everything for later
        removeIfUnchanged(questionId, mark.at); // rejected by the server: drop it
      }
    }
    return synced;
  })().finally(() => {
    flushing = null;
  });
  return flushing;
}

/** Remove a mark unless the student changed it again while it was being sent. */
function removeIfUnchanged(questionId: string, at: number) {
  const queue = read();
  if (queue[questionId] && queue[questionId].at === at) {
    delete queue[questionId];
    write(queue);
  }
}
