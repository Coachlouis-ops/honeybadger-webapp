import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { salonBusinessAf } from "@/lib/businesses/af/salon";
import { BusinessPilot } from "@/components/business/business-pilot";
import { salonBusiness } from "@/lib/businesses/salon-booking";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Hair and Beauty Salon Booking & Admin Systems",
    description:
      "You sell a booking system to hair salons, beauty salons and barbers. Example earnings are an example only, not a promise.",
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BusinessPilot data={locale === "af" ? salonBusinessAf : salonBusiness} />;
}
