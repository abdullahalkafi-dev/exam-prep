import type { Metadata } from 'next';
import {
  Hind_Siliguri,
  JetBrains_Mono,
  Noto_Sans_Bengali,
  Noto_Serif_Bengali,
} from 'next/font/google';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { AppProvider } from '@/context/AppContext';
import './globals.css';

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-noto-serif-bengali',
  display: 'swap',
});

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind-siliguri',
  display: 'swap',
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans-bengali',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ExamPrep — ডিপ্লোমা স্টাডি ও প্রস্তুতি হাব',
  description:
    'ডিপ্লোমা ইন ইঞ্জিনিয়ারিং (CST) পরীক্ষার প্রস্তুতির জন্য অধ্যায়ভিত্তিক প্রশ্নোত্তর, সহজ সারসংক্ষেপ, ইন্টারেক্টিভ ভিজ্যুয়াল ল্যাব, অডিও-ভিডিও ও প্র্যাকটিক্যাল প্ল্যাটফর্ম।',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${notoSerifBengali.variable} ${hindSiliguri.variable} ${notoSansBengali.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased selection:bg-[#b3322b]/15 selection:text-[var(--ink)]">
        <AppProvider>
          <SiteHeader />
          <main className="reading-container mx-auto max-w-[1260px] px-4 sm:px-8 lg:px-10 py-6 sm:py-10 overflow-x-clip">
            {children}
          </main>
        </AppProvider>
      </body>
    </html>
  );
}
