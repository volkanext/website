import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [{ source: '/cotizar', destination: '/contacto', permanent: true }]
  }
}

export default nextConfig
