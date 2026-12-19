import type { MetadataRoute } from "next";
import { shopItems } from "@/lib/shop-items";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/shop",
    "/how-it-works",
    "/custom-builds",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/business/furniture-supplier-search",
    "/business/furniture-supplier-search/test",
    "/business/company-management-system",
    "/business/company-management-system/test",
    "/business/complete-business-system",
    "/business/complete-business-system/test",
    "/business/industrial-catalogue",
    "/business/industrial-catalogue/test",
    "/business/branded-storefront-app",
    "/business/branded-storefront-app/test",
    "/business/town-business-directory",
    "/business/town-business-directory/test",
    "/business/school-community-app",
    "/business/school-community-app/test",
    "/business/bookkeeping-system",
    "/business/bookkeeping-system/test",
    "/business/social-posting-and-lead-system",
    "/business/social-posting-and-lead-system/test",
    "/business/sport-management-talent-agency",
    "/business/sport-management-talent-agency/test",
    "/business/sluber",
    "/business/sluber/test",
    "/business/salon-booking",
    "/business/salon-booking/test",
    "/business/birdiebook",
    "/business/birdiebook/test",
    "/business/vector-agents",
    "/business/vector-agents/test",
    "/business/memorial-bloom",
    "/business/memorial-bloom/test",
    "/business/terms",
    "/business/privacy",
  ];

  const locales = ["", "/af"];
  return [
    ...locales.flatMap((prefix) =>
      paths.map((path) => ({
        url: `${site.url}${prefix}${path || "/"}`.replace(/\/$/, "") || site.url,
        changeFrequency: "monthly" as const,
        priority: path === "" ? 1 : 0.7,
      })),
    ),
    ...locales.flatMap((prefix) =>
      shopItems.map((item) => ({
        url: `${site.url}${prefix}/shop/${item.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ),
  ];
}
