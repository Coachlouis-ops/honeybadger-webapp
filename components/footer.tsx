import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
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
            WhatsApp{" "}
            <a href={site.whatsappHref} rel="noopener noreferrer">
              {site.whatsappDisplay}
            </a>
          </li>
          <li>{site.address}</li>
        </ul>
        <ul className="footer-nav">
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
