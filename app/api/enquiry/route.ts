import { ENQUIRY_SUBJECTS } from "../../lib/enquiry";
import { SITE } from "../../lib/site";

const LIMITS = { name: 100, email: 200, phone: 30, subject: 50, message: 5000 };

/** Emails a contact-form enquiry to the company through Resend. */
export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== "object") {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Hidden field that only bots fill in. Pretend it worked.
  if (data.company) return Response.json({ ok: true });

  const field = (name: keyof typeof LIMITS) =>
    typeof data[name] === "string" ? data[name].trim() : "";
  const name = field("name").replace(/\s+/g, " ");
  const email = field("email");
  const phone = field("phone");
  const subject = field("subject");
  const message = field("message");

  const tooLong = (Object.keys(LIMITS) as (keyof typeof LIMITS)[]).some(
    (key) => field(key).length > LIMITS[key]
  );
  if (
    !name ||
    !message ||
    tooLong ||
    !/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(email) ||
    !ENQUIRY_SUBJECTS.includes(subject)
  ) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Enquiry not sent: RESEND_API_KEY is not set");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "Kalaivani Website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || SITE.email],
        reply_to: email,
        subject: `Website enquiry: ${subject} - ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone || "Not given"}`,
          `Subject: ${subject}`,
          "",
          message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  } catch (error) {
    console.error("Enquiry not sent:", error);
    return Response.json({ error: "unavailable" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
