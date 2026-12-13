import type { NextConfig } from 'next';
import withSerwistInit from '@serwist/next';

/**
 * PWA / offline support.
 * @serwist/next compiles src/app/sw.ts into public/sw.js at build time and
 * injects the list of build files to precache. It is disabled in `next dev`
 * so a stale service worker never gets in the way while developing.
 * Registration is done by our own PwaManager component (register: false) so
 * the app controls update notices and page re-sync.
 */
const withSerwist = withSerwistInit({
  swSrc: 'src/app/sw.ts',
  swDest: 'public/sw.js',
  register: false,
  cacheOnNavigation: false,
  disable: process.env.NODE_ENV === 'development',
  // Hand-drawn diagrams are ~200 KB each; allow them (and big chunks) in the precache.
  maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
});

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'examprep.joura.info',
        pathname: '/uploads/**',
      },
    ],
  },
  async headers() {
    return [
      {
        // The service worker must always be re-checked so updates reach users.
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
    ];
  },
};

export default withSerwist(nextConfig);
