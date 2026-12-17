import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { socialBusinessAf } from "@/lib/businesses/af/rest";
import { BusinessPilot } from "@/components/business/business-pilot";
import { socialBusiness } from "@/lib/businesses/social-posting-and-lead-system";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Social posting and lead system",
    description:
      "Sell a system that posts and follows up every enquiry. Posts and leads only. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? socialBusinessAf : socialBusiness} />;
}
