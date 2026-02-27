/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    '*.vusercontent.net',
    '*.dev-vm.vusercontent.net',
  ],
}

export default nextConfig
