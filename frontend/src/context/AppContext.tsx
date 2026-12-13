'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiFetch, isOfflineError, setStoredToken } from '@/lib/api';
import { OFFLINE_STORAGE_KEYS } from '@/lib/offline/constants';
import { clearUserOfflineData } from '@/lib/offline/downloads';
import {
  clearProgressQueue,
  flushProgressQueue,
  pendingProgressCount,
} from '@/lib/offline/progressQueue';
import { IAuthUser } from '@/types';

export type TBanglaFontKey = 'noto-serif' | 'hind-siliguri' | 'noto-sans';

interface IAppContextValue {
  user: IAuthUser | null;
  authLoading: boolean;
  isSuperAdmin: boolean;
  theme: 'light' | 'dark';
  readingMode: boolean;
  banglaFont: TBanglaFontKey;
  loginModalOpen: boolean;
  setLoginModalOpen: (open: boolean) => void;
  toggleTheme: () => void;
  toggleReadingMode: () => void;
  setBanglaFont: (font: TBanglaFontKey) => void;
  login: (username: string, password: string) => Promise<IAuthUser>;
  logout: () => Promise<void>;
  notify: (msg: string) => void;
}

const AppContext = createContext<IAppContextValue | undefined>(undefined);

/** Remember who is logged in so the app still knows it offline. */
function readCachedUser(): IAuthUser | null {
  try {
    const raw = localStorage.getItem(OFFLINE_STORAGE_KEYS.userCache);
    return raw ? (JSON.parse(raw) as IAuthUser) : null;
  } catch {
    return null;
  }
}

function writeCachedUser(user: IAuthUser | null) {
  try {
    if (user) localStorage.setItem(OFFLINE_STORAGE_KEYS.userCache, JSON.stringify(user));
    else localStorage.removeItem(OFFLINE_STORAGE_KEYS.userCache);
  } catch {
    // Storage blocked: nothing to remember.
  }
}

const FONT_CSS_VARS: Record<TBanglaFontKey, string> = {
  'noto-serif': 'var(--font-noto-serif-bengali), serif',
  'hind-siliguri': 'var(--font-hind-siliguri), sans-serif',
  'noto-sans': 'var(--font-noto-sans-bengali), sans-serif',
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<IAuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [readingMode, setReadingMode] = useState(false);
  const [banglaFont, setBanglaFontState] = useState<TBanglaFontKey>('noto-serif');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('examprep_theme') as 'light' | 'dark' | null;
    if (savedTheme === 'dark') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }
    const savedFont = localStorage.getItem('examprep_font') as TBanglaFontKey | null;
    if (savedFont && FONT_CSS_VARS[savedFont]) {
      setBanglaFontState(savedFont);
      document.documentElement.style.setProperty('--font-bangla', FONT_CSS_VARS[savedFont]);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await apiFetch<{ user: IAuthUser | null }>('/auth/me');
        if (active) {
          setUser(res.user);
          writeCachedUser(res.user);
        }
      } catch (err) {
        // Offline with no saved answer: keep the last known login (the token
        // is still stored), so progress marks can be queued for that user.
        if (active) setUser(isOfflineError(err) ? readCachedUser() : null);
      } finally {
        if (active) setAuthLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', next === 'dark');
      localStorage.setItem('examprep_theme', next);
      return next;
    });
  }, []);

  const toggleReadingMode = useCallback(() => {
    setReadingMode((prev) => {
      const next = !prev;
      document.documentElement.setAttribute('data-reading-mode', next ? 'true' : 'false');
      return next;
    });
  }, []);

  const setBanglaFont = useCallback((font: TBanglaFontKey) => {
    setBanglaFontState(font);
    document.documentElement.style.setProperty('--font-bangla', FONT_CSS_VARS[font]);
    localStorage.setItem('examprep_font', font);
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const data = await apiFetch<{ user: IAuthUser; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    setStoredToken(data.token);
    setUser(data.user);
    writeCachedUser(data.user);
    await clearUserOfflineData(); // drop the previous user's saved login/progress
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    // Send marks made offline first; warn before throwing unsynced ones away.
    if (user) {
      try {
        await flushProgressQueue(user._id);
      } catch {
        // Whatever is left is counted below.
      }
      const pending = pendingProgressCount(user._id);
      if (
        pending > 0 &&
        !window.confirm(
          `অফলাইনে দেওয়া ${pending}টি অগ্রগতি মার্ক এখনো সার্ভারে যায়নি। লগআউট করলে এগুলো মুছে যাবে। তবুও লগআউট করবে?`,
        )
      ) {
        return;
      }
    }
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } catch {
      // Ignore network failure on logout
    }
    setStoredToken(null);
    setUser(null);
    writeCachedUser(null);
    clearProgressQueue();
    await clearUserOfflineData();
    notify('লগআউট সম্পন্ন হয়েছে');
  }, [notify, user]);

  return (
    <AppContext.Provider
      value={{
        user,
        authLoading,
        isSuperAdmin: user?.role === 'super_admin',
        theme,
        readingMode,
        banglaFont,
        loginModalOpen,
        setLoginModalOpen,
        toggleTheme,
        toggleReadingMode,
        setBanglaFont,
        login,
        logout,
        notify,
      }}
    >
      {children}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg border border-border bg-[#1f2659] px-5 py-3 text-[15px] font-medium text-[#f5efe2] shadow-lg">
          {toastMsg}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
