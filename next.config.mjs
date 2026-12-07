import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */

// Security headers applied to every route. CSP is intentionally pragmatic so
// GA4 / Microsoft Clarity can load; tighten with a nonce-based policy if needed.
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: __dirname,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
    // From Next 16 an unlisted `quality` is rejected rather than silently
    // honoured, so the allow-list is declared now while it is still a no-op.
    // 75 is the default used wherever the prop is omitted; 80 is PostCover and
    // BlogCard; 82 is the page heroes. Adding a new quality anywhere means
    // adding it here too.
    qualities: [75, 80, 82],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  webpack: (config, { dev }) => {
    // This dev machine is RAM-constrained: webpack's persistent filesystem
    // cache (PackFileCacheStrategy) intermittently fails to allocate memory
    // while gzipping the cache pack, spamming ERR_MEMORY_ALLOCATION_FAILED.
    // Compiles themselves succeed — only the caching step OOMs — so disable the
    // persistent cache in dev for a stable (if slightly slower) server.
    if (dev) config.cache = false;
    return config;
  },
  async redirects() {
    return [
      // The old "Gym Website" entry was an unbranded template of the same
      // gym build as XTREME Fitness; its traffic goes to the real case study.
      { source: '/work/gym-website', destination: '/work/xtreme-fitness', statusCode: 301 },
      // Seven unbranded demo builds were removed outright (2026-12-07). Their
      // old URLs land on the /work index rather than 404.
      { source: '/work/pet-care', destination: '/work', statusCode: 301 },
      { source: '/work/accountancy-firm', destination: '/work', statusCode: 301 },
      { source: '/work/solar-company', destination: '/work', statusCode: 301 },
      { source: '/work/events', destination: '/work', statusCode: 301 },
      { source: '/work/law-firm', destination: '/work', statusCode: 301 },
      { source: '/work/real-estate', destination: '/work', statusCode: 301 },
      { source: '/work/home-services', destination: '/work', statusCode: 301 },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
