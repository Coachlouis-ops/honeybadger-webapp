import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { companyBusinessAf } from "@/lib/businesses/af/company";
import { BusinessPilot } from "@/components/business/business-pilot";
import { companyBusiness } from "@/lib/businesses/company-management";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Company management system",
    description:
      "You sell a phone-first system to companies. Honey Badger sets it up and looks after your clients. Free to start. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? companyBusinessAf : companyBusiness} />;
}
