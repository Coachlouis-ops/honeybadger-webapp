import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Custom builds",
  description: site.customBuilds,
  alternates: { canonical: "/custom-builds" },
};

export default function CustomBuildsPage() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="page-intro">
          <h1>Custom builds</h1>
        </div>
        <p className="lede">{site.customBuilds}</p>
        <div id="ask">
          <ContactForm defaultInterest="Custom build" />
        </div>
      </div>
    </section>
  );
}
