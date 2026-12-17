import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { completeBusinessAf } from "@/lib/businesses/af/complete";
import { BusinessPilot } from "@/components/business/business-pilot";
import { completeBusiness } from "@/lib/businesses/complete-business-system";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Complete business system",
    description:
      "Sell a smart system that runs a company’s marketing, posts, leads and books. Free to start. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? completeBusinessAf : completeBusiness} />;
}
