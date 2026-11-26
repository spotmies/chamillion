import type { NextConfig } from 'next';

const SECURITY = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  ...(process.env.NODE_ENV === 'production' ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }] : []),
];

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname }, // this folder, even if a parent folder has its own lockfile
  async headers() {
    return [{ source: '/:path*', headers: SECURITY }];
  },
  // The old address of the landing page.
  async redirects() {
    return [{ source: '/welcome', destination: '/', permanent: true }];
  },
};
export default config;
