import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ApplyControl } from "@/components/apply-control";
import { ProductPhoto } from "@/components/product-photo";
import { Link } from "@/i18n/navigation";
import { applyPreviewEnabled } from "@/lib/preview-apply";
import {
  getShopItem,
  localizedShopItem,
  shopItems,
} from "@/lib/shop-items";
import { routing } from "@/i18n/routing";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ "preview-apply"?: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    shopItems.map((item) => ({ locale, slug: item.slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const item = getShopItem(slug);
  if (!item) {
    const missing = await getTranslations({ locale, namespace: "notFound" });
    return { title: missing("title") };
  }
  const copy = localizedShopItem(item, locale);
  const t = await getTranslations({ locale, namespace: "product" });
  const legal = await getTranslations({ locale, namespace: "shop" });
  const path = `${locale === "af" ? "/af" : ""}/shop/${item.slug}`;
  return {
    title: copy.name,
    description: t("description", { description: copy.description, legal: legal("legal") }),
    alternates: {
      canonical: path,
      languages: {
        en: `/shop/${item.slug}`,
        af: `/af/shop/${item.slug}`,
      },
    },
  };
}

export default async function ProductPage({ params, searchParams }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const query = await searchParams;
  const item = getShopItem(slug);
  if (!item) notFound();
  const copy = localizedShopItem(item, locale);
  const t = await getTranslations();
  const preview = applyPreviewEnabled(query["preview-apply"]);

  return (
    <section className="section">
      <div className="wrap product-layout">
        <ProductPhoto item={item} alt={copy.image_alt || copy.name} wide />
        <div className="product-copy">
          <nav className="crumb" aria-label={t("aria.breadcrumb")}>
            <Link href="/shop">{t("nav.shop")}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{copy.name}</span>
          </nav>
          {item.status ? (
            <span className={`badge badge-${item.status}`}>{t(`status.${item.status}`)}</span>
          ) : null}
          <h1>{copy.name}</h1>
          <p className="core">{copy.description}</p>
          {copy.detail ? <p>{copy.detail}</p> : null}
          {copy.features && copy.features.length > 0 ? (
            <>
              <h2>{t("product.features")}</h2>
              <ul>
                {copy.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </>
          ) : null}
          <h2>{t("product.builtFor")}</h2>
          <p>{copy.built_for}</p>
          <h2>{t("product.also")}</h2>
          <ul>
            {copy.also_works_for.map((example) => (
              <li key={example}>{example}</li>
            ))}
          </ul>
          {copy.note ? <p className="not-this">{copy.note}</p> : null}
          <div className="card-actions" style={{ marginTop: 18 }}>
            <ApplyControl item={item} previewApply={preview} />
          </div>
          <p className="secondary-path">
            <Link href="/shop">{t("actions.backShop")}</Link>
            {" · "}
            <Link href="/contact">{t("actions.ask")}</Link>
          </p>
          <p className="legal">{t("shop.legal")}</p>
          <p className="legal">{t("steps.notPromise")}</p>
        </div>
      </div>
    </section>
  );
}
