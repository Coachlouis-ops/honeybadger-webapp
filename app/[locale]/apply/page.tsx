import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ApplyForm } from "@/components/apply-form";
import { applyPreviewEnabled } from "@/lib/preview-apply";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ "preview-apply"?: string; item?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "apply" });
  return {
    title: t("title"),
    robots: { index: false, follow: false },
  };
}

export default async function ApplyPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const query = await searchParams;
  const t = await getTranslations("apply");
  const open = applyPreviewEnabled(query["preview-apply"]);

  return (
    <section className="section">
      <div className="wrap">
        <div className="page-intro">
          <h1>{open ? t("title") : t("closedTitle")}</h1>
        </div>
        {open ? (
          <>
            <p className="lede">{t("lede")}</p>
            <ApplyForm item={query.item} />
          </>
        ) : (
          <p className="lede">{t("closedBody")}</p>
        )}
      </div>
    </section>
  );
}
