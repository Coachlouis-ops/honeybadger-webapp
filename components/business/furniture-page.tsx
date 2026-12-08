import { Link } from "@/i18n/navigation";

function More({ children }: { children: string }) {
  return (
    <details className="biz-more">
      <summary>Read more</summary>
      <p>{children}</p>
    </details>
  );
}

const low = { retainers: 125000, ads: 2500, leads: 15000 };
const high = { retainers: 500000, ads: 10000, leads: 15000 };
const max = 525000;

function Stack({
  parts,
  label,
  total,
}: {
  parts: { retainers: number; ads: number; leads: number };
  label: string;
  total: string;
}) {
  const height = Math.round((220 * (parts.retainers + parts.ads + parts.leads)) / max);
  return (
    <div className="biz-bar-col">
      <div className="biz-stack" style={{ height }} aria-hidden="true">
        <div className="biz-seg leads" style={{ flex: parts.leads }} />
        <div className="biz-seg ads" style={{ flex: parts.ads }} />
        <div className="biz-seg retainers" style={{ flex: parts.retainers }} />
      </div>
      <strong>{label}</strong>
      <span>{total} a month</span>
    </div>
  );
}

export function FurniturePage() {
  return (
    <div className="biz">
      <p className="biz-kicker">One business, furniture only</p>
      <h1>Furniture supplier search</h1>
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

      <p>
        <Link className="btn btn-primary" href="/business/furniture-supplier-search/test">
          Are you suitable for this business? Take a 1-minute test
        </Link>
      </p>

      <section className="biz-section">
        <h2>What it is</h2>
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
      </section>

      <section className="biz-section">
        <h2>Who it is for</h2>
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
          Shoppers want the best price. Suppliers want to be found. You run the place where those
          two meet. You do not keep the furniture, and you do not deliver it.
        </More>
      </section>

      <section className="biz-section">
        <h2>How you make money</h2>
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
      </section>

      <section className="biz-section">
        <h2>Free to start</h2>
        <p className="biz-badge">Free to start</p>
        <div className="biz-cards">
          <article className="biz-card"><b>Website</b><span>Ready to go</span></article>
          <article className="biz-card"><b>App</b><span>Ready to go</span></article>
          <article className="biz-card"><b>Social pages</b><span>Ready to go</span></article>
          <article className="biz-card"><b>Management system</b><span>Leads and sales in one place</span></article>
        </div>
        <More>
          You do not pay to start. The website, the app, the social pages and the management system
          are included and ready. There is no start-up cost and no monthly fee contract.
        </More>
      </section>

      <section className="biz-section">
        <h2>Monthly costs</h2>
        <div className="biz-cards">
          <article className="biz-card"><b>No fixed bill</b><span>Nothing is set in advance</span></article>
          <article className="biz-card"><b>We talk</b><span>Honey Badger’s share and your running costs</span></article>
          <article className="biz-card"><b>We agree together</b><span>It depends how hard you run it</span></article>
        </div>
        <More>
          There is no fixed monthly bill. What Honey Badger keeps, and what it costs you to run the
          business, is agreed in a conversation. It depends on how intensely you run it.
        </More>
      </section>

      <section className="biz-section">
        <h2>Example earnings</h2>
        <p className="biz-note">Example only, not a promise</p>
        <div className="biz-bars" aria-label="Example earnings, low about R142,500 and high about R525,000 a month, before costs">
          <Stack parts={low} label="Low example" total="About R142,500" />
          <Stack parts={high} label="High example" total="About R525,000" />
        </div>
        <div className="biz-legend">
          <span><i style={{ background: "#660af7" }} /> Retainers</span>
          <span><i style={{ background: "#ff6b1a" }} /> Ads</span>
          <span><i style={{ background: "#00d4ff" }} /> Leads</span>
        </div>
        <More>
          The picture uses 50 suppliers, 10 ad buyers and 1,000 leads at R15. The low example is
          retainers at R2,500 (R125,000), ads at R250 (R2,500) and leads (R15,000). The high example
          is retainers at R10,000 (R500,000), ads at R1,000 (R10,000) and the same leads (R15,000).
          These amounts are before costs. Commission on sales sits on top, as a percentage or per
          item, by arrangement. This is an example only, not a promise of income.
        </More>
      </section>

      <section className="biz-section">
        <h2>Your day</h2>
        <p className="biz-badge">Part-time or full-time</p>
        <div className="biz-cards">
          <article className="biz-card"><b>Sign suppliers</b><span>New shops and factories</span></article>
          <article className="biz-card"><b>Keep prices current</b><span>Suppliers stay happy</span></article>
          <article className="biz-card"><b>Sell ads and retainers</b><span>That is the paid work</span></article>
          <article className="biz-card"><b>Promote</b><span>Social pages</span></article>
          <article className="biz-card"><b>Check the system</b><span>Leads and sales</span></article>
        </div>
        <More>
          How full the day is depends on you. Some people run it beside other work. Some people run
          it full-time. The system shows the leads and the sales. It does not do the selling for you.
        </More>
      </section>

      <section className="biz-section">
        <h2>Who does well</h2>
        <p className="biz-badge">No furniture knowledge needed</p>
        <div className="biz-cards">
          <article className="biz-card"><b>Likes selling</b><span>Happy to talk to business owners</span></article>
          <article className="biz-card"><b>Keeps going</b><span>A no is not the end of the day</span></article>
          <article className="biz-card"><b>Follows up</b><span>Organised, and on time</span></article>
        </div>
        <More>
          You do not need to know furniture. You do need to enjoy talking to owners, to try again
          after a no, and to follow up when you said you would.
        </More>
      </section>

      <section className="biz-section">
        <h2>What you get from Honey Badger</h2>
        <div className="biz-cards">
          <article className="biz-card"><b>Full set-up</b><span>Site, app, social pages, system</span></article>
          <article className="biz-card"><b>Training</b><span>So you know how to run it</span></article>
          <article className="biz-card"><b>Ongoing support</b><span>Someone to ask</span></article>
          <article className="biz-card"><b>Updates</b><span>Maintenance included</span></article>
          <article className="biz-card"><b>Pitch pack</b><span>Sales scripts included</span></article>
          <article className="biz-card"><b>Marketing help</b><span>With smart automation</span></article>
        </div>
        <More>
          Honey Badger sets the business up and stays with you. You still do the talking, the
          follow-up and the supplier care.
        </More>
      </section>

      <p className="biz-badge country">Only one owner in the country</p>

      <section className="biz-section">
        <h2>Honest risks</h2>
        <div className="biz-cards">
          <article className="biz-card"><b>Suppliers first</b><span>Income depends on who you sign</span></article>
          <article className="biz-card"><b>You do the selling</b><span>The system will not sell for you</span></article>
          <article className="biz-card"><b>A slow start</b><span>The first months can be quiet</span></article>
          <article className="biz-card good"><b>No stock, no deliveries</b><span>The supplier does that</span></article>
        </div>
        <More>
          If suppliers do not join, there is little to earn. The tools do not replace your work.
          Plan for a quiet start. The good part: you never hold stock and you never run deliveries.
        </More>
      </section>

      <section className="biz-section">
        <h2>What happens next</h2>
        <div className="biz-cards">
          <article className="biz-card"><b>Confirmation email</b><span>We got it</span></article>
          <article className="biz-card"><b>Within 2 working days</b><span>Honey Badger contacts you</span></article>
          <article className="biz-card"><b>A call or a meeting</b><span>We talk it through</span></article>
        </div>
      </section>

      <Link className="btn btn-primary" href="/business/furniture-supplier-search/test">
        Are you suitable for this business? Take a 1-minute test
      </Link>
      <Link className="btn btn-secondary" href="/business/furniture-supplier-search/interest">
        Leave your details
      </Link>
      <p className="fine">
        <Link href="/business/terms">Terms</Link>
        {" · "}
        <Link href="/business/privacy">Privacy notice</Link>
      </p>
    </div>
  );
}
