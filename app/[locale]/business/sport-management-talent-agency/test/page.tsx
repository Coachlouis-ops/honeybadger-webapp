import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FitTest } from "@/components/business/fit-test";
import { sportFitQuestions } from "@/lib/businesses/sport-management-talent-agency";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Are you suitable for this business?" };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <FitTest
      questions={sportFitQuestions}
      storageKey="hb-sport-fit"
      interestPath="/business/sport-management-talent-agency/interest"
    />
  );
}
