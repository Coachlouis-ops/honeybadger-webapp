import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CompatibilityTest } from "@/components/compatibility-test";
import {
  compatibilityCopy,
  type CompatibilityLocale,
} from "@/lib/compatibility";

type PageProps = { params: Promise<{ locale: string }> };

function asLocale(locale: string): CompatibilityLocale {
  return locale === "af" ? "af" : "en";
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const copy = compatibilityCopy[asLocale(locale)];
  const path = locale === "af" ? "/af/compatibility" : "/compatibility";
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: path,
      languages: { en: "/compatibility", af: "/af/compatibility" },
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CompatibilityTest locale={asLocale(locale)} />;
}
