import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FitTest } from "@/components/business/fit-test";
import { memorialBloomFitQuestions } from "@/lib/businesses/memorial-bloom";
import { memorialBloomFitQuestionsAf } from "@/lib/businesses/af/memorial-bloom";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Are you suitable for this business?" };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <FitTest
      questions={locale === "af" ? memorialBloomFitQuestionsAf : memorialBloomFitQuestions}
      storageKey="hb-memorial-bloom-fit"
      interestPath="/business/memorial-bloom/interest"
    />
  );
}
