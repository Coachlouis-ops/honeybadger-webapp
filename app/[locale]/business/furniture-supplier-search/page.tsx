import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FurniturePage } from "@/components/business/furniture-page";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  await params;
  return {
    title: "Furniture supplier search",
    description:
      "Shoppers compare furniture prices from many suppliers in one place. Free to start. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <FurniturePage />;
}
