import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Afrikaans",
  description:
    "Wil jy jou eie besigheid hê? Die volledige Afrikaanse werf volg. Die Engelse werf is gereed.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/af" },
};

const afSteps = [
  {
    n: "1",
    title: "Kies ’n besigheid",
    body: "Blaai deur die winkel. Kyk wat elke stelsel doen, waarvoor dit gebou is, en waar anders dit gebruik kan word.",
  },
  {
    n: "2",
    title: "Doen aansoek om dit te bestuur",
    body: "As daardie item beskikbaar is, vul ’n kort vorm in. Ons praat. As dit pas, word jy die persoon wat dit bestuur.",
  },
  {
    n: "3",
    title: "Begin en groei",
    body: "Jy bestuur die besigheid. Ons kyk na die stelsel.",
  },
  {
    n: "4",
    title: "Dit is ingesluit",
    body: "Geen belegging, geen opstartkoste, geen maandelikse fooikontrakte nie. Al die tegnologie, sosiale bladsye en tegniese ondersteuning is ingesluit.",
  },
];

export default function AfrikaansPage() {
  return (
    <section className="section" lang="af">
      <div className="wrap">
        <p className="eyebrow">Honey Badger Technologies, Pretoria</p>
        <div className="page-intro">
          <h1>
            Wil jy jou eie besigheid hê? Voltyds of as ’n sylyn, kies een van ons
            rak af en begin.
          </h1>
        </div>
        <div className="lang-line left">
          <b>Doen besigheid in jou eie taal. Afrikaans en Engels.</b>
        </div>
        <p className="lede">
          Ons bied jou ’n besigheid wat ons reeds gebou het. Jou moontlike
          maatskappy lê in die winkelvenster en wag net dat jy begin. Al die
          tegnologie, sosiale bladsye en tegniese ondersteuning is ingesluit.
        </p>
        <p className="offer-line">
          Geen belegging, geen opstartkoste, geen maandelikse fooikontrakte nie.
        </p>
        <p className="not-this">
          Die res van die werf is nog in Engels. ’n Volledige Afrikaanse weergawe
          volg. Dit is nie ’n belofte van inkomste nie. Om ’n app te vat is nie ’n
          werk nie.
        </p>
        <div className="steps" style={{ marginTop: 20 }}>
          {afSteps.map((step) => (
            <article className={`step step-${step.n}`} key={step.n}>
              <div className="step-num">{step.n}</div>
              <h2>{step.title}</h2>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
        <p className="secondary-path">
          <Link href="/shop" hrefLang="en">
            Sien die winkel in Engels
          </Link>
        </p>
      </div>
    </section>
  );
}
