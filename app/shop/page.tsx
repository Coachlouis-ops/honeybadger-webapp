import type { Metadata } from "next";
import { ShopGrid } from "@/components/shop-grid";
import { Ticker } from "@/components/ticker";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The shop",
  description: site.shopLede,
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <Ticker />
      <section className="section" id="shop">
        <div className="wrap">
          <div className="page-intro">
            <h1>The shop</h1>
          </div>
          <p className="lede">{site.shopLede}</p>
          <ShopGrid />
          <p className="not-this">{site.legalLine}</p>
        </div>
      </section>
    </>
  );
}
