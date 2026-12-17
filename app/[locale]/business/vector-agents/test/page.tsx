import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FitTest } from "@/components/business/fit-test";
import { vectorFitQuestions } from "@/lib/businesses/vector-agents";
import { vectorFitQuestionsAf } from "@/lib/businesses/af/vector";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Are you suitable for this business?" };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <FitTest
      questions={locale === "af" ? vectorFitQuestionsAf : vectorFitQuestions}
      storageKey="hb-vector-agents-fit"
      interestPath="/business/vector-agents/interest"
    />
  );
}
