import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FitTest } from "@/components/business/fit-test";
import { industrialFitQuestions } from "@/lib/businesses/industrial-catalogue";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Are you suitable for this business?" };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <FitTest
      questions={industrialFitQuestions}
      storageKey="hb-industrial-fit"
      interestPath="/business/industrial-catalogue/interest"
    />
  );
}
