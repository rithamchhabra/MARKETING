/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Static export for Hostinger deployment
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
