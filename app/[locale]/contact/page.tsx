import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WhatsAppIcon } from "@/components/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ topic?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  const path = locale === "af" ? "/af/contact" : "/contact";
  return {
    title: t("title"),
    description: t("description", {
      email: site.email,
      phone: site.whatsappDisplay,
      address: site.address,
    }),
    alternates: { canonical: path, languages: { en: "/contact", af: "/af/contact" } },
  };
}

export default async function ContactPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const query = await searchParams;
  const t = await getTranslations("contact");
  const custom = await getTranslations("custom");
  const interest = query.topic === "custom" ? custom("interest") : "";

  return (
    <section className="section">
      <div className="wrap">
        <div className="page-intro">
          <h1>{t("title")}</h1>
        </div>
        <p className="lede">{t("lede")}</p>
        <ul className="contact-list">
          <li>
            {t("email")} <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <a
              className="wa-text"
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="wa-inline" />
              {t("whatsappLine", { phone: site.whatsappDisplay })}
            </a>
          </li>
          <li>{site.address}</li>
        </ul>
        <SocialLinks />
        <ContactForm defaultInterest={interest} />
      </div>
    </section>
  );
}
