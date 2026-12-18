import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { storefrontBusinessAf } from "@/lib/businesses/af/rest";
import { BusinessPilot } from "@/components/business/business-pilot";
import { storefrontBusiness } from "@/lib/businesses/branded-storefront-app";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Branded storefront app",
    description:
      "Sell a shop app in the shop’s own name. Shoppers browse, see specials and send an order. Free to start. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? storefrontBusinessAf : storefrontBusiness} />;
}
