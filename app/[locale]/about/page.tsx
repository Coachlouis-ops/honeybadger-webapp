import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Ticker } from "@/components/ticker";
import { Link } from "@/i18n/navigation";
import { site } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  const path = locale === "af" ? "/af/about" : "/about";
  return {
    title: t("title"),
    description: t("body"),
    alternates: { canonical: path, languages: { en: "/about", af: "/af/about" } },
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      <Ticker />
      <section className="section">
        <div className="wrap">
          <div className="page-intro">
            <h1>{t("about.title")}</h1>
          </div>
          <p className="lede">{t("about.body")}</p>
          <div className="lang-line left">
            <b>{site.languageLine}</b>
          </div>
          <p className="standfirst" style={{ marginLeft: 0 }}>
            {t("ticker")}
          </p>
          <p className="secondary-path">
            <Link href="/shop">{t("actions.seeShop")}</Link>
            {" · "}
            <Link href="/contact">{t("nav.contact")}</Link>
          </p>
          <p className="legal">{t("shop.legal")}</p>
        </div>
      </section>
    </>
  );
}
