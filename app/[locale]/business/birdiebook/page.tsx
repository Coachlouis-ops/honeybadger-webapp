import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { birdiebookBusinessAf } from "@/lib/businesses/af/birdiebook";
import { BusinessPilot } from "@/components/business/business-pilot";
import { birdiebookBusiness } from "@/lib/businesses/birdiebook";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Birdiebook",
    description:
      "Own Birdiebook, a golf app. One owner only. Golfers pay R50 a year. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? birdiebookBusinessAf : birdiebookBusiness} />;
}
