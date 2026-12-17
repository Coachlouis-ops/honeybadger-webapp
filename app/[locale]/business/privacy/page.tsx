import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { businessPrivacy, legalDraftNote } from "@/lib/business-legal";
import { businessPrivacyAf } from "@/lib/business-legal-af";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Privacy notice", robots: { index: false, follow: false } };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = locale === "af" ? businessPrivacyAf : businessPrivacy;
  const note = locale === "af"
    ? "Konsep. ’n Prokureur moet dit nagaan voor dit op die openbare webwerf kom. Dinge in [vierkantige hakies] moet nog ingevul of bevestig word."
    : legalDraftNote;
  return (
    <article className="prose">
      <p className="draft-note">{note}</p>
      <h1>{copy.title}</h1>
      <p>{copy.updated}</p>
      <p>{copy.intro}</p>
      {copy.sections.map((section) => (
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
