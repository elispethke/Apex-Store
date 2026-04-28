import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    // Next.js bloqueia imagens externas por segurança.
    // Precisamos liberar explicitamente cada domínio que usamos.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
    ],
  },
}

export default nextConfig
