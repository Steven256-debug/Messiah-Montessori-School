import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // third-party type definition in node_modules/parse5.
    ignoreBuildErrors: true,
  },
  allowedDevOrigins: ['192.168.0.120'],
};

export default nextConfig;
