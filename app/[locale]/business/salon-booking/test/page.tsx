import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FitTest } from "@/components/business/fit-test";
import { salonFitQuestions } from "@/lib/businesses/salon-booking";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Are you suitable for this business?" };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <FitTest
      questions={salonFitQuestions}
      storageKey="hb-salon-booking-fit"
      interestPath="/business/salon-booking/interest"
    />
  );
}
