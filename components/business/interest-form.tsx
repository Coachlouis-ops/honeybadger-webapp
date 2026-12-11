"use client";

import { useState, type FormEvent } from "react";
import { Link } from "@/i18n/navigation";
import type { FitAnswer } from "@/lib/furniture-fit";
import { site } from "@/lib/site";

const STORAGE_KEY = "hb-furniture-fit";

export function InterestForm({
  scoreFromUrl,
  storageKey = STORAGE_KEY,
  businessName = "Furniture supplier search",
  askTown = false,
}: {
  scoreFromUrl?: string;
  storageKey?: string;
  businessName?: string;
  askTown?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const data = new FormData(event.currentTarget);
    let saved: { score?: number; answers?: FitAnswer[] } = {};
    try {
      saved = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
    } catch {
      saved = {};
    }
    const score = saved.score ?? (scoreFromUrl ? Number(scoreFromUrl) : undefined);
    const response = await fetch("/api/business-interest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.get("name"),
        surname: data.get("surname"),
        email: data.get("email"),
        cell: data.get("cell"),
        city: data.get("city"),
        town: data.get("town"),
        work: data.get("work"),
        hours: data.get("hours"),
        sales: data.get("sales"),
        start: data.get("start"),
        consent: data.get("consent") === "on",
        terms: data.get("terms") === "on",
        marketing: data.get("marketing") === "on",
        business: businessName,
        website: data.get("website"),
        score: Number.isFinite(score) ? score : null,
        answers: saved.answers ?? [],
      }),
    });
    const body = (await response.json().catch(() => ({}))) as { error?: string };
    if (response.ok) {
      setStatus("sent");
      return;
    }
    setStatus("error");
    setMessage(
      body.error === "email_not_configured"
        ? "Email is not set up on this preview yet. The missing setting is RESEND_API_KEY. You can still email info@honeybadgertech.com."
        : "Please check the form and try again. If it still fails, email info@honeybadgertech.com.",
    );
  }

  if (status === "sent") {
    return (
      <section>
        <h1>We got it</h1>
        <p>We will contact you within 2 working days.</p>
        <Link className="btn btn-primary" href="/shop">
          Back to the shop
        </Link>
      </section>
    );
  }

  return (
    <form className="biz-form" onSubmit={onSubmit}>
      <h1>Tell us who you are</h1>
      <p>We will use these details only to talk to you about this business.</p>
      <label className="field">
        Name
        <input name="name" required autoComplete="given-name" maxLength={80} />
      </label>
      <label className="field">
        Surname
        <input name="surname" required autoComplete="family-name" maxLength={80} />
      </label>
      <label className="field">
        Email address
        <input name="email" type="email" required autoComplete="email" maxLength={200} />
      </label>
      <label className="field">
        Cellphone number
        <input name="cell" type="tel" required autoComplete="tel" maxLength={40} />
        <span className="fine">So we can reach you on WhatsApp or by phone. We never show it on the website.</span>
      </label>
      <label className="field">
        Which city or area are you in?
        <input name="city" required maxLength={120} />
      </label>
      {askTown ? (
        <label className="field">
          Which town do you want?
          <input name="town" required maxLength={120} />
          <span className="fine">One owner per town. Tell us the town you want to run.</span>
        </label>
      ) : null}
      <label className="field">
        What do you do now?
        <input name="work" required maxLength={160} />
      </label>
      <label className="field">
        Hours per week you can give
        <input name="hours" required maxLength={40} />
      </label>
      <fieldset className="field">
        <legend>Any sales experience?</legend>
        <div className="biz-choice">
          <label>
            <input type="radio" name="sales" value="yes" required /> Yes
          </label>
          <label>
            <input type="radio" name="sales" value="no" /> No
          </label>
        </div>
      </fieldset>
      <label className="field">
        When would you like to start?
        <input name="start" required maxLength={80} />
      </label>
      <label className="check">
        <input type="checkbox" name="consent" required />
        <span>
          I agree that Honey Badger Technologies may keep my name, surname, email address, cellphone
          number{askTown ? ", the town I want to run" : ""} and my test answers, and use them to contact me about this business. I understand my
          information is handled under the Protection of Personal Information Act (POPIA). I have read
          the <Link href="/business/privacy">privacy notice</Link>.
        </span>
      </label>
      <label className="check">
        <input type="checkbox" name="terms" required />
        <span>
          I have read and agree to the <Link href="/business/terms">terms and conditions</Link>.
        </span>
      </label>
      <label className="check">
        <input type="checkbox" name="marketing" />
        <span>
          I would also like to hear about other Honey Badger Technologies businesses and news by email
          or WhatsApp. I can say stop at any time.
        </span>
      </label>
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {message ? (
        <p className="form-error" role="alert">
          {message}
        </p>
      ) : null}
      <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send my details"}
      </button>
      <p className="fine">
        Or email <a href={`mailto:${site.email}`}>{site.email}</a> or WhatsApp {site.whatsappDisplay}.
      </p>
    </form>
  );
}
