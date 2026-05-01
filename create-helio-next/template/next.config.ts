import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,

  // Image optimization
  images: {
    remotePatterns: [],
  },

  // Trailing slash for consistent URL handling
  trailingSlash: false,
};

export default nextConfig;
