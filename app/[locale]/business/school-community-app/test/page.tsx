import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FitTest } from "@/components/business/fit-test";
import { schoolFitQuestions } from "@/lib/businesses/school-community-app";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Are you suitable for this business?" };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <FitTest
      questions={schoolFitQuestions}
      storageKey="hb-school-fit"
      interestPath="/business/school-community-app/interest"
    />
  );
}
