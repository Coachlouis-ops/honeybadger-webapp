import type { Metadata } from "next";
import Link from "next/link";
import { Ticker } from "@/components/ticker";
import { bannerLine } from "@/lib/banner";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: site.about,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Ticker />
      <section className="section">
        <div className="wrap">
          <div className="page-intro">
            <h1>About</h1>
          </div>
          <p className="lede">{site.about}</p>
          <div className="lang-line left">
            <b>{site.languageLine}</b>
          </div>
          <p className="standfirst" style={{ marginLeft: 0 }}>
            {bannerLine}
          </p>
          <p className="secondary-path">
            <Link href="/shop">See the shop</Link>
            {" · "}
            <Link href="/contact">Contact</Link>
          </p>
          <p className="legal">{site.legalLine}</p>
        </div>
      </section>
    </>
  );
}
