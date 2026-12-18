"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { shopItemsInOrder } from "@/lib/shop-items";
import { localizedShopItem } from "@/lib/shop-items";
import { useLocale } from "next-intl";
import { site } from "@/lib/site";

export function ApplyForm({ item }: { item?: string }) {
  const t = useTranslations("apply");
  const actions = useTranslations("actions");
  const contact = useTranslations("contact");
  const locale = useLocale();
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const items = shopItemsInOrder().map((entry) => localizedShopItem(entry, locale));

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    setLoading(true);
    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          whatsapp: data.get("whatsapp"),
          town: data.get("town"),
          item: data.get("item"),
          why: data.get("why"),
          time: data.get("time"),
          consent: data.get("consent") === "on",
          website: data.get("website"),
          locale,
        }),
      });
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (response.status === 503 && body.error === "email_not_configured") {
        setError(t("missingEmail"));
        return;
      }
      if (!response.ok) {
        setError(t("fail", { email: site.email }));
        return;
      }
      router.push("/apply/thanks");
    } catch {
      setError(t("fail", { email: site.email }));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <p className="not-this">{t("reviewNote")}</p>
      <div className="form-grid two" style={{ marginTop: 14 }}>
        <label className="field">
          {t("name")}
          <input name="name" autoComplete="name" required maxLength={200} />
        </label>
        <label className="field">
          {t("email")}
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        <label className="field">
          {t("whatsapp")} <span className="optional">{contact("optional")}</span>
          <input name="whatsapp" type="tel" autoComplete="tel" maxLength={40} />
        </label>
        <label className="field">
          {t("town")}
          <input name="town" autoComplete="address-level2" required maxLength={120} />
        </label>
      </div>
      <div className="form-grid" style={{ marginTop: 14 }}>
        <label className="field">
          {t("item")}
          <select name="item" required defaultValue={item ?? ""} className="field-select">
            <option value="" disabled>
              {t("item")}
            </option>
            {items.map((entry) => (
              <option key={entry.slug} value={entry.slug}>
                {entry.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          {t("why")}
          <textarea name="why" required maxLength={2000} />
        </label>
        <fieldset className="time-choice">
          <legend>{t("time")}</legend>
          <label>
            <input type="radio" name="time" value="full-time" required /> {t("fullTime")}
          </label>
          <label>
            <input type="radio" name="time" value="side" /> {t("side")}
          </label>
        </fieldset>
        <label className="check">
          <input type="checkbox" name="consent" required />
          <span>
            {t("popia")} <Link href="/privacy">{t("privacy")}</Link>
          </span>
        </label>
        <div className="hp" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        {error ? (
          <p className="form-error" role="alert">
            {error}
          </p>
        ) : null}
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? actions("sending") : actions("submitApply")}
        </button>
      </div>
    </form>
  );
}
