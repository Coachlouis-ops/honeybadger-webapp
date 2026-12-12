import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "apply" });
  return {
    title: t("thanksTitle"),
    robots: { index: false, follow: false },
  };
}

export default async function ThanksPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("apply");
  const actions = await getTranslations("actions");

  return (
    <section className="section">
      <div className="wrap">
        <div className="page-intro">
          <h1>{t("thanksTitle")}</h1>
        </div>
        <p className="lede">{t("thanksBody")}</p>
        <Link className="btn btn-primary" href="/shop">
          {actions("seeShop")}
        </Link>
      </div>
    </section>
  );
}
