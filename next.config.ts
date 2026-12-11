import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker/VPS: BUILD_STANDALONE=1 → server mandiri .next/standalone. Vercel tidak memakainya.
  ...(process.env.BUILD_STANDALONE ? { output: 'standalone' as const } : {}),
  experimental: {
    serverActions: {
      bodySizeLimit: '4mb',
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'sisko.levelupgen.com',
        pathname: '/uploads/**',
      },
    ],
  },
  async headers() {
    return [
      {
        // Digital Asset Links untuk TWA Play Store: harus JSON, jangan di-cache lama supaya sidik jari baru cepat berlaku.
        source: '/.well-known/assetlinks.json',
        headers: [
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=300' },
        ],
      },
      {
        // Service worker: jangan pernah di-cache supaya pembaruan sw.js langsung dipakai.
        source: '/sw.js',
        headers: [
          { key: 'Content-Type', value: 'application/javascript; charset=utf-8' },
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        // Halaman di domain Vercel lama → produksi. Cookie PKCE login Google per host,
        // callback-nya (AUTH_URL) di www, jadi login yang mulai di sini selalu gagal
        // (InvalidCheck → "Server error"). /api/* tidak: Apps Script pakai Bearer.
        source: '/:path((?!api/|_next/).*)',
        has: [{ type: 'host', value: 'sisko-v2.vercel.app' }],
        destination: 'https://www.levelupgen.com/:path',
        permanent: false,
      },
    ]
  },
};

export default nextConfig;
