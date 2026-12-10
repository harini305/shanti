/** @type {import('next').NextConfig} */
const nextConfig = {
  // Images are pre-sized WebP files; skip Vercel image optimisation (saves transformation usage).
  images: { unoptimized: true },
  reactStrictMode: true,
  async headers() {
    // Long browser/CDN cache for static photos and the logo: repeat visits make no new requests.
    // When an image changes, give it a new filename.
    return [
      { source: '/img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
};
export default nextConfig;
