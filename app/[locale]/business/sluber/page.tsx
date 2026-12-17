import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { sluberBusinessAf } from "@/lib/businesses/af/sluber";
import { BusinessPilot } from "@/components/business/business-pilot";
import { sluberBusiness } from "@/lib/businesses/sluber";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Sluber",
    description:
      "Sluber works like Uber, but for services. One owner only. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? sluberBusinessAf : sluberBusiness} />;
}
