import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { industrialBusinessAf } from "@/lib/businesses/af/rest";
import { BusinessPilot } from "@/components/business/business-pilot";
import { industrialBusiness } from "@/lib/businesses/industrial-catalogue";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Industrial catalogue with quote cart",
    description:
      "Sell a phone catalogue so a buyer can search a part, check stock and send a quote. Free to start. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? industrialBusinessAf : industrialBusiness} />;
}
