import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    domains: ['njgnrosdptkbxjorfrlt.supabase.co'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'njgnrosdptkbxjorfrlt.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
}

export default nextConfig