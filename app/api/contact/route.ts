import { NextResponse } from "next/server";
import { Resend } from "resend";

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
    const body = (await req.json()) as Record<string, unknown>;

    const name = asText(body.name, 200);
    const email = asText(body.email, 200);
    const phone = asText(body.phone, 40);
    const company = asText(body.company, 200);
    const interest = asText(body.interest, 200);
    const message = typeof body.message === "string" ? body.message.trim().slice(0, 5000) : "";
    const consent = body.consent === true;

    if (!name || !email || !message || !consent) {
      return NextResponse.json({ success: false, error: "Please check the form." }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: "Please check the form." }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("Contact form is missing the email API key.");
      return NextResponse.json({ success: false, error: "Failed to send" }, { status: 500 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const response = await resend.emails.send({
      from: "Honey Badger <noreply@mail.honeybadgertech.com>",
      to: ["info@honeybadgertech.com"],
      replyTo: email,
      subject: "New Contact Form Submission",
      html: `
        <h2>New contact message</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone || "Not given")}</p>
        <p><strong>Company:</strong> ${escapeHtml(company || "Not given")}</p>
        <p><strong>Interest:</strong> ${escapeHtml(interest || "Not given")}</p>
        <p><strong>Consent:</strong> Yes</p>
        <p><strong>Message:</strong><br/>${escapeHtml(message).replaceAll("\n", "<br/>")}</p>
      `,
    });

    if (response.error) {
      console.error("Contact email was not accepted.");
      return NextResponse.json({ success: false, error: "Failed to send" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form failed.", error instanceof Error ? error.name : "Error");
    return NextResponse.json({ success: false, error: "Failed to send" }, { status: 500 });
  }
}
