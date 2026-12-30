import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // Ensures optimal compatibility; safe defaults for Vercel
  },
  async redirects() {
    return [
      { source: "/pdf/pdf-password-remover", destination: "/pdf/pdf-password", permanent: true },
      { source: "/pdf/pdf-password-protector", destination: "/pdf/pdf-password", permanent: true },
    ];
  },
};

export default nextConfig;
