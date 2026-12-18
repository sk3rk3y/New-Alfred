import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prepared for Vercel deployment
  // No long-running tasks in serverless functions
  experimental: {
    // Server Actions are stable in Next.js 15
  },
};

export default nextConfig;
