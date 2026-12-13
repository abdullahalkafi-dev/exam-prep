import type { MetadataRoute } from 'next';

/** Web app manifest: lets phones install ExamPrep as an app (served at /manifest.webmanifest). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'ExamPrep — ডিপ্লোমা স্টাডি হাব',
    short_name: 'ExamPrep',
    description: 'অধ্যায়ভিত্তিক প্রশ্নোত্তর, চিত্র ও অডিও — ইন্টারনেট ছাড়াও পড়া যায়।',
    lang: 'bn',
    dir: 'ltr',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#f6f1e7',
    theme_color: '#1f2659',
    categories: ['education'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      {
        name: 'অফলাইন ডাউনলোড',
        short_name: 'ডাউনলোড',
        url: '/downloads',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      },
    ],
  };
}
