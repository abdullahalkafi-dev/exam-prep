'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiFetch, setStoredToken } from '@/lib/api';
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
        if (active) setUser(res.user);
      } catch {
        if (active) setUser(null);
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
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } catch {
      // Ignore network failure on logout
    }
    setStoredToken(null);
    setUser(null);
    notify('লগআউট সম্পন্ন হয়েছে');
  }, [notify]);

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
