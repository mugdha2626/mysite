import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this app. The parent folder still holds the old
  // Gatsby site (yarn.lock), which Turbopack would otherwise pick as root and
  // break local-font/asset resolution.
  turbopack: {
    root: __dirname,
  },
  // These were separate pages before everything moved onto one.
  async redirects() {
    return [
      { source: '/experience', destination: '/#work', permanent: false },
      { source: '/projects', destination: '/#projects', permanent: false },
      { source: '/writing', destination: '/#writing', permanent: false },
    ];
  },
};

export default nextConfig;
