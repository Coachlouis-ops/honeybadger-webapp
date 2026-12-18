import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { schoolBusinessAf } from "@/lib/businesses/af/rest";
import { BusinessPilot } from "@/components/business/business-pilot";
import { schoolBusiness } from "@/lib/businesses/school-community-app";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "School community app",
    description:
      "Sell a branded app to schools and clubs. Parents and members use it free. Local businesses pay to be seen. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? schoolBusinessAf : schoolBusiness} />;
}
