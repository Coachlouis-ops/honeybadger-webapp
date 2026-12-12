import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/contact-form";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "custom" });
  const path = locale === "af" ? "/af/custom-builds" : "/custom-builds";
  return {
    title: t("title"),
    description: t("body"),
    alternates: {
      canonical: path,
      languages: { en: "/custom-builds", af: "/af/custom-builds" },
    },
  };
}

export default async function CustomBuildsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("custom");

  return (
    <section className="section">
      <div className="wrap">
        <div className="page-intro">
          <h1>{t("title")}</h1>
        </div>
        <p className="lede">{t("body")}</p>
        <div id="ask">
          <ContactForm defaultInterest={t("interest")} />
        </div>
      </div>
    </section>
  );
}
