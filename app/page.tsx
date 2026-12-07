import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { ShopGrid } from "@/components/shop-grid";
import { Steps } from "@/components/steps";
import { Ticker } from "@/components/ticker";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Want a business of your own?",
  description: `${site.standfirst} ${site.offerLine}`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <BrandLogo variant="hero" />
          <p className="eyebrow">{site.eyebrow}</p>
          <h1>
            Want a <span className="ink-pink">business</span> of your{" "}
            <span className="ink-cyan">own</span>? Full-time or a side hustle,
            pick one off our <span className="ink-orange">shelf</span> and{" "}
            <span className="ink-lime">start</span>.
          </h1>
          <div className="lang-line">
            <b>{site.languageLine}</b>
          </div>
          <p className="standfirst">{site.standfirst}</p>
          <p className="offer-line">{site.offerLine}</p>
          <div className="btn-row">
            <a className="btn btn-primary" href="#shop">
              See the shop
            </a>
            <a className="btn btn-secondary" href="#how-it-works">
              How it works
            </a>
          </div>
        </div>
      </section>

      <Ticker />

      <section className="section" id="shop">
        <div className="wrap">
          <h2>The shop</h2>
          <p className="lede">{site.shopLede}</p>
          <ShopGrid />
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="wrap">
          <h2>How it works</h2>
          <p className="lede">Four simple steps.</p>
          <Steps />
          <p className="not-this">{site.notAPromise}</p>
          <p className="secondary-path">
            If you already have a business and need something built for you, see{" "}
            <Link href="/custom-builds">Custom builds</Link>.
          </p>
        </div>
      </section>

      <section className="section" id="custom-builds">
        <div className="wrap">
          <div className="teaser">
            <h2>Custom builds</h2>
            <p>{site.customBuilds}</p>
            <Link className="btn btn-secondary" href="/custom-builds">
              Ask about a custom build
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="about" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>About</h2>
          <p className="lede">{site.about}</p>
          <div className="lang-line left">
            <b>{site.languageLine}</b>
          </div>
        </div>
      </section>

      <Ticker hidden />
    </>
  );
}
