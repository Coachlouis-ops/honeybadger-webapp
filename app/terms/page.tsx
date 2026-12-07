import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms for the ${site.name} website. ${site.legalLine}`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="section">
      <div className="wrap prose">
        <h1>Terms</h1>
        <p>
          This website is operated by <strong>{site.legalName}</strong>{" "}
          (registration {site.registration}), a private company in South Africa.
        </p>
        <p>{site.legalLine}</p>

        <h2>1. What we do</h2>
        <p>
          {site.name} is a Pretoria software company. We build apps and systems,
          we show that technology in a public shop, and we still build systems
          to order. When an item is open, one person may apply to run it. No
          item on this site is open for applications yet.
        </p>
        <p>
          {site.notAPromise} The pages describe the technology. They are not an
          offer of a job, a salary, or a guaranteed result.
        </p>

        <h2>2. Delivery</h2>
        <p>
          Timing depends on the work. For a custom build, the steps and dates
          are agreed with you before the work starts. Ready-built items are not
          handed over until an application is open and both sides agree.
        </p>

        <h2>3. Where we work</h2>
        <p>
          Unless we agree otherwise in writing, the work is offered in South
          Africa. We may work with people outside South Africa where the law
          allows it.
        </p>

        <h2>4. Refunds</h2>
        <p>
          Custom work follows the agreement for that job, the work already done,
          and South African law. If we cannot deliver agreed work for a reason
          within our control, we will talk with you about a fair remedy.
        </p>

        <h2>5. Privacy</h2>
        <p>
          We take reasonable steps to protect personal information under the
          Protection of Personal Information Act (POPIA). Please read the{" "}
          <Link href="/privacy">privacy note</Link>.
        </p>

        <h2>6. Quotes and payment</h2>
        <p>
          This website does not take card payments. The businesses in the shop
          do not ask for an investment, a start-up cost, or a monthly fee
          contract. If you ask for custom work for a business you already run,
          that work is agreed in writing before it starts.
        </p>

        <h2>7. The website</h2>
        <p>
          We take reasonable care to keep this website working. We cannot
          promise that it will never be interrupted or that every visit is free
          of risk.
        </p>

        <h2>8. Your information</h2>
        <p>
          Information you send us is used to answer you, to do the work we agree,
          and to meet the law. We do not share it unless the law requires it or
          you agree.
        </p>

        <h2>9. Country and currency</h2>
        <p>
          The business is in South Africa. The businesses in the shop do not ask
          for an investment, a start-up cost, or a monthly fee contract.
        </p>

        <h2>10. Responsibility</h2>
        <p>
          We are responsible for the services we agree in writing. The shop
          pages are not that agreement.
        </p>

        <h2>11. The law that applies</h2>
        <p>The law of the Republic of South Africa applies to this website.</p>
        <p>
          Address for notices:
          <br />
          {site.address}
          <br />
          South Africa
        </p>

        <h2>12. Our work on this site</h2>
        <p>
          The words, the mark, and the systems described here stay ours unless a
          written agreement says otherwise.
        </p>

        <h2>13. Changes</h2>
        <p>
          We may update these terms. The date you rely on is the copy on the
          site when you use it.
        </p>

        <h2>14. Company</h2>
        <p>
          {site.legalName}
          <br />
          Registration {site.registration}
          <br />
          A private company in South Africa.
        </p>

        <h2>15. Contact</h2>
        <p>
          {site.address}
          <br />
          South Africa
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
