import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typedRoutes: false,
  outputFileTracingIncludes: {
    '/*': ['./data/seeds/**/*'],
  },
};

export default nextConfig;
