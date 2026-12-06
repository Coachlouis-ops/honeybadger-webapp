import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Honey Badger Technologies uses the details you send on the contact form, and how to see, correct, or delete them.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="wrap prose">
        <h1>Privacy</h1>
        <p>
          {site.legalName} (registration {site.registration}) respects the
          Protection of Personal Information Act (POPIA). This note is about
          this website.
        </p>
        <h2>What you can send us</h2>
        <p>
          If you use the contact form, we receive the name, email, phone,
          company, topic, and message you type, and a record that you agreed we
          may use those details to reply. You choose what to write.
        </p>
        <p>
          Please do not send banking details or an identity number. This form
          does not ask for them, and we do not want them here.
        </p>
        <h2>How we use it</h2>
        <p>
          We use these details to read your message and to contact you about
          it. We will not sell this information, and we will not use it for
          anything else without a lawful reason.
        </p>
        <p>
          The message is emailed to {site.email} so we can reply. We do not use
          this site to follow you around the web.
        </p>
        <h2>See, correct, or delete your details</h2>
        <p>
          You can ask to see, correct, or delete your details, or withdraw your
          consent, by emailing{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <h2>Contact</h2>
        <p>
          {site.address}
          <br />
          Email <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          WhatsApp{" "}
          <a href={site.whatsappHref} rel="noopener noreferrer">
            {site.whatsappDisplay}
          </a>
        </p>
      </div>
    </section>
  );
}
