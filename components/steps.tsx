import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function Steps() {
  const t = await getTranslations("steps");
  const steps = [
    { n: 1, title: t("s1t"), body: t("s1b") },
    { n: 2, title: t("s2t"), body: t("s2b") },
    { n: 3, title: t("s3t"), body: t("s3b") },
    { n: 4, title: t("s4t"), body: t("s4b") },
  ];

  return (
    <>
      <div className="steps">
        {steps.map((step, index) => (
          <div key={step.n} style={{ display: "contents" }}>
            <article className={`step step-${step.n}`}>
              <div className="step-num">{step.n}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
            {index < steps.length - 1 ? (
              <div className="arrow-down" aria-hidden="true">
                ↓
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <p className="not-this">{t("notPromise")}</p>
      <p className="secondary-path">
        {t.rich("custom", {
          link: (chunks) => <Link href="/custom-builds">{chunks}</Link>,
        })}
      </p>
    </>
  );
}
