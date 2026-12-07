import type { Metadata } from "next";
import { WhatsAppIcon } from "@/components/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Email ${site.email}, WhatsApp ${site.whatsappDisplay}, or send a message. ${site.address}`,
  alternates: { canonical: "/contact" },
};

type ContactPageProps = {
  searchParams: Promise<{ topic?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const query = await searchParams;
  const interest = query.topic === "custom" ? "Custom build" : "";

  return (
    <section className="section">
      <div className="wrap">
        <div className="page-intro">
          <h1>Contact</h1>
        </div>
        <p className="lede">
          Write to us, or message us on WhatsApp. We read every note.
        </p>
        <ul className="contact-list">
          <li>
            Email <a href={`mailto:${site.email}`}>{site.email}</a>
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
        <ContactForm defaultInterest={interest} />
      </div>
    </section>
  );
}
