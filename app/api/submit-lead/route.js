import { NextResponse } from "next/server";

// Lead intake. Forwards to whichever delivery method is configured via env:
//   LEAD_WEBHOOK_URL  — POSTs the lead as JSON (Zapier/Make/GHL webhook)
//   RESEND_API_KEY + LEAD_TO_EMAIL — emails the lead via Resend
// Every lead is also logged so it appears in Vercel runtime logs as a backstop.
export async function POST(request) {
  let lead;
  try {
    lead = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { address, phone, email, situation, source } = lead || {};
  if (!address || !phone) {
    return NextResponse.json({ error: "Address and phone are required" }, { status: 400 });
  }

  const record = {
    address: String(address).slice(0, 300),
    phone: String(phone).slice(0, 50),
    email: String(email || "").slice(0, 200),
    situation: String(situation || "").slice(0, 100),
    source: String(source || "").slice(0, 200),
    receivedAt: new Date().toISOString(),
  };

  console.log("NEW LEAD:", JSON.stringify(record));

  const deliveries = [];

  if (process.env.LEAD_WEBHOOK_URL) {
    deliveries.push(
      fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      })
    );
  }

  if (process.env.RESEND_API_KEY && process.env.LEAD_TO_EMAIL) {
    deliveries.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: process.env.LEAD_FROM_EMAIL || "leads@stopforeclosurepa.com",
          to: process.env.LEAD_TO_EMAIL,
          subject: `New Lead: ${record.address}`,
          text: `New lead from stopforeclosurepa.com\n\nAddress: ${record.address}\nPhone: ${record.phone}\nEmail: ${record.email}\nSituation: ${record.situation}\nPage: ${record.source}\nReceived: ${record.receivedAt}`,
        }),
      })
    );
  }

  try {
    const results = await Promise.allSettled(deliveries);
    const failures = results.filter((r) => r.status === "rejected" || (r.value && !r.value.ok));
    if (deliveries.length > 0 && failures.length === deliveries.length) {
      console.error("LEAD DELIVERY FAILED for", record.address);
    }
  } catch (err) {
    console.error("Lead delivery error:", err);
  }

  return NextResponse.json({ ok: true });
}
