"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

type ContactFormProps = {
  defaultInterest?: string;
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
  consent: boolean;
};

const empty = (interest: string): FormState => ({
  name: "",
  email: "",
  phone: "",
  company: "",
  interest,
  message: "",
  consent: false,
});

export function ContactForm({ defaultInterest = "" }: ContactFormProps) {
  const [form, setForm] = useState<FormState>(() => empty(defaultInterest));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!form.consent) {
      setError("Please tick the box so we may use your details to reply.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Failed");
      }

      setSent(true);
      setForm(empty(defaultInterest));
    } catch {
      setError(
        `The message did not send. Please email ${site.email} or use WhatsApp.`,
      );
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="form-card form-success" role="status">
        <h2>Message sent</h2>
        <p>Thank you. We will read it and write back.</p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate={false}>
      <div className="form-grid two">
        <label className="field">
          Full name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={200}
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
          />
        </label>
        <label className="field">
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
          />
        </label>
        <label className="field">
          Phone or WhatsApp <span className="optional">(optional)</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
        </label>
        <label className="field">
          Company <span className="optional">(optional)</span>
          <input
            name="company"
            autoComplete="organization"
            maxLength={200}
            value={form.company}
            onChange={(event) => update("company", event.target.value)}
          />
        </label>
      </div>
      <div className="form-grid" style={{ marginTop: 14 }}>
        <label className="field">
          What is this about?
          <input
            name="interest"
            maxLength={200}
            value={form.interest}
            onChange={(event) => update("interest", event.target.value)}
          />
        </label>
        <label className="field">
          Message
          <textarea
            name="message"
            required
            maxLength={5000}
            value={form.message}
            onChange={(event) => update("message", event.target.value)}
          />
        </label>
        <label className="check">
          <input
            type="checkbox"
            name="consent"
            required
            checked={form.consent}
            onChange={(event) => update("consent", event.target.checked)}
          />
          <span>
            {site.popia}{" "}
            <Link href="/privacy">Read the privacy note.</Link>
          </span>
        </label>
        {error ? (
          <p className="form-error" role="alert">
            {error}
          </p>
        ) : null}
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
