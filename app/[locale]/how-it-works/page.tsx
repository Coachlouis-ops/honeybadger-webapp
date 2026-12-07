import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Steps } from "@/components/steps";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "steps" });
  const path = locale === "af" ? "/af/how-it-works" : "/how-it-works";
  return {
    title: t("title"),
    description: `${t("lede")} ${t("notPromise")}`,
    alternates: { canonical: path, languages: { en: "/how-it-works", af: "/af/how-it-works" } },
  };
}

export default async function HowItWorksPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("steps");
  const legal = await getTranslations("shop");

  return (
    <section className="section">
      <div className="wrap">
        <div className="page-intro">
          <h1>{t("title")}</h1>
        </div>
        <p className="lede">{t("lede")}</p>
        <Steps />
        <p className="legal">{legal("legal")}</p>
      </div>
    </section>
  );
}
