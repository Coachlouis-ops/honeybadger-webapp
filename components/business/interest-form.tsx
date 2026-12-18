"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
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
  const t = useTranslations("biz");
  const locale = useLocale();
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
        locale,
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
        ? t("emailMissing")
        : t("formFail"),
    );
  }

  if (status === "sent") {
    return (
      <section>
        <h1>{t("got")}</h1>
        <p>{t("gotBody")}</p>
        <Link className="btn btn-primary" href="/shop">
          {t("backShop")}
        </Link>
      </section>
    );
  }

  return (
    <form className="biz-form" onSubmit={onSubmit}>
      <h1>{t("who")}</h1>
      <p>
        {t.rich("whoBody", {
          privacy: (chunks) => <Link href="/privacy">{chunks}</Link>,
        })}
      </p>
      <label className="field">
        {t("name")}
        <input name="name" required autoComplete="given-name" maxLength={80} />
      </label>
      <label className="field">
        {t("surname")}
        <input name="surname" required autoComplete="family-name" maxLength={80} />
      </label>
      <label className="field">
        {t("email")}
        <input name="email" type="email" required autoComplete="email" maxLength={200} />
      </label>
      <label className="field">
        {t("cell")}
        <input name="cell" type="tel" required autoComplete="tel" maxLength={40} />
        <span className="fine">{t("cellFine")}</span>
      </label>
      <label className="field">
        {t("city")}
        <input name="city" required maxLength={120} />
      </label>
      {askTown ? (
        <label className="field">
          {t("town")}
          <input name="town" required maxLength={120} />
          <span className="fine">{t("townFine")}</span>
        </label>
      ) : null}
      <label className="field">
        {t("work")}
        <input name="work" required maxLength={160} />
      </label>
      <label className="field">
        {t("hours")}
        <input name="hours" required maxLength={40} />
      </label>
      <fieldset className="field">
        <legend>{t("salesQ")}</legend>
        <div className="biz-choice">
          <label>
            <input type="radio" name="sales" value="yes" required /> {t("yesShort")}
          </label>
          <label>
            <input type="radio" name="sales" value="no" /> {t("noShort")}
          </label>
        </div>
      </fieldset>
      <label className="field">
        {t("start")}
        <input name="start" required maxLength={80} />
      </label>
      <label className="check">
        <input type="checkbox" name="consent" required />
        <span>
          {t.rich("consent", {
            privacy: (chunks) => <Link href="/privacy">{chunks}</Link>,
          })}
        </span>
      </label>
      <label className="check">
        <input type="checkbox" name="terms" required />
        <span>
          {t.rich("termsAgree", {
            terms: (chunks) => <Link href="/terms">{chunks}</Link>,
          })}
        </span>
      </label>
      <label className="check">
        <input type="checkbox" name="marketing" />
        <span>{t("marketing")}</span>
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
        {status === "sending" ? t("sending") : t("send")}
      </button>
      <p className="fine">{t("orEmail", { email: site.email, phone: site.whatsappDisplay })}</p>
    </form>
  );
}
