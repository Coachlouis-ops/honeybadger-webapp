import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { ShopGrid } from "@/components/shop-grid";
import { BetterLifeRow } from "@/components/better-life-row";
import { applyPreviewEnabled } from "@/lib/preview-apply";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ "preview-apply"?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "shop" });
  const path = locale === "af" ? "/af/shop" : "/shop";
  return {
    title: t("title"),
    description: t("lede"),
    alternates: { canonical: path, languages: { en: "/shop", af: "/af/shop" } },
  };
}

export default async function ShopPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const query = await searchParams;
  const t = await getTranslations("shop");

  return (
    <>
      <BetterLifeRow />
      <section className="section" id="shop">
        <div className="wrap">
          <div className="page-intro">
            <h1>{t("title")}</h1>
          </div>
          <p className="lede">{t("lede")}</p>
          <Suspense>
            <ShopGrid previewApply={applyPreviewEnabled(query["preview-apply"])} />
          </Suspense>
          <p className="not-this">{t("legal")}</p>
        </div>
      </section>
    </>
  );
}
