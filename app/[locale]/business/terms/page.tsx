import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { businessTerms, legalDraftNote } from "@/lib/business-legal";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Terms and Conditions", robots: { index: false, follow: false } };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <article className="prose">
      <p className="draft-note">{legalDraftNote}</p>
      <h1>{businessTerms.title}</h1>
      <p>{businessTerms.updated}</p>
      <p>{businessTerms.intro}</p>
      {businessTerms.sections.map((section) => (
        <section key={section.h}>
          <h2>{section.h}</h2>
          {section.p.split("\n").map((line) => (
            <p key={line}>{line}</p>
          ))}
        </section>
      ))}
    </article>
  );
}
