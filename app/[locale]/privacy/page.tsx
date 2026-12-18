import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LegalArticle } from "@/components/legal-article";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const af = locale === "af";
  const path = af ? "/af/privacy" : "/privacy";
  return {
    title: af ? "Privaatheidnota" : "Privacy notice",
    description: af
      ? "POPIA-privaatheidnota vir die Honey Badger Technologies-webwerf, winkel, besigheidsbladsye, pas-toetse en vorms."
      : "POPIA privacy notice for the Honey Badger Technologies website, shop, business pages, fit tests and forms.",
    alternates: { canonical: path, languages: { en: "/privacy", af: "/af/privacy" } },
  };
}

export default async function PrivacyPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <section className="section">
      <div className="wrap">
        <LegalArticle kind="privacy" locale={locale} />
      </div>
    </section>
  );
}
