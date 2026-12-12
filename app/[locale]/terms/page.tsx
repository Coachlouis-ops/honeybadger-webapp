import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { site } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };
type TermSection = { h: string; p: string };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "terms" });
  const legal = await getTranslations({ locale, namespace: "shop" });
  const path = locale === "af" ? "/af/terms" : "/terms";
  return {
    title: t("title"),
    description: t("description", { name: site.name, legal: legal("legal") }),
    alternates: { canonical: path, languages: { en: "/terms", af: "/af/terms" } },
  };
}

export default async function TermsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("terms");
  const shop = await getTranslations("shop");
  const steps = await getTranslations("steps");
  const contact = await getTranslations("contact");
  const sections = t.raw("sections") as TermSection[];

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
        <p>{shop("legal")}</p>
        {sections.map((section) => (
          <div key={section.h}>
            <h2>{section.h}</h2>
            {section.p.split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>
                {paragraph
                  .replaceAll("{name}", site.name)
                  .replaceAll("{legalName}", site.legalName)
                  .replaceAll("{registration}", site.registration)
                  .replaceAll("{notPromise}", steps("notPromise"))}
                {section.h.startsWith("5.") ? (
                  <>
                    {" "}
                    <Link href="/privacy">{t("privacyLink")}</Link>
                  </>
                ) : null}
              </p>
            ))}
          </div>
        ))}
        <h2>15. {contact("title")}</h2>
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
