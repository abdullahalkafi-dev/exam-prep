'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ChevronDown,
  CloudDownload,
  CloudOff,
  LogIn,
  LogOut,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { TBanglaFontKey, useApp } from '@/context/AppContext';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useIsOnline } from '@/lib/offline/useNetworkStatus';

export function SiteHeader() {
  const isOnline = useIsOnline();
  const {
    user,
    isSuperAdmin,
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
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const loggedUser = await login(username.trim(), password);
      setLoginModalOpen(false);
      setUsername('');
      setPassword('');
      notify(`স্বাগতম, ${loggedUser.username}!`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'লগইন ব্যর্থ হয়েছে');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 shadow-sm">
        <div
          style={{
            backgroundColor: 'var(--header-bg)',
            borderBottom: '2px dashed rgba(246, 198, 79, 0.45)',
          }}
          className="text-[#f5efe2]"
        >
          <div className="mx-auto max-w-[1260px] px-4 sm:px-8 lg:px-10 py-2.5 sm:py-3 flex items-center justify-between gap-2">
            {/* Left Brand + Semester Link */}
            <div className="flex items-center gap-2 sm:gap-3 text-[15px] sm:text-base min-w-0">
              <Link
                href="/"
                className="group flex items-center gap-2 font-bold tracking-tight text-white transition shrink-0"
              >
                <BrandLogo size="sm" showWordmark variant="header" />
              </Link>
              <span className="text-[#9fb0e3] hidden sm:inline">›</span>
              <Link
                href="/semester/6th-semester"
                className="hidden sm:inline truncate text-[#f5efe2]/90 hover:text-[#f6c64f] transition"
              >
                ৬ষ্ঠ সেমিস্টার · CST
              </Link>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 text-[14px] sm:text-[15px] shrink-0">
              {/* Desktop Bangla Font Selector */}
              <div className="reading-hide relative hidden sm:inline-flex items-center shrink-0">
                <select
                  aria-label="বাংলা ফন্ট নির্বাচন"
                  value={banglaFont}
                  onChange={(e) => setBanglaFont(e.target.value as TBanglaFontKey)}
                  className="h-9 appearance-none whitespace-nowrap rounded-lg border border-white/20 bg-white/10 pl-3 pr-8 text-[14px] leading-none text-white outline-none cursor-pointer"
                >
                  <option value="noto-serif" className="text-black">Noto Serif Bengali</option>
                  <option value="hind-siliguri" className="text-black">Hind Siliguri</option>
                  <option value="noto-sans" className="text-black">Noto Sans Bengali</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-white/80" />
              </div>

              {/* Desktop Clean Reading Mode Toggle */}
              <button
                type="button"
                onClick={toggleReadingMode}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1 font-medium text-white hover:bg-white/20 transition"
                title="ক্লিন রিডিং মোড"
              >
                <BookOpen className="h-4 w-4" />
                <span className="hidden md:inline">
                  {readingMode ? 'স্বাভাবিক ভিউ' : 'ক্লিন রিডিং'}
                </span>
              </button>

              {/* Offline downloads (All sizes) */}
              <Link
                href="/downloads"
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border px-2.5 transition ${
                  isOnline
                    ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                    : 'border-[#f6c64f]/60 bg-[#f6c64f]/20 text-[#f6c64f]'
                }`}
                title={isOnline ? 'অফলাইন ডাউনলোড' : 'অফলাইন মোড — ডাউনলোড করা বিষয়'}
                aria-label="অফলাইন ডাউনলোড"
              >
                {isOnline ? <CloudDownload className="h-4 w-4" /> : <CloudOff className="h-4 w-4" />}
                <span className="hidden lg:inline">অফলাইন</span>
              </Link>

              {/* Theme Toggle (All sizes) */}
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 transition"
                title={theme === 'dark' ? 'লাইট পেপার মোড' : 'ডার্ক নাইট মোড'}
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-[#f6c64f]" />
                ) : (
                  <Moon className="h-4 w-4 text-[#f5efe2]" />
                )}
              </button>

              {/* Desktop Super Admin Link */}
              {isSuperAdmin && (
                <Link
                  href="/admin"
                  className="reading-hide hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#f6c64f]/50 bg-[#f6c64f]/15 px-3 py-1 font-semibold text-[#f6c64f] hover:bg-[#f6c64f]/25 transition"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span className="hidden md:inline">অ্যাডমিন</span>
                </Link>
              )}

              {/* Auth Button */}
              {user ? (
                <div className="flex items-center gap-1.5">
                  <span className="hidden md:inline rounded-lg bg-white/10 px-2.5 py-1 font-mono text-[13px] text-[#f6c64f]">
                    {user.username}
                  </span>
                  <button
                    type="button"
                    onClick={logout}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 sm:px-3 py-1 font-bold text-[#1f2659] hover:bg-[#f6c64f] transition"
                    title="লগআউট"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">লগআউট</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setLoginModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1 font-bold text-[#1f2659] hover:bg-[#f6c64f] transition"
                >
                  <LogIn className="h-4 w-4" />
                  <span>লগইন</span>
                </button>
              )}

              {/* Mobile Settings / Navigation Menu Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 transition"
                aria-label="মোবাইল মেনু"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Tray */}
          {mobileMenuOpen && (
            <div className="sm:hidden border-t border-white/15 px-4 py-3 space-y-3 bg-[#171d47]">
              <div className="flex items-center justify-between gap-2 text-[15px]">
                <Link
                  href="/semester/6th-semester"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-semibold text-[#f6c64f] underline"
                >
                  ৬ষ্ঠ সেমিস্টার · CST (সব বিষয়)
                </Link>
                {user && (
                  <span className="font-mono text-[13px] text-[#f5efe2]/85">
                    {user.username}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="text-[14px] text-[#f5efe2]/80">ফন্ট:</label>
                <select
                  aria-label="মোবাইল বাংলা ফন্ট নির্বাচন"
                  value={banglaFont}
                  onChange={(e) => setBanglaFont(e.target.value as TBanglaFontKey)}
                  className="flex-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-[14px] text-white outline-none"
                >
                  <option value="noto-serif" className="text-black">Noto Serif Bengali</option>
                  <option value="hind-siliguri" className="text-black">Hind Siliguri</option>
                  <option value="noto-sans" className="text-black">Noto Sans Bengali</option>
                </select>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleReadingMode();
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-[14px] font-medium text-white"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{readingMode ? 'স্বাভাবিক ভিউ' : 'ক্লিন রিডিং'}</span>
                </button>

                {isSuperAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#f6c64f]/50 bg-[#f6c64f]/15 px-3 py-2 text-[14px] font-semibold text-[#f6c64f]"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>অ্যাডমিন প্যানেল</span>
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Clean Reading Mode Exit Banner */}
      {readingMode && (
        <div className="mx-auto max-w-[880px] px-4 sm:px-5 pt-4 sm:pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-inset px-4 sm:px-5 py-3 text-[15px] sm:text-base">
            <span className="font-medium">ক্লিন রিডিং মোড চালু আছে — প্রশস্ত ও আরামদায়ক পঠন।</span>
            <Button size="sm" onClick={toggleReadingMode}>
              স্বাভাবিক ভিউ
            </Button>
          </div>
        </div>
      )}

      {/* Optional Login Dialog (Username + Password only) */}
      <Dialog
        open={loginModalOpen}
        onOpenChange={setLoginModalOpen}
        title="অ্যাকাউন্টে লগইন করুন"
        description="পড়ার জন্য লগইন বাধ্যতামূলক নয়; শুধু এডিট বা অগ্রগতি সেভ করতে লগইন করুন।"
        maxWidthClass="max-w-md"
      >
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg border border-accent bg-surface-inset px-4 py-2.5 text-[15px] font-medium text-accent">
              {error}
            </div>
          )}
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">
              ইউজারনেম (Username)
            </label>
            <Input
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="যেমন: admin বা আপনার username"
            />
          </div>
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">
              পাসওয়ার্ড (Password)
            </label>
            <Input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <Button type="submit" disabled={submitting} className="w-full" size="lg">
            {submitting ? 'লগইন হচ্ছে...' : 'লগইন করুন'}
          </Button>
        </form>
      </Dialog>
    </>
  );
}
