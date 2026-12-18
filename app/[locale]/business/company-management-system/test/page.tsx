import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FitTest } from "@/components/business/fit-test";
import { companyFitQuestions } from "@/lib/businesses/company-management";
import { companyFitQuestionsAf } from "@/lib/businesses/af/company";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Are you suitable for this business?" };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <FitTest
      questions={locale === "af" ? companyFitQuestionsAf : companyFitQuestions}
      storageKey="hb-company-fit"
      interestPath="/business/company-management-system/interest"
    />
  );
}
