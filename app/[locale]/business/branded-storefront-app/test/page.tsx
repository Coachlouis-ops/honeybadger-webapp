import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FitTest } from "@/components/business/fit-test";
import { storefrontFitQuestions } from "@/lib/businesses/branded-storefront-app";
import { storefrontFitQuestionsAf } from "@/lib/businesses/af/rest";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Are you suitable for this business?" };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <FitTest
      questions={locale === "af" ? storefrontFitQuestionsAf : storefrontFitQuestions}
      storageKey="hb-storefront-fit"
      interestPath="/business/branded-storefront-app/interest"
    />
  );
}
