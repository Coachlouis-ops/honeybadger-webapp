import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FitTest } from "@/components/business/fit-test";
import { schoolFitQuestions } from "@/lib/businesses/school-community-app";
import { schoolFitQuestionsAf } from "@/lib/businesses/af/rest";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Are you suitable for this business?" };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <FitTest
      questions={locale === "af" ? schoolFitQuestionsAf : schoolFitQuestions}
      storageKey="hb-school-fit"
      interestPath="/business/school-community-app/interest"
    />
  );
}
