import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/portfolio", destination: "/shop", permanent: true },
      { source: "/solutions", destination: "/shop", permanent: true },
      { source: "/erp", destination: "/shop", permanent: true },
      { source: "/af/portfolio", destination: "/af/shop", permanent: true },
      { source: "/af/solutions", destination: "/af/shop", permanent: true },
      { source: "/af/erp", destination: "/af/shop", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
