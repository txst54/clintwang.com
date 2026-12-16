import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: '/wgpudl', destination: '/assets/wgpudl/examples/playground.html' }];
  },
};

export default nextConfig;