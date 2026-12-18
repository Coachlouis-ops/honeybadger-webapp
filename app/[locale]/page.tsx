import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { Link } from "@/i18n/navigation";
import { ShopGrid } from "@/components/shop-grid";
import { Steps } from "@/components/steps";
import { Ticker } from "@/components/ticker";
import { shareImage } from "@/lib/site-config";
import { site } from "@/lib/site";
import { applyPreviewEnabled } from "@/lib/preview-apply";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ "preview-apply"?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const path = locale === "af" ? "/af" : "/";
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: path,
      languages: { en: "/", af: "/af" },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: path,
      // Root openGraph is replaced, not merged, when a page sets its own.
      images: [shareImage],
    },
  };
}

export default async function HomePage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const query = await searchParams;
  const t = await getTranslations("home");
  const shop = await getTranslations("shop");
  const custom = await getTranslations("custom");
  const about = await getTranslations("about");
  const preview = applyPreviewEnabled(query["preview-apply"]);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <BrandLogo variant="hero" />
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1>
            {t("h1a")}
            <span className="ink-pink">{t("h1business")}</span>
            {t("h1b")}
            <span className="ink-cyan">{t("h1own")}</span>
            {t("h1c")}
            <span className="ink-orange">{t("h1shelf")}</span>
            {t("h1d")}
            <span className="ink-lime">{t("h1start")}</span>
            {t("h1e")}
          </h1>
          <div className="lang-line">
            <b>{site.languageLine}</b>
          </div>
          <p className="standfirst">{t("standfirst")}</p>
          <p className="offer-line">{t("offer")}</p>
          <div className="btn-row">
            <a className="btn btn-primary" href="#shop">
              {(await getTranslations("actions"))("seeShop")}
            </a>
            <a className="btn btn-secondary" href="#how-it-works">
              {(await getTranslations("actions"))("how")}
            </a>
          </div>
        </div>
      </section>
      <Ticker />
      <section className="section" id="shop">
        <div className="wrap">
          <h2>{shop("title")}</h2>
          <p className="lede">{shop("lede")}</p>
          <Suspense>
            <ShopGrid previewApply={preview} />
          </Suspense>
        </div>
      </section>
      <section className="section" id="how-it-works">
        <div className="wrap">
          <h2>{(await getTranslations("steps"))("title")}</h2>
          <p className="lede">{(await getTranslations("steps"))("lede")}</p>
          <Steps />
        </div>
      </section>
      <section className="section" id="custom-builds">
        <div className="wrap">
          <div className="teaser">
            <h2>{custom("title")}</h2>
            <p>{custom("body")}</p>
            <Link className="btn btn-secondary" href="/custom-builds">
              {(await getTranslations("actions"))("custom")}
            </Link>
          </div>
        </div>
      </section>
      <section className="section" id="about" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>{about("title")}</h2>
          <p className="lede">{about("body")}</p>
          <div className="lang-line left">
            <b>{site.languageLine}</b>
          </div>
        </div>
      </section>
      <Ticker hidden />
    </>
  );
}
