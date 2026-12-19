import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { memorialBloomBusinessAf } from "@/lib/businesses/af/memorial-bloom";
import { BusinessPilot } from "@/components/business/business-pilot";
import { memorialBloomBusiness } from "@/lib/businesses/memorial-bloom";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Memorial Bloom - Rest with Dignity",
    description:
      "Memorial Bloom. Rest in dignity and love. Grave cleaning and memorial care, ordered from a phone.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <BusinessPilot data={locale === "af" ? memorialBloomBusinessAf : memorialBloomBusiness} />
  );
}
