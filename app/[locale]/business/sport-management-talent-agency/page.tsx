import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { sportBusinessAf } from "@/lib/businesses/af/rest";
import { BusinessPilot } from "@/components/business/business-pilot";
import { sportBusiness } from "@/lib/businesses/sport-management-talent-agency";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Sport management and talent agency system",
    description:
      "Run your own sports academy or talent agency. Profiles, scores, scouts, camps and a kit shop. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? sportBusinessAf : sportBusiness} />;
}
