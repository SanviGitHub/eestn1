/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'instagram.feze16-1.fna.fbcdn.net',
      },
    ],
  },
}

export default nextConfig
