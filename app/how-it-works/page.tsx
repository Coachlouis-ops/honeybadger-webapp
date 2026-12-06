import type { Metadata } from "next";
import Link from "next/link";
import { Steps } from "@/components/steps";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How it works",
  description: `Four simple steps. ${site.notAPromise}`,
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="page-intro">
          <h1>How it works</h1>
        </div>
        <p className="lede">Four simple steps.</p>
        <Steps />
        <p className="not-this">{site.notAPromise}</p>
        <p className="secondary-path">
          If you already have a business and need something built for you, see{" "}
          <Link href="/custom-builds">Custom builds</Link>.
        </p>
        <p className="legal">{site.legalLine}</p>
      </div>
    </section>
  );
}
