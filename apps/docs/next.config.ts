import path from 'path'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['@json-field/core'],
  experimental: {
    turbopack: {
      root: path.resolve(__dirname),
    },
  } as any,
}

export default nextConfig
