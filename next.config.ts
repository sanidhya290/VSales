import type { NextConfig } from 'next';

const staticBuild = process.env.NEXT_STATIC_EXPORT === '1';
const config: NextConfig = {
  output: staticBuild ? 'export' : undefined,
  pageExtensions: staticBuild ? ['tsx', 'ts'] : ['server.ts', 'tsx', 'ts'],
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
