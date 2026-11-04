import { NextResponse } from "next/server";
import { Resend } from "resend";
import { business } from "@/lib/business";

interface LeadPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  roomType: string;
  style: string;
  timeline: string;
  budget: string;
  message: string;
  /** "builder" for trade inquiries from /builders; defaults to the homeowner quiz. */
  source?: "consultation" | "builder";
  company?: string;
  role?: string;
  projectLocation?: string;
}

type Result = { ok: true } | { ok: false; error: string };

const escapeHtml = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// ── HubSpot Forms API ────────────────────────────────────────────────────────
async function submitToHubSpot(data: LeadPayload, isBuilder: boolean, message: string): Promise<Result> {
  const { HUBSPOT_PORTAL_ID, HUBSPOT_FORM_GUID } = process.env;
  if (!HUBSPOT_PORTAL_ID || !HUBSPOT_FORM_GUID) {
    return { ok: false, error: "HubSpot not configured (HUBSPOT_PORTAL_ID / HUBSPOT_FORM_GUID missing)" };
  }
  const url = `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_GUID}`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: [
          { name: "firstname",        value: data.firstName },
          { name: "lastname",         value: data.lastName },
          { name: "email",            value: data.email },
          { name: "mobilephone",      value: data.phone },
          { name: "project_room",     value: isBuilder ? "" : data.roomType },
          { name: "cabinet_style",    value: isBuilder ? "" : data.style },
          { name: "project_timeline", value: isBuilder ? "" : data.timeline },
          { name: "project_budget",   value: isBuilder ? "" : data.budget },
          { name: "message",          value: message },
        ],
        context: isBuilder
          ? { pageUri: "https://tennesseecustomcabinets.com/builders", pageName: "Builders - Trade Inquiry" }
          : { pageUri: "https://tennesseecustomcabinets.com", pageName: "Home" },
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "<unreadable body>");
      return { ok: false, error: `HubSpot ${res.status} ${res.statusText}: ${body}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: `HubSpot request failed: ${err instanceof Error ? err.stack ?? err.message : String(err)}` };
  }
}

// ── Resend notification to the team ──────────────────────────────────────────
async function sendNotification(data: LeadPayload, isBuilder: boolean, hubspot: Result): Promise<Result> {
  if (!process.env.RESEND_API_KEY) {
    return { ok: false, error: "Resend not configured (RESEND_API_KEY missing)" };
  }
  const rows: [string, unknown][] = isBuilder
    ? [
        ["Source", "Builder trade inquiry (/builders)"],
        ["Name", `${data.firstName} ${data.lastName}`],
        ["Company", data.company],
        ["Role", data.role],
        ["Email", data.email],
        ["Phone", data.phone],
        ["Project location", data.projectLocation],
        ["Timeline", data.timeline],
        ["Details", data.message],
      ]
    : [
        ["Source", "Homeowner consultation quiz"],
        ["Name", `${data.firstName} ${data.lastName}`],
        ["Email", data.email],
        ["Phone", data.phone],
        ["Room", data.roomType],
        ["Style", data.style],
        ["Timeline", data.timeline],
        ["Budget", data.budget],
        ["Message", data.message],
      ];

  const hubspotNote = hubspot.ok
    ? ""
    : `<p style="color:#b42318"><strong>HubSpot submission FAILED. This lead is NOT in HubSpot; add it manually.</strong><br/>${escapeHtml(hubspot.error)}</p>`;

  const html = `${hubspotNote}<table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table>`;

  const subject = `${hubspot.ok ? "" : "[HubSpot FAILED] "}New ${isBuilder ? "Trade Inquiry" : "Lead"}: ${data.firstName} ${data.lastName}${
    isBuilder ? ` - ${data.company ?? ""}` : ` - ${data.roomType} (${data.budget})`
  }`;

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: `Tennessee Custom Cabinets <${process.env.RESEND_FROM_EMAIL ?? "leads@tennesseecustomcabinets.com"}>`,
      to: process.env.NOTIFICATION_EMAIL ?? business.email,
      replyTo: data.email,
      subject,
      html,
    });
    if (error) return { ok: false, error: `Resend error: ${JSON.stringify(error)}` };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: `Resend request failed: ${err instanceof Error ? err.stack ?? err.message : String(err)}` };
  }
}

export async function POST(request: Request) {
  let data: LeadPayload;

  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body" }, { status: 400 });
  }

  // ── Log lead to console ────────────────────────────────────────────────────
  console.log("[lead]", JSON.stringify(data, null, 2));

  // Trade inquiries reuse the existing HubSpot form fields: builder details are
  // folded into "message" so no new HubSpot properties are required.
  const isBuilder = data.source === "builder";
  const message = isBuilder
    ? [
        "[TRADE INQUIRY - source: builder]",
        `Company: ${data.company ?? ""}`,
        `Role: ${data.role ?? ""}`,
        `Project location: ${data.projectLocation ?? ""}`,
        `Timeline: ${data.timeline ?? ""}`,
        data.message ? `Details: ${data.message}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    : data.message || "";

  const hubspot = await submitToHubSpot(data, isBuilder, message);
  if (!hubspot.ok) console.error("[lead] HubSpot failed:", hubspot.error, "\nLead:", JSON.stringify(data));

  // ── Anthropic - personalized follow-up email copy ─────────────────────────
  // Activate: set ANTHROPIC_API_KEY in .env.local, install @anthropic-ai/sdk
  // npm install @anthropic-ai/sdk
  //
  // import Anthropic from "@anthropic-ai/sdk";
  //
  // let aiEmailBody = "";
  // if (process.env.ANTHROPIC_API_KEY) {
  //   const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  //   const msg = await anthropic.messages.create({
  //     model: "claude-sonnet-4-6",
  //     max_tokens: 512,
  //     messages: [
  //       {
  //         role: "user",
  //         content: `You are a copywriter for Tennessee Custom Cabinets, a premium handcrafted cabinet company in Middle Tennessee. Write a short, warm, professional follow-up email body (2–3 paragraphs, no subject line) to a new lead named ${data.firstName}. Their project details: room = ${data.roomType}, style = ${data.style}, timeline = ${data.timeline}, budget = ${data.budget}. Reference their specific project naturally. End with a call to action to call 931.446.8034 or reply to schedule their free in-home consultation. Tone: premium, personal, Southern hospitality.`,
  //       },
  //     ],
  //   });
  //   aiEmailBody = msg.content[0].type === "text" ? msg.content[0].text : "";
  // }

  // Notification is always sent; it flags when HubSpot failed.
  const email = await sendNotification(data, isBuilder, hubspot);
  if (!email.ok) console.error("[lead] Resend failed:", email.error, "\nLead:", JSON.stringify(data));

  // Only fail the request if the lead was captured nowhere.
  if (!hubspot.ok && !email.ok) {
    console.error("[lead] LEAD NOT CAPTURED: HubSpot and Resend both failed.");
    return NextResponse.json({ success: false, error: "Lead could not be saved" }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
