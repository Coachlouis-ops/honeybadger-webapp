import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FitTest } from "@/components/business/fit-test";
import { completeFitQuestions } from "@/lib/businesses/complete-business-system";
import { completeFitQuestionsAf } from "@/lib/businesses/af/complete";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Are you suitable for this business?" };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <FitTest
      questions={locale === "af" ? completeFitQuestionsAf : completeFitQuestions}
      storageKey="hb-complete-fit"
      interestPath="/business/complete-business-system/interest"
    />
  );
}
