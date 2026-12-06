import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/portfolio", destination: "/shop", permanent: true },
      { source: "/solutions", destination: "/shop", permanent: true },
      { source: "/erp", destination: "/shop", permanent: true },
    ];
  },
};

export default nextConfig;
