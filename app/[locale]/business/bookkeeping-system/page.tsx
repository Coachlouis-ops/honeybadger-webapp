import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { booksBusinessAf } from "@/lib/businesses/af/rest";
import { BusinessPilot } from "@/components/business/business-pilot";
import { booksBusiness } from "@/lib/businesses/bookkeeping-system";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Bookkeeping system",
    description:
      "Sell a simple bookkeeping system for small businesses that do their own books. Books only. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? booksBusinessAf : booksBusiness} />;
}
