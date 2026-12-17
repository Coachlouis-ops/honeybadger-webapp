import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FitTest } from "@/components/business/fit-test";
import { birdiebookFitQuestions } from "@/lib/businesses/birdiebook";
import { birdiebookFitQuestionsAf } from "@/lib/businesses/af/birdiebook";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Are you suitable for this business?" };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <FitTest
      questions={locale === "af" ? birdiebookFitQuestionsAf : birdiebookFitQuestions}
      storageKey="hb-birdiebook-fit"
      interestPath="/business/birdiebook/interest"
    />
  );
}
