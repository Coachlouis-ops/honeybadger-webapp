import { NextResponse } from "next/server";
import { Resend } from "resend";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

function asText(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function POST(req: Request) {
  try {
    if (process.env.VERCEL_ENV === "production") {
      return NextResponse.json({ success: false, error: "closed" }, { status: 403 });
    }

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (!rateLimit(`business:${ip}`)) {
      return NextResponse.json({ success: false, error: "slow" }, { status: 429 });
    }

    const body = (await req.json()) as Record<string, unknown>;
    if (asText(body.website, 200)) {
      return NextResponse.json({ success: true });
    }

    const locale = asText(body.locale, 5) === "af" ? "af" : "en";
    const name = asText(body.name, 80);
    const surname = asText(body.surname, 80);
    const email = asText(body.email, 200);
    const cell = asText(body.cell, 40);
    const city = asText(body.city, 120);
    const town = asText(body.town, 120);
    const work = asText(body.work, 160);
    const hours = asText(body.hours, 40);
    const sales = body.sales === "yes" || body.sales === "no" ? body.sales : "";
    const start = asText(body.start, 80);
    const consent = body.consent === true;
    const terms = body.terms === true;
    const marketing = body.marketing === true;
    const business = asText(body.business, 120) || "Furniture supplier search";
    const score = typeof body.score === "number" && Number.isFinite(body.score) ? body.score : null;
    const answers = Array.isArray(body.answers) ? body.answers.slice(0, 10) : [];

    if (!name || !surname || !email || !cell || !city || !work || !hours || !sales || !start || !consent || !terms) {
      return NextResponse.json({ success: false, error: "invalid" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || cell.replace(/\D/g, "").length < 10) {
      return NextResponse.json({ success: false, error: "invalid" }, { status: 400 });
    }
    if (!process.env.RESEND_API_KEY) {
      console.error("Business interest form is missing RESEND_API_KEY.");
      return NextResponse.json({ success: false, error: "email_not_configured" }, { status: 503 });
    }

    const answerLines = answers
      .map((item) => {
        if (!item || typeof item !== "object") return "";
        const row = item as Record<string, unknown>;
        return `<li>${escapeHtml(asText(row.question, 240))}<br/>${escapeHtml(asText(row.answer, 200))} (${escapeHtml(String(row.points ?? ""))})</li>`;
      })
      .filter(Boolean)
      .join("");

    const resend = new Resend(process.env.RESEND_API_KEY);
    const sent = await resend.emails.send({
      from: "Honey Badger <info@honeybadgertech.com>",
      to: ["info@honeybadgertech.com"],
      replyTo: email,
      subject: `${business} interest`,
      html: `
        <h2>${escapeHtml(business)}</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)} ${escapeHtml(surname)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Cell:</strong> ${escapeHtml(cell)}</p>
        <p><strong>City:</strong> ${escapeHtml(city)}</p>
        ${town ? `<p><strong>Town they want:</strong> ${escapeHtml(town)}</p>` : ""}
        <p><strong>Does now:</strong> ${escapeHtml(work)}</p>
        <p><strong>Hours a week:</strong> ${escapeHtml(hours)}</p>
        <p><strong>Sales experience:</strong> ${escapeHtml(sales)}</p>
        <p><strong>Wants to start:</strong> ${escapeHtml(start)}</p>
        <p><strong>Fit test score:</strong> ${score === null ? "Not taken" : escapeHtml(String(score))}</p>
        <p><strong>Consent:</strong> Yes</p>
        <p><strong>Terms:</strong> Yes</p>
        <p><strong>Marketing:</strong> ${marketing ? "Yes" : "No"}</p>
        <ul>${answerLines}</ul>
      `,
    });
    if (sent.error) {
      console.error("Business interest email was not accepted.");
      return NextResponse.json({ success: false, error: "send_failed" }, { status: 502 });
    }

    await resend.emails.send({
      from: "Honey Badger <info@honeybadgertech.com>",
      to: [email],
      subject: locale === "af" ? "Ons het dit" : "We got it",
      html:
        locale === "af"
          ? `<p>Hallo ${escapeHtml(name)},</p><p>Ons het dit. Ons kontak jou binne 2 werksdae oor die ${escapeHtml(business)}-besigheid.</p><p>Honey Badger Technologies<br/>info@honeybadgertech.com</p>`
          : `<p>Hello ${escapeHtml(name)},</p><p>We got it. We will contact you within 2 working days about the ${escapeHtml(business)} business.</p><p>Honey Badger Technologies<br/>info@honeybadgertech.com</p>`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Business interest form failed.", error instanceof Error ? error.name : "Error");
    return NextResponse.json({ success: false, error: "send_failed" }, { status: 500 });
  }
}
