import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FitTest } from "@/components/business/fit-test";
import { townFitQuestions } from "@/lib/businesses/town-business-directory";
import { townFitQuestionsAf } from "@/lib/businesses/af/rest";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Are you suitable for this business?" };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <FitTest
      questions={locale === "af" ? townFitQuestionsAf : townFitQuestions}
      storageKey="hb-town-fit"
      interestPath="/business/town-business-directory/interest"
    />
  );
}
