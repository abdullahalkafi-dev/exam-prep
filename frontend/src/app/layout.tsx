import type { Metadata, Viewport } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { PwaManager } from '@/components/offline/PwaManager';
import { AppProvider } from '@/context/AppContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'ExamPrep — ডিপ্লোমা স্টাডি ও প্রস্তুতি হাব',
  description:
    'ডিপ্লোমা ইন ইঞ্জিনিয়ারিং (CST) পরীক্ষার প্রস্তুতির জন্য অধ্যায়ভিত্তিক প্রশ্নোত্তর, সহজ সারসংক্ষেপ, ইন্টারেক্টিভ ভিজ্যুয়াল ল্যাব, অডিও-ভিডিও ও প্র্যাকটিক্যাল প্ল্যাটফর্ম।',
  applicationName: 'ExamPrep',
  manifest: '/manifest.webmanifest',
  // Favicon comes from src/app/icon.svg and the iPhone home-screen icon from
  // src/app/apple-icon.png (Next.js file conventions).
  // iPhone: open full-screen from the home screen, with the app's own title.
  appleWebApp: {
    capable: true,
    title: 'ExamPrep',
    statusBarStyle: 'black',
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1f2659' },
    { media: '(prefers-color-scheme: dark)', color: '#151b3d' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#b3322b]/15 selection:text-[var(--ink)]">
        <AppProvider>
          <SiteHeader />
          <PwaManager />
          <main className="reading-container mx-auto max-w-[1260px] px-4 sm:px-8 lg:px-10 py-6 sm:py-10 overflow-x-clip">
            {children}
          </main>
        </AppProvider>
      </body>
    </html>
  );
}
