import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LegalArticle } from "@/components/legal-article";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const af = locale === "af";
  const path = af ? "/af/terms" : "/terms";
  return {
    title: af ? "Bepalings en voorwaardes" : "Terms and Conditions",
    description: af
      ? "Bepalings en voorwaardes vir die Honey Badger Technologies-webwerf, winkel, besigheidsbladsye, pas-toetse en vorms."
      : "Terms and conditions for the Honey Badger Technologies website, shop, business pages, fit tests and forms.",
    alternates: { canonical: path, languages: { en: "/terms", af: "/af/terms" } },
  };
}

export default async function TermsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <section className="section">
      <div className="wrap">
        <LegalArticle kind="terms" locale={locale} />
      </div>
    </section>
  );
}
