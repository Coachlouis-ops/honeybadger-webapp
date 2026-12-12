import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { businessPrivacy, legalDraftNote } from "@/lib/business-legal";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Privacy notice", robots: { index: false, follow: false } };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <article className="prose">
      <p className="draft-note">{legalDraftNote}</p>
      <h1>{businessPrivacy.title}</h1>
      <p>{businessPrivacy.updated}</p>
      <p>{businessPrivacy.intro}</p>
      {businessPrivacy.sections.map((section) => (
        <section key={section.h}>
          <h2>{section.h}</h2>
          {section.p.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </section>
      ))}
    </article>
  );
}
