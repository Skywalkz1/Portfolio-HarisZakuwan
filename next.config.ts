import type { NextConfig } from 'next';

const strippedBasePath =
  process.env.NEXT_PUBLIC_BASE_PATH?.trim().replace(/^\/+|\/+$/g, '') ?? '';
const basePath = strippedBasePath ? `/${strippedBasePath}` : '';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
