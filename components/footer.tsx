import { getTranslations } from "next-intl/server";
import { WhatsAppIcon } from "@/components/brand-icons";
import { BrandLogo } from "@/components/brand-logo";
import { SocialLinks } from "@/components/social-links";
import { Link } from "@/i18n/navigation";
import { site } from "@/lib/site";

export async function Footer() {
  const t = await getTranslations();

  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <Link className="footer-brand" href="/">
          <BrandLogo variant="footer" />
        </Link>
        <div className="lang-line left">
          <b>{site.languageLine}</b>
        </div>
        <h2>{t("nav.contact")}</h2>
        <ul className="contact-list">
          <li>
            {t("contact.email")}{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <a
              className="wa-text"
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="wa-inline" />
              {t("contact.whatsappLine", { phone: site.whatsappDisplay })}
            </a>
          </li>
          <li>{site.address}</li>
        </ul>
        <SocialLinks />
        <ul className="footer-nav">
          <li>
            <Link href="/">{t("nav.home")}</Link>
          </li>
          <li>
            <Link href="/shop">{t("nav.shop")}</Link>
          </li>
          <li>
            <Link href="/how-it-works">{t("nav.how")}</Link>
          </li>
          <li>
            <Link href="/custom-builds">{t("nav.custom")}</Link>
          </li>
          <li>
            <Link href="/about">{t("nav.about")}</Link>
          </li>
          <li>
            <Link href="/contact">{t("nav.contact")}</Link>
          </li>
          <li>
            <Link href="/privacy">{t("nav.privacy")}</Link>
          </li>
          <li>
            <Link href="/terms">{t("nav.terms")}</Link>
          </li>
        </ul>
        <p className="legal">{t("shop.legal")}</p>
      </div>
    </footer>
  );
}
