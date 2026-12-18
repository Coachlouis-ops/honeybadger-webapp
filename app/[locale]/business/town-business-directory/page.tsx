import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { townBusinessAf } from "@/lib/businesses/af/rest";
import { BusinessPilot } from "@/components/business/business-pilot";
import { townBusiness } from "@/lib/businesses/town-business-directory";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Town business directory",
    description:
      "Run the directory for your own town. Local businesses pay to be listed. Residents use it free. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? townBusinessAf : townBusiness} />;
}
