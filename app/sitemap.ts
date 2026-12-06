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
  ];

  return [
    ...paths.map((path) => ({
      url: `${site.url}${path || "/"}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...shopItems.map((item) => ({
      url: `${site.url}/shop/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
