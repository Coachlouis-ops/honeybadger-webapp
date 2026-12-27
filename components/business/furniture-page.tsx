"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  formatRand,
  furnitureExample,
  furnitureExampleTotals,
} from "@/lib/furniture-earnings";

function More({ children, label }: { children: string; label: string }) {
  return (
    <details className="biz-more">
      <summary>{label}</summary>
      <p>{children}</p>
    </details>
  );
}

function Stack({
  parts,
  label,
  total,
  max,
  amountLabel,
}: {
  parts: { retainers: number; ads: number; leads: number };
  label: string;
  total: number;
  max: number;
  amountLabel: string;
}) {
  const height = Math.max(48, Math.round((220 * total) / max));
  return (
    <div className="biz-bar-col">
      <div className="biz-stack" style={{ height }} aria-hidden="true">
        <div className="biz-seg leads" style={{ flex: parts.leads }} />
        <div className="biz-seg ads" style={{ flex: parts.ads }} />
        <div className="biz-seg retainers" style={{ flex: parts.retainers }} />
      </div>
      <strong>{label}</strong>
      <span>{amountLabel}</span>
    </div>
  );
}

export function FurniturePage() {
  const t = useTranslations("biz");
  const af = useLocale() === "af";
  const tx = (en: string, afr: string) => (af ? afr : en);
  const totals = furnitureExampleTotals();
  const max = Math.max(totals.low.total, totals.high.total);
  const example = furnitureExample;
  const [step, setStep] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const slides = [
    <section key="what" className="biz-section">
      <h2 ref={step === 0 ? headingRef : undefined} tabIndex={-1}>
        {tx("What it is", "Wat dit is")}
      </h2>
      <div className="biz-cards">
        <article className="biz-card">
          <b>{tx("Compare prices", "Vergelyk pryse")}</b>
          <span>{tx("Many furniture suppliers, one search", "Baie meubelverskaffers, een soektog")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Search products", "Soek produkte")}</b>
          <span>{tx("Find the piece, then the price", "Kry die stuk, dan die prys")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Straight to the supplier", "Reguit na die verskaffer")}</b>
          <span>{tx("The enquiry does not sit with you", "Die navraag bly nie by jou nie")}</span>
        </article>
      </div>
      <More label={t("more")}>
        {tx(
          "Shoppers waste time and money hunting for the best furniture price. Small suppliers get lost next to big chains. This business puts those prices side by side. A shopper searches, compares, and the enquiry goes straight to the supplier.",
          "Kopers mors tyd en geld om die beste meubelprys te soek. Klein verskaffers raak weg langs die groot kettings. Hierdie besigheid sit daardie pryse langs mekaar. ’n Koper soek, vergelyk, en die navraag gaan reguit na die verskaffer.",
        )}
      </More>
    </section>,
    <section key="who" className="biz-section">
      <h2 ref={step === 1 ? headingRef : undefined} tabIndex={-1}>
        {tx("Who it is for", "Vir wie dit is")}
      </h2>
      <div className="biz-cards">
        <article className="biz-card">
          <b>{tx("Shoppers", "Kopers")}</b>
          <span>{tx("Families, first homes, movers, landlords, offices", "Gesinne, eerste huise, mense wat trek, verhuurders, kantore")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Suppliers", "Verskaffers")}</b>
          <span>{tx("Small and medium suppliers and factories that want to be seen", "Klein en medium verskaffers en fabrieke wat gesien wil word")}</span>
        </article>
      </div>
      <More label={t("more")}>
        {tx(
          "Shoppers want the best price. Suppliers want to be found. You run the place where those two meet. You do not keep the furniture, and you do not deliver it.",
          "Kopers wil die beste prys hê. Verskaffers wil gekry word. Jy bestuur die plek waar die twee mekaar kry. Jy hou nie die meubels nie, en jy lewer dit nie af nie.",
        )}
      </More>
    </section>,
    <section key="money" className="biz-section">
      <h2 ref={step === 2 ? headingRef : undefined} tabIndex={-1}>
        {tx("How you make money", "Hoe jy geld maak")}
      </h2>
      <p>{tx("Suppliers pay. Shoppers use it free.", "Verskaffers betaal. Kopers gebruik dit gratis.")}</p>
      <div className="biz-cards">
        <article className="biz-card">
          <b>{tx("Pay per lead", "Betaal per navraag")}</b>
          <span>{tx("A fee when a shopper enquiry arrives", "’n Fooi wanneer ’n koper se navraag inkom")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Monthly retainer", "Maandelikse houbedrag")}</b>
          <span>{tx("A supplier pays to stay listed", "’n Verskaffer betaal om gelys te bly")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Commission on sales", "Kommissie op verkope")}</b>
          <span>{tx("A share you and the supplier agree", "’n Deel waarop jy en die verskaffer saamstem")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Ads", "Advertensies")}</b>
          <span>{tx("Paid spots so a supplier stands out", "Betaalde plekke sodat ’n verskaffer uitstaan")}</span>
        </article>
      </div>
      <More label={t("more")}>
        {tx(
          "You choose what to offer and you set the prices. Shoppers never pay to search or compare. You can earn as soon as the first supplier signs and pays.",
          "Jy kies wat jy aanbied en jy bepaal die pryse. Kopers betaal nooit om te soek of te vergelyk nie. Jy kan verdien sodra die eerste verskaffer inteken en betaal.",
        )}
      </More>
    </section>,
    <section key="free" className="biz-section">
      <h2 ref={step === 3 ? headingRef : undefined} tabIndex={-1}>
        {tx("Free to start", "Gratis om te begin")}
      </h2>
      <p className="biz-badge">{tx("Free to start", "Gratis om te begin")}</p>
      <div className="biz-cards">
        <article className="biz-card">
          <b>{tx("Website", "Webwerf")}</b>
          <span>{tx("Ready to go", "Gereed om te begin")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("App", "Toep")}</b>
          <span>{tx("Ready to go", "Gereed om te begin")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Social pages", "Sosiale bladsye")}</b>
          <span>{tx("Ready to go", "Gereed om te begin")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Management system", "Bestuurstelsel")}</b>
          <span>{tx("Leads and sales in one place", "Navrae en verkope op een plek")}</span>
        </article>
      </div>
      <More label={t("more")}>
        {tx(
          "You do not pay to start. The website, the app, the social pages and the management system are included and ready. There is no start-up cost and no monthly fee contract.",
          "Jy betaal niks om te begin nie. Die webwerf, die toep, die sosiale bladsye en die bestuurstelsel is ingesluit en gereed. Geen begin koste, geen kapitaal benodig, geen vaste kontrak fooie.",
        )}
      </More>
    </section>,
    <section key="costs" className="biz-section">
      <h2 ref={step === 4 ? headingRef : undefined} tabIndex={-1}>
        {tx("Monthly costs", "Maandelikse koste")}
      </h2>
      <div className="biz-cards">
        <article className="biz-card">
          <b>{tx("No fixed bill", "Geen vaste rekening nie")}</b>
          <span>{tx("Nothing is set in advance", "Niks word vooruit vasgemaak nie")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("We talk", "Ons praat")}</b>
          <span>{tx("Honey Badger’s share and your running costs", "Honey Badger se deel en jou lopende koste")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("We agree together", "Ons stem saam")}</b>
          <span>{tx("It depends how hard you run it", "Dit hang af van hoe hard jy dit bestuur")}</span>
        </article>
      </div>
      <More label={t("more")}>
        {tx(
          "There is no fixed monthly bill. What Honey Badger keeps, and what it costs you to run the business, is agreed in a conversation. It depends on how intensely you run it.",
          "Daar is geen vaste maandelikse rekening nie. Wat Honey Badger hou, en wat dit jou kos om die besigheid te bestuur, word in ’n gesprek ooreengekom. Dit hang af van hoe hard jy dit bestuur.",
        )}
      </More>
    </section>,
    <section key="earn" className="biz-section">
      <h2 ref={step === 5 ? headingRef : undefined} tabIndex={-1}>
        {tx("Example earnings", "Voorbeeldverdienste")}
      </h2>
      <p className="biz-note">{t("example")}</p>
      <div
        className="biz-bars"
        aria-label={`Example earnings, low about ${formatRand(totals.low.total)} and high about ${formatRand(totals.high.total)} a month, before costs`}
      >
        <Stack
          parts={totals.low}
          label={t("lowExample")}
          total={totals.low.total}
          max={max}
          amountLabel={t("aboutMonth", { amount: formatRand(totals.low.total) })}
        />
        <Stack
          parts={totals.high}
          label={t("highExample")}
          total={totals.high.total}
          max={max}
          amountLabel={t("aboutMonth", { amount: formatRand(totals.high.total) })}
        />
      </div>
      <div className="biz-legend">
        <span>
          <i style={{ background: "#660af7" }} /> {t("retainers")}
        </span>
        <span>
          <i style={{ background: "#ff6b1a" }} /> {t("ads")}
        </span>
        <span>
          <i style={{ background: "#00d4ff" }} /> {t("leads")}
        </span>
      </div>
      <More label={t("more")}>
        {tx(
          `The low example is ${example.low.suppliers} suppliers on a ${formatRand(example.low.retainer)} monthly retainer (${formatRand(totals.low.retainers)}), ${example.low.adBuyers} ad buyers at ${formatRand(example.low.adPrice)} (${formatRand(totals.low.ads)}), and ${example.low.leads} leads at ${formatRand(example.leadPrice)} (${formatRand(totals.low.leads)}). The high example is ${example.high.suppliers} suppliers on a ${formatRand(example.high.retainer)} monthly retainer (${formatRand(totals.high.retainers)}), ${example.high.adBuyers} ad buyers at ${formatRand(example.high.adPrice)} (${formatRand(totals.high.ads)}), and ${example.high.leads} leads at ${formatRand(example.leadPrice)} (${formatRand(totals.high.leads)}). These amounts are before costs. Commission on sales sits on top, as a percentage or per item, by arrangement with each supplier. This is an example only, not a promise of income.`,
          `Die lae voorbeeld is ${example.low.suppliers} verskaffers op ’n ${formatRand(example.low.retainer)} maandelikse houbedrag (${formatRand(totals.low.retainers)}), ${example.low.adBuyers} advertensiekopers teen ${formatRand(example.low.adPrice)} (${formatRand(totals.low.ads)}), en ${example.low.leads} navrae teen ${formatRand(example.leadPrice)} (${formatRand(totals.low.leads)}). Die hoë voorbeeld is ${example.high.suppliers} verskaffers op ’n ${formatRand(example.high.retainer)} maandelikse houbedrag (${formatRand(totals.high.retainers)}), ${example.high.adBuyers} advertensiekopers teen ${formatRand(example.high.adPrice)} (${formatRand(totals.high.ads)}), en ${example.high.leads} navrae teen ${formatRand(example.leadPrice)} (${formatRand(totals.high.leads)}). Hierdie bedrae is voor koste. Kommissie op verkope kom bo-op, as ’n persentasie of per item, soos jy met elke verskaffer reël. Slegs ’n voorbeeld, nie ’n belofte nie.`,
        )}
      </More>
    </section>,
    <section key="day" className="biz-section">
      <h2 ref={step === 6 ? headingRef : undefined} tabIndex={-1}>
        {tx("Your day", "Jou dag")}
      </h2>
      <p className="biz-badge">{tx("Part-time or full-time", "Deeltyds of voltyds")}</p>
      <div className="biz-cards">
        <article className="biz-card">
          <b>{tx("Sign new suppliers", "Teken nuwe verskaffers")}</b>
          <span>{tx("New shops and factories", "Nuwe winkels en fabrieke")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Keep prices current", "Hou pryse op datum")}</b>
          <span>{tx("Suppliers stay happy", "Verskaffers bly tevrede")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Sell ads and retainers", "Verkoop advertensies en houbedrae")}</b>
          <span>{tx("That is the paid work", "Dit is die betaalde werk")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Promote", "Bemark")}</b>
          <span>{tx("Social pages", "Sosiale bladsye")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Check the system", "Kyk na die stelsel")}</b>
          <span>{tx("Leads and sales", "Navrae en verkope")}</span>
        </article>
      </div>
      <More label={t("more")}>
        {tx(
          "How full the day is depends on you. Some people run it beside other work. Some people run it full-time. The system shows the leads and the sales. It does not do the selling for you.",
          "Hoe vol die dag is, hang van jou af. Party mense bestuur dit langs ander werk. Party mense doen dit voltyds. Die stelsel wys die navrae en die verkope. Dit verkoop nie vir jou nie.",
        )}
      </More>
    </section>,
    <section key="fit" className="biz-section">
      <h2 ref={step === 7 ? headingRef : undefined} tabIndex={-1}>
        {tx("Who does well", "Wie dit goed doen")}
      </h2>
      <p className="biz-badge">{tx("No furniture knowledge needed", "Jy hoef nie meubels te ken nie")}</p>
      <div className="biz-cards">
        <article className="biz-card">
          <b>{tx("Likes selling", "Hou van verkoop")}</b>
          <span>{tx("Happy to talk to business owners", "Praat graag met besigheidseienaars")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Keeps going", "Hou aan")}</b>
          <span>{tx("A no is not the end of the day", "’n Nee is nie die einde van die dag nie")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Follows up", "Volg op")}</b>
          <span>{tx("Organised, and on time", "Georganiseerd, en betyds")}</span>
        </article>
      </div>
      <More label={t("more")}>
        {tx(
          "You do not need to know furniture. You do need to enjoy talking to owners, to try again after a no, and to follow up when you said you would.",
          "Jy hoef nie meubels te ken nie. Jy moet daarvan hou om met eienaars te praat, weer probeer ná ’n nee, en opvolg wanneer jy gesê het jy sal.",
        )}
      </More>
    </section>,
    <section key="hb" className="biz-section">
      <h2 ref={step === 8 ? headingRef : undefined} tabIndex={-1}>
        {tx("What you get from Honey Badger", "Wat jy van Honey Badger kry")}
      </h2>
      <div className="biz-cards">
        <article className="biz-card">
          <b>{tx("Full set-up", "Volle opstelling")}</b>
          <span>{tx("Site, app, social pages, system", "Webwerf, toep, sosiale bladsye, stelsel")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Training", "Opleiding")}</b>
          <span>{tx("So you know how to run it", "Sodat jy weet hoe om dit te bestuur")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Ongoing support", "Deurlopende hulp")}</b>
          <span>{tx("Someone to ask", "Iemand om te vra")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Updates", "Opdaterings")}</b>
          <span>{tx("Maintenance included", "Onderhoud is ingesluit")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Pitch pack", "Verkooppakket")}</b>
          <span>{tx("Sales scripts included", "Verkoopnotas is ingesluit")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Marketing help", "Bemarkingshulp")}</b>
          <span>{tx("With smart automation", "Met slim outomatisering")}</span>
        </article>
      </div>
      <More label={t("more")}>
        {tx(
          "Honey Badger sets the business up and stays with you. You still do the talking, the follow-up and the supplier care.",
          "Honey Badger stel die besigheid op en bly by jou. Jy doen steeds die praat, die opvolg en die sorg vir verskaffers.",
        )}
      </More>
    </section>,
    <section key="one" className="biz-section">
      <h2 ref={step === 9 ? headingRef : undefined} tabIndex={-1}>
        {tx("Only one owner", "Net een eienaar")}
      </h2>
      <p className="biz-badge country">{tx("Only one owner in the country", "Net een eienaar in die land")}</p>
      <More label={t("more")}>
        {tx(
          "One person runs this furniture search for the whole country. It is not shared out town by town.",
          "Een mens bestuur hierdie meubelsoektog vir die hele land. Dit word nie dorp vir dorp uitgedeel nie.",
        )}
      </More>
    </section>,
    <section key="risks" className="biz-section">
      <h2 ref={step === 10 ? headingRef : undefined} tabIndex={-1}>
        {tx("Honest risks", "Eerlike risiko’s")}
      </h2>
      <div className="biz-cards">
        <article className="biz-card">
          <b>{tx("Suppliers first", "Eers verskaffers")}</b>
          <span>{tx("Income depends on who you sign", "Inkomste hang af van wie jy inteken")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("You do the selling", "Jy doen die verkoop")}</b>
          <span>{tx("The system will not sell for you", "Die stelsel verkoop nie vir jou nie")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("A slow start", "’n Stadige begin")}</b>
          <span>{tx("The first months can be quiet", "Die eerste maande kan stil wees")}</span>
        </article>
        <article className="biz-card good">
          <b>{tx("No stock, no deliveries", "Geen voorraad, geen aflewerings")}</b>
          <span>{tx("The supplier does that", "Die verskaffer doen dit")}</span>
        </article>
      </div>
      <More label={t("more")}>
        {tx(
          "If suppliers do not join, there is little to earn. The tools do not replace your work. Plan for a quiet start. The good part: you never hold stock and you never run deliveries.",
          "As verskaffers nie aansluit nie, is daar min om te verdien. Die gereedskap doen nie jou werk nie. Beplan vir ’n stil begin. Die goeie deel: jy hou nooit voorraad nie en jy doen nooit aflewerings nie.",
        )}
      </More>
    </section>,
    <section key="next" className="biz-section">
      <h2 ref={step === 11 ? headingRef : undefined} tabIndex={-1}>
        {tx("What happens next", "Wat volgende gebeur")}
      </h2>
      <div className="biz-cards">
        <article className="biz-card">
          <b>{tx("Confirmation email", "Bevestiging-e-pos")}</b>
          <span>{tx("We got it", "Ons het dit")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("Within 2 working days", "Binne 2 werksdae")}</b>
          <span>{tx("Honey Badger contacts you", "Honey Badger kontak jou")}</span>
        </article>
        <article className="biz-card">
          <b>{tx("A call or a meeting", "’n Oproep of ’n afspraak")}</b>
          <span>{tx("We talk it through", "Ons praat dit deur")}</span>
        </article>
      </div>
      <More label={t("more")}>
        {tx(
          "After you leave your details, you get a confirmation email. Honey Badger contacts you within 2 working days for a call or a meeting.",
          "Nadat jy jou besonderhede gelos het, kry jy ’n bevestiging-e-pos. Honey Badger kontak jou binne 2 werksdae vir ’n oproep of ’n afspraak.",
        )}
      </More>
    </section>,
  ];

  useEffect(() => {
    if (step === 0) return;
    headingRef.current?.focus();
    document.querySelector(".biz-slides")?.scrollIntoView({ block: "start" });
  }, [step]);

  function onKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight" && step < slides.length - 1) {
      event.preventDefault();
      setStep(step + 1);
    }
    if (event.key === "ArrowLeft" && step > 0) {
      event.preventDefault();
      setStep(step - 1);
    }
  }

  const last = step === slides.length - 1;

  return (
    <div className="biz">
      <p className="biz-kicker">{tx("One business, furniture only", "Een besigheid, net meubels")}</p>
      <h1 className="biz-title">{tx("Furniture supplier search", "Meubelverskaffer-soektog")}</h1>
      <p>
        {tx(
          "Shoppers compare furniture prices from many suppliers in one place, then send an enquiry straight to the supplier.",
          "Kopers vergelyk meubelpryse van baie verskaffers op een plek, en stuur dan ’n navraag direk na die verskaffer.",
        )}
      </p>
      <Image
        className="biz-hero shop"
        src="/shop/01-multi-supplier-600.webp"
        alt={tx(
          "A laptop on a desk showing a furniture search, with tiles for searching, comparing suppliers, and asking for information.",
          "’n Skootrekenaar op ’n tafel wat ’n meubelsoektog wys, met teëls om te soek, verskaffers te vergelyk, en inligting te vra.",
        )}
        width={600}
        height={450}
        sizes="(max-width: 800px) 100vw, 640px"
        priority
      />

      <div className="biz-strip" aria-label={tx("Three steps", "Drie stappe")}>
        <div className="biz-step">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10" cy="10" r="6" fill="none" stroke="#660af7" strokeWidth="2" />
            <path d="M15 15l5 5" stroke="#660af7" strokeWidth="2" />
          </svg>
          <strong>{tx("Search", "Soek")}</strong>
        </div>
        <div className="biz-step main">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 18V8M10 18V4M16 18v-6M22 18H2" fill="none" stroke="#2c1848" strokeWidth="2" />
          </svg>
          <strong>{tx("Compare prices", "Vergelyk pryse")}</strong>
          <span>{tx("This is the main point", "Dit is die hoofpunt")}</span>
        </div>
        <div className="biz-step">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16v10H7l-3 3V6z" fill="none" stroke="#ff2e93" strokeWidth="2" />
          </svg>
          <strong>{tx("Send enquiry", "Stuur navraag")}</strong>
        </div>
      </div>

      <Link className="btn btn-primary btn-pulse" href="/business/furniture-supplier-search/test">
        {t("testCta")}
      </Link>

      <div
        className="biz-slides"
        role="region"
        aria-roledescription="slideshow"
        aria-label={t("about")}
        tabIndex={0}
        onKeyDown={onKeys}
      >
        <p className="biz-kicker" aria-live="polite">
          {t("count", { n: step + 1, total: slides.length })}
        </p>
        <div className="fit-progress" aria-hidden="true">
          <span style={{ width: `${((step + 1) / slides.length) * 100}%` }} />
        </div>
        {slides[step]}
        <div className="slide-nav">
          <button
            className="btn btn-secondary"
            type="button"
            disabled={step === 0}
            onClick={() => setStep((value) => Math.max(0, value - 1))}
          >
            {t("back")}
          </button>
          {last ? (
            <Link className="btn btn-primary" href="/business/furniture-supplier-search/interest">
              {t("details")}
            </Link>
          ) : (
            <button className="btn btn-primary" type="button" onClick={() => setStep(step + 1)}>
              {t("next")}
            </button>
          )}
        </div>
        {last ? (
          <Link className="btn btn-primary btn-pulse" href="/business/furniture-supplier-search/test">
            {t("testShort")}
          </Link>
        ) : null}
        <p className="fine">
          <Link href="/business/terms">{t("terms")}</Link>
          {" · "}
          <Link href="/business/privacy">{t("privacy")}</Link>
        </p>
      </div>
    </div>
  );
}
