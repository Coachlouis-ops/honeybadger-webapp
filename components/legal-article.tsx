import { businessPrivacy, businessTerms } from "@/lib/business-legal";
import { businessPrivacyAf, businessTermsAf } from "@/lib/business-legal-af";

function Paragraphs({ text }: { text: string }) {
  return text.split("\n\n").map((paragraph) => <p key={paragraph.slice(0, 48)}>{paragraph}</p>);
}

export function LegalArticle({
  kind,
  locale,
}: {
  kind: "terms" | "privacy";
  locale: string;
}) {
  const af = locale === "af";
  const privacy = kind === "privacy" ? (af ? businessPrivacyAf : businessPrivacy) : null;
  const doc = kind === "terms" ? (af ? businessTermsAf : businessTerms) : privacy!;

  return (
    <article className="prose">
      <h1>{doc.title}</h1>
      <p>{doc.updated}</p>
      <p>{doc.intro}</p>
      {doc.sections.map((section) => (
        <section key={section.h}>
          <h2>{section.h}</h2>
          <Paragraphs text={section.p} />
          {privacy && section.h.startsWith("8.") ? (
            <p>
              {privacy.regulator.name}
              <br />
              {privacy.regulator.siteLabel}:{" "}
              <a href={privacy.regulator.site} target="_blank" rel="noopener noreferrer">
                {privacy.regulator.site.replace("https://", "")}
              </a>
              <br />
              {privacy.regulator.complaintsLabel}:{" "}
              <a href={`mailto:${privacy.regulator.complaints}`}>{privacy.regulator.complaints}</a>
              <br />
              {privacy.regulator.enquiriesLabel}:{" "}
              <a href={`mailto:${privacy.regulator.enquiries}`}>{privacy.regulator.enquiries}</a>
              <br />
              {privacy.regulator.phoneLabel}:{" "}
              <a href={privacy.regulator.phoneHref}>{privacy.regulator.phone}</a>
            </p>
          ) : null}
        </section>
      ))}
    </article>
  );
}
