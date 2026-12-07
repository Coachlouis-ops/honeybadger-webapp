import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { site } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy" });
  const path = locale === "af" ? "/af/privacy" : "/privacy";
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: path, languages: { en: "/privacy", af: "/af/privacy" } },
  };
}

export default async function PrivacyPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");
  const contact = await getTranslations("contact");

  return (
    <section className="section">
      <div className="wrap prose">
        <h1>{t("title")}</h1>
        <p>
          {t("intro", {
            legalName: site.legalName,
            registration: site.registration,
          })}
        </p>
        <h2>{t("hCollect")}</h2>
        <p>{t("collect")}</p>
        <p>{t("apply")}</p>
        <p>{t("noBank")}</p>
        <h2>{t("hUse")}</h2>
        <p>{t("use")}</p>
        <p>{t("emailLine", { email: site.email })}</p>
        <h2>{t("hKeep")}</h2>
        <p>{t("keep")}</p>
        <h2>{t("hRights")}</h2>
        <p>
          {t("rights", { email: site.email })}{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <h2>{t("hContact")}</h2>
        <p>
          {site.address}
          <br />
          {contact("email")} <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">
            {contact("whatsappLine", { phone: site.whatsappDisplay })}
          </a>
        </p>
      </div>
    </section>
  );
}
