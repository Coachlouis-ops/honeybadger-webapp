import Link from "next/link";
import { WhatsAppIcon } from "@/components/brand-icons";
import { BrandLogo } from "@/components/brand-logo";
import { SocialLinks } from "@/components/social-links";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <Link className="footer-brand" href="/">
          <BrandLogo variant="footer" />
        </Link>
        <div className="lang-line left">
          <b>{site.languageLine}</b>
        </div>
        <h2>Contact</h2>
        <ul className="contact-list">
          <li>
            Email{" "}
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
              WhatsApp {site.whatsappDisplay}
            </a>
          </li>
          <li>{site.address}</li>
        </ul>
        <SocialLinks />
        <ul className="footer-nav">
          <li>
            <Link href="/">Home</Link>
          </li>
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/privacy">Privacy</Link>
          </li>
          <li>
            <Link href="/terms">Terms</Link>
          </li>
        </ul>
        <p className="legal">{site.legalLine}</p>
      </div>
    </footer>
  );
}
