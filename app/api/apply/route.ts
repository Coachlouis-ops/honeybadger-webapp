import { NextResponse } from "next/server";
import { Resend } from "resend";
import { rateLimit } from "@/lib/rate-limit";
import { getShopItem, localizedShopItem } from "@/lib/shop-items";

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
    if (!rateLimit(`apply:${ip}`)) {
      return NextResponse.json({ success: false, error: "slow" }, { status: 429 });
    }

    const body = (await req.json()) as Record<string, unknown>;
    if (asText(body.website, 200)) {
      return NextResponse.json({ success: true });
    }

    const name = asText(body.name, 200);
    const email = asText(body.email, 200);
    const whatsapp = asText(body.whatsapp, 40);
    const town = asText(body.town, 120);
    const itemSlug = asText(body.item, 80);
    const why = typeof body.why === "string" ? body.why.trim().slice(0, 2000) : "";
    const time = body.time === "full-time" || body.time === "side" ? body.time : "";
    const locale = body.locale === "af" ? "af" : "en";
    const consent = body.consent === true;
    const item = getShopItem(itemSlug);

    if (!name || !email || !town || !why || !time || !consent || !item) {
      return NextResponse.json({ success: false, error: "invalid" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: "invalid" }, { status: 400 });
    }
    if (!process.env.RESEND_API_KEY) {
      console.error("Apply form is missing RESEND_API_KEY.");
      return NextResponse.json(
        { success: false, error: "email_not_configured" },
        { status: 503 },
      );
    }

    const copy = localizedShopItem(item, "en");
    const resend = new Resend(process.env.RESEND_API_KEY);
    const sent = await resend.emails.send({
      from: "Honey Badger <noreply@mail.honeybadgertech.com>",
      to: ["info@honeybadgertech.com"],
      replyTo: email,
      subject: "New shop application",
      html: `
        <h2>New shop application</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>WhatsApp:</strong> ${escapeHtml(whatsapp || "Not given")}</p>
        <p><strong>Town:</strong> ${escapeHtml(town)}</p>
        <p><strong>Business:</strong> ${escapeHtml(copy.name)}</p>
        <p><strong>Time:</strong> ${escapeHtml(time)}</p>
        <p><strong>Language:</strong> ${escapeHtml(locale)}</p>
        <p><strong>Consent:</strong> Yes</p>
        <p><strong>Why:</strong><br/>${escapeHtml(why).replaceAll("\n", "<br/>")}</p>
      `,
    });

    if (sent.error) {
      console.error("Apply email was not accepted.");
      return NextResponse.json({ success: false, error: "send" }, { status: 500 });
    }

    const thanks =
      locale === "af"
        ? `<p>Dankie, ${escapeHtml(name)}. Ons het jou aansoek vir ${escapeHtml(copy.name)} gekry. Ons sal dit lees en jou kontak. Dit is nie ’n aanvaarding nie, en dit is nie ’n belofte van inkomste nie.</p>`
        : `<p>Thank you, ${escapeHtml(name)}. We have your application for ${escapeHtml(copy.name)}. We will read it and contact you. This is not an acceptance, and it is not a promise of income.</p>`;

    await resend.emails.send({
      from: "Honey Badger <noreply@mail.honeybadgertech.com>",
      to: [email],
      replyTo: "info@honeybadgertech.com",
      subject: locale === "af" ? "Ons het jou aansoek" : "We have your application",
      html: thanks,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Apply form failed.", error instanceof Error ? error.name : "Error");
    return NextResponse.json({ success: false, error: "send" }, { status: 500 });
  }
}
