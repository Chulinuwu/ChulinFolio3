import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  rewrites: async () => ({
    beforeFiles: [{ source: '/', destination: '/home.html' }],
    afterFiles: [],
    fallback: [],
  }),
};

export default nextConfig;
