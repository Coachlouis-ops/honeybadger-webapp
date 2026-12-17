import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { vectorBusinessAf } from "@/lib/businesses/af/vector";
import { BusinessPilot } from "@/components/business/business-pilot";
import { vectorBusiness } from "@/lib/businesses/vector-agents";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Vector agents",
    description:
      "Become a Vector agent and sell golf carts and e-bikes on commission, anywhere in South Africa. Example sales are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? vectorBusinessAf : vectorBusiness} />;
}
