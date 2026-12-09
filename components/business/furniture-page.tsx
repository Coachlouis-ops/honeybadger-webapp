"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@/i18n/navigation";
import {
  formatRand,
  furnitureExample,
  furnitureExampleTotals,
} from "@/lib/furniture-earnings";

function More({ children }: { children: string }) {
  return (
    <details className="biz-more">
      <summary>Read more</summary>
      <p>{children}</p>
    </details>
  );
}

function Stack({
  parts,
  label,
  total,
  max,
}: {
  parts: { retainers: number; ads: number; leads: number };
  label: string;
  total: number;
  max: number;
}) {
  const height = Math.max(48, Math.round((220 * total) / max));
  return (
    <div className="biz-bar-col">
      <div className="biz-stack" style={{ height }} aria-hidden="true">
        <div className="biz-seg leads" style={{ flex: parts.leads }} />
        <div className="biz-seg ads" style={{ flex: parts.ads }} />
        <div className="biz-seg retainers" style={{ flex: parts.retainers }} />
      </div>
      <strong>{label}</strong>
      <span>About {formatRand(total)} a month</span>
    </div>
  );
}

export function FurniturePage() {
  const totals = furnitureExampleTotals();
  const max = Math.max(totals.low.total, totals.high.total);
  const example = furnitureExample;
  const [step, setStep] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const slides = [
    <section key="what" className="biz-section">
      <h2 ref={step === 0 ? headingRef : undefined} tabIndex={-1}>
        What it is
      </h2>
      <div className="biz-cards">
        <article className="biz-card">
          <b>Compare prices</b>
          <span>Many furniture suppliers, one search</span>
        </article>
        <article className="biz-card">
          <b>Search products</b>
          <span>Find the piece, then the price</span>
        </article>
        <article className="biz-card">
          <b>Straight to the supplier</b>
          <span>The enquiry does not sit with you</span>
        </article>
      </div>
      <More>
        Shoppers waste time and money hunting for the best furniture price. Small suppliers get
        lost next to big chains. This business puts those prices side by side. A shopper searches,
        compares, and the enquiry goes straight to the supplier.
      </More>
    </section>,
    <section key="who" className="biz-section">
      <h2 ref={step === 1 ? headingRef : undefined} tabIndex={-1}>
        Who it is for
      </h2>
      <div className="biz-cards">
        <article className="biz-card">
          <b>Shoppers</b>
          <span>Families, first homes, movers, landlords, offices</span>
        </article>
        <article className="biz-card">
          <b>Suppliers</b>
          <span>Small and medium suppliers and factories that want to be seen</span>
        </article>
      </div>
      <More>
        Shoppers want the best price. Suppliers want to be found. You run the place where those two
        meet. You do not keep the furniture, and you do not deliver it.
      </More>
    </section>,
    <section key="money" className="biz-section">
      <h2 ref={step === 2 ? headingRef : undefined} tabIndex={-1}>
        How you make money
      </h2>
      <p>Suppliers pay. Shoppers use it free.</p>
      <div className="biz-cards">
        <article className="biz-card">
          <b>Pay per lead</b>
          <span>A fee when a shopper enquiry arrives</span>
        </article>
        <article className="biz-card">
          <b>Monthly retainer</b>
          <span>A supplier pays to stay listed</span>
        </article>
        <article className="biz-card">
          <b>Commission on sales</b>
          <span>A share you and the supplier agree</span>
        </article>
        <article className="biz-card">
          <b>Ads</b>
          <span>Paid spots so a supplier stands out</span>
        </article>
      </div>
      <More>
        You choose what to offer and you set the prices. Shoppers never pay to search or compare.
        You can earn as soon as the first supplier signs and pays.
      </More>
    </section>,
    <section key="free" className="biz-section">
      <h2 ref={step === 3 ? headingRef : undefined} tabIndex={-1}>
        Free to start
      </h2>
      <p className="biz-badge">Free to start</p>
      <div className="biz-cards">
        <article className="biz-card">
          <b>Website</b>
          <span>Ready to go</span>
        </article>
        <article className="biz-card">
          <b>App</b>
          <span>Ready to go</span>
        </article>
        <article className="biz-card">
          <b>Social pages</b>
          <span>Ready to go</span>
        </article>
        <article className="biz-card">
          <b>Management system</b>
          <span>Leads and sales in one place</span>
        </article>
      </div>
      <More>
        You do not pay to start. The website, the app, the social pages and the management system
        are included and ready. There is no start-up cost and no monthly fee contract.
      </More>
    </section>,
    <section key="costs" className="biz-section">
      <h2 ref={step === 4 ? headingRef : undefined} tabIndex={-1}>
        Monthly costs
      </h2>
      <div className="biz-cards">
        <article className="biz-card">
          <b>No fixed bill</b>
          <span>Nothing is set in advance</span>
        </article>
        <article className="biz-card">
          <b>We talk</b>
          <span>Honey Badger’s share and your running costs</span>
        </article>
        <article className="biz-card">
          <b>We agree together</b>
          <span>It depends how hard you run it</span>
        </article>
      </div>
      <More>
        There is no fixed monthly bill. What Honey Badger keeps, and what it costs you to run the
        business, is agreed in a conversation. It depends on how intensely you run it.
      </More>
    </section>,
    <section key="earn" className="biz-section">
      <h2 ref={step === 5 ? headingRef : undefined} tabIndex={-1}>
        Example earnings
      </h2>
      <p className="biz-note">Example only, not a promise</p>
      <div
        className="biz-bars"
        aria-label={`Example earnings, low about ${formatRand(totals.low.total)} and high about ${formatRand(totals.high.total)} a month, before costs`}
      >
        <Stack parts={totals.low} label="Low example" total={totals.low.total} max={max} />
        <Stack parts={totals.high} label="High example" total={totals.high.total} max={max} />
      </div>
      <div className="biz-legend">
        <span>
          <i style={{ background: "#660af7" }} /> Retainers
        </span>
        <span>
          <i style={{ background: "#ff6b1a" }} /> Ads
        </span>
        <span>
          <i style={{ background: "#00d4ff" }} /> Leads
        </span>
      </div>
      <More>
        {`The low example is ${example.low.suppliers} suppliers on a ${formatRand(example.low.retainer)} monthly retainer (${formatRand(totals.low.retainers)}), ${example.low.adBuyers} ad buyers at ${formatRand(example.low.adPrice)} (${formatRand(totals.low.ads)}), and ${example.low.leads} leads at ${formatRand(example.leadPrice)} (${formatRand(totals.low.leads)}). The high example is ${example.high.suppliers} suppliers on a ${formatRand(example.high.retainer)} monthly retainer (${formatRand(totals.high.retainers)}), ${example.high.adBuyers} ad buyers at ${formatRand(example.high.adPrice)} (${formatRand(totals.high.ads)}), and ${example.high.leads} leads at ${formatRand(example.leadPrice)} (${formatRand(totals.high.leads)}). These amounts are before costs. Commission on sales sits on top, as a percentage or per item, by arrangement with each supplier. This is an example only, not a promise of income.`}
      </More>
    </section>,
    <section key="day" className="biz-section">
      <h2 ref={step === 6 ? headingRef : undefined} tabIndex={-1}>
        Your day
      </h2>
      <p className="biz-badge">Part-time or full-time</p>
      <div className="biz-cards">
        <article className="biz-card">
          <b>Sign new suppliers</b>
          <span>New shops and factories</span>
        </article>
        <article className="biz-card">
          <b>Keep prices current</b>
          <span>Suppliers stay happy</span>
        </article>
        <article className="biz-card">
          <b>Sell ads and retainers</b>
          <span>That is the paid work</span>
        </article>
        <article className="biz-card">
          <b>Promote</b>
          <span>Social pages</span>
        </article>
        <article className="biz-card">
          <b>Check the system</b>
          <span>Leads and sales</span>
        </article>
      </div>
      <More>
        How full the day is depends on you. Some people run it beside other work. Some people run
        it full-time. The system shows the leads and the sales. It does not do the selling for you.
      </More>
    </section>,
    <section key="fit" className="biz-section">
      <h2 ref={step === 7 ? headingRef : undefined} tabIndex={-1}>
        Who does well
      </h2>
      <p className="biz-badge">No furniture knowledge needed</p>
      <div className="biz-cards">
        <article className="biz-card">
          <b>Likes selling</b>
          <span>Happy to talk to business owners</span>
        </article>
        <article className="biz-card">
          <b>Keeps going</b>
          <span>A no is not the end of the day</span>
        </article>
        <article className="biz-card">
          <b>Follows up</b>
          <span>Organised, and on time</span>
        </article>
      </div>
      <More>
        You do not need to know furniture. You do need to enjoy talking to owners, to try again
        after a no, and to follow up when you said you would.
      </More>
    </section>,
    <section key="hb" className="biz-section">
      <h2 ref={step === 8 ? headingRef : undefined} tabIndex={-1}>
        What you get from Honey Badger
      </h2>
      <div className="biz-cards">
        <article className="biz-card">
          <b>Full set-up</b>
          <span>Site, app, social pages, system</span>
        </article>
        <article className="biz-card">
          <b>Training</b>
          <span>So you know how to run it</span>
        </article>
        <article className="biz-card">
          <b>Ongoing support</b>
          <span>Someone to ask</span>
        </article>
        <article className="biz-card">
          <b>Updates</b>
          <span>Maintenance included</span>
        </article>
        <article className="biz-card">
          <b>Pitch pack</b>
          <span>Sales scripts included</span>
        </article>
        <article className="biz-card">
          <b>Marketing help</b>
          <span>With smart automation</span>
        </article>
      </div>
      <More>
        Honey Badger sets the business up and stays with you. You still do the talking, the
        follow-up and the supplier care.
      </More>
    </section>,
    <section key="one" className="biz-section">
      <h2 ref={step === 9 ? headingRef : undefined} tabIndex={-1}>
        Only one owner
      </h2>
      <p className="biz-badge country">Only one owner in the country</p>
      <More>
        One person runs this furniture search for the whole country. It is not shared out town by
        town.
      </More>
    </section>,
    <section key="risks" className="biz-section">
      <h2 ref={step === 10 ? headingRef : undefined} tabIndex={-1}>
        Honest risks
      </h2>
      <div className="biz-cards">
        <article className="biz-card">
          <b>Suppliers first</b>
          <span>Income depends on who you sign</span>
        </article>
        <article className="biz-card">
          <b>You do the selling</b>
          <span>The system will not sell for you</span>
        </article>
        <article className="biz-card">
          <b>A slow start</b>
          <span>The first months can be quiet</span>
        </article>
        <article className="biz-card good">
          <b>No stock, no deliveries</b>
          <span>The supplier does that</span>
        </article>
      </div>
      <More>
        If suppliers do not join, there is little to earn. The tools do not replace your work. Plan
        for a quiet start. The good part: you never hold stock and you never run deliveries.
      </More>
    </section>,
    <section key="next" className="biz-section">
      <h2 ref={step === 11 ? headingRef : undefined} tabIndex={-1}>
        What happens next
      </h2>
      <div className="biz-cards">
        <article className="biz-card">
          <b>Confirmation email</b>
          <span>We got it</span>
        </article>
        <article className="biz-card">
          <b>Within 2 working days</b>
          <span>Honey Badger contacts you</span>
        </article>
        <article className="biz-card">
          <b>A call or a meeting</b>
          <span>We talk it through</span>
        </article>
      </div>
      <More>
        After you leave your details, you get a confirmation email. Honey Badger contacts you within
        2 working days for a call or a meeting.
      </More>
    </section>,
  ];

  useEffect(() => {
    if (step === 0) return;
    headingRef.current?.focus();
    document.querySelector(".biz-slides")?.scrollIntoView({ block: "start" });
  }, [step]);

  function onKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight" && step < slides.length - 1) {
      event.preventDefault();
      setStep(step + 1);
    }
    if (event.key === "ArrowLeft" && step > 0) {
      event.preventDefault();
      setStep(step - 1);
    }
  }

  const last = step === slides.length - 1;

  return (
    <div className="biz">
      <p className="biz-kicker">One business, furniture only</p>
      <h1 className="biz-title">Furniture supplier search</h1>
      <p>
        Shoppers compare furniture prices from many suppliers in one place, then send an enquiry
        straight to the supplier.
      </p>

      <div className="biz-strip" aria-label="Three steps">
        <div className="biz-step">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10" cy="10" r="6" fill="none" stroke="#660af7" strokeWidth="2" />
            <path d="M15 15l5 5" stroke="#660af7" strokeWidth="2" />
          </svg>
          <strong>Search</strong>
        </div>
        <div className="biz-step main">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 18V8M10 18V4M16 18v-6M22 18H2" fill="none" stroke="#2c1848" strokeWidth="2" />
          </svg>
          <strong>Compare prices</strong>
          <span>This is the main point</span>
        </div>
        <div className="biz-step">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16v10H7l-3 3V6z" fill="none" stroke="#ff2e93" strokeWidth="2" />
          </svg>
          <strong>Send enquiry</strong>
        </div>
      </div>

      <Link className="btn btn-primary btn-pulse" href="/business/furniture-supplier-search/test">
        Are you suitable for this business? Take a 1-minute test
      </Link>

      <div
        className="biz-slides"
        role="region"
        aria-roledescription="slideshow"
        aria-label="About this business"
        tabIndex={0}
        onKeyDown={onKeys}
      >
        <p className="biz-kicker" aria-live="polite">
          {step + 1} of {slides.length}
        </p>
        <div className="fit-progress" aria-hidden="true">
          <span style={{ width: `${((step + 1) / slides.length) * 100}%` }} />
        </div>
        {slides[step]}
        <div className="slide-nav">
          <button
            className="btn btn-secondary"
            type="button"
            disabled={step === 0}
            onClick={() => setStep((value) => Math.max(0, value - 1))}
          >
            Back
          </button>
          {last ? (
            <Link className="btn btn-primary" href="/business/furniture-supplier-search/interest">
              Leave your details
            </Link>
          ) : (
            <button className="btn btn-primary" type="button" onClick={() => setStep(step + 1)}>
              Next
            </button>
          )}
        </div>
        {last ? (
          <Link className="btn btn-primary btn-pulse" href="/business/furniture-supplier-search/test">
            Take the 1-minute test
          </Link>
        ) : null}
        <p className="fine">
          <Link href="/business/terms">Terms</Link>
          {" · "}
          <Link href="/business/privacy">Privacy notice</Link>
        </p>
      </div>
    </div>
  );
}
