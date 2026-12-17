import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { InterestForm } from "@/components/business/interest-form";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ score?: string }>;
};

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Tell us who you are", robots: { index: false, follow: false } };
}

export default async function Page({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  return (
    <InterestForm
      scoreFromUrl={query.score}
      storageKey="hb-salon-booking-fit"
      businessName="Hair and Beauty Salon Booking & Admin Systems"
    />
  );
}
