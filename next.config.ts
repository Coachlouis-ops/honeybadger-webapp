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
      {
        source: "/shop/company-product-catalogue",
        destination: "/business/industrial-catalogue",
        permanent: true,
      },
      {
        source: "/af/shop/company-product-catalogue",
        destination: "/af/business/industrial-catalogue",
        permanent: true,
      },
      {
        source: "/shop/on-demand-local-services",
        destination: "/business/sluber",
        permanent: true,
      },
      {
        source: "/af/shop/on-demand-local-services",
        destination: "/af/business/sluber",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
