import { NextResponse } from "next/server";
import { Resend } from "resend";
import { business } from "@/lib/business";
import type { Attribution } from "@/lib/attribution";

interface LeadPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  roomType: string;
  style: string;
  timeline: string;
  budget: string;
  /** "Signature Custom", "Select Semi-Custom" or "Not sure, help me decide". */
  collection?: string;
  message: string;
  /** "builder" for trade inquiries from /builders; defaults to the homeowner quiz. */
  source?: "consultation" | "builder";
  company?: string;
  role?: string;
  projectLocation?: string;
  zip?: string;
  attribution?: Partial<Attribution>;
  /** Set server-side from the request headers, never from the client. */
  ipAddress?: string;
}

const clean = (v: unknown, max = 300) => String(v ?? "").slice(0, max);

/** One-line summary of where the lead came from, for the email and HubSpot note. */
function attributionLines(a: Partial<Attribution> | undefined): string[] {
  if (!a) return ["Lead source: unknown (no tracking data)"];
  const t = a.last ?? {};
  const clickId = t.gclid ? `gclid=${t.gclid}` : t.gbraid ? `gbraid=${t.gbraid}` : t.wbraid ? `wbraid=${t.wbraid}` : t.fbclid ? `fbclid=${t.fbclid}` : "";
  return [
    `Lead source: ${clean(a.channel) || "unknown"}`,
    t.utm_campaign ? `Campaign: ${clean(t.utm_campaign)}${t.utm_term ? ` (keyword: ${clean(t.utm_term)})` : ""}` : "",
    t.landing_page ? `Landing page: ${clean(t.landing_page)}` : "",
    a.first?.landing_page && a.first.landing_page !== t.landing_page ? `First visit page: ${clean(a.first.landing_page)}` : "",
    clickId ? `Ad click ID: ${clean(clickId, 600)}` : "",
  ].filter(Boolean);
}

/**
 * Optional HubSpot contact properties for attribution. Only sent when
 * HUBSPOT_ATTRIBUTION_FIELDS=true, because HubSpot rejects fields that are not
 * on the form. Create these properties and add them to the form as hidden
 * fields first: zip (built in), gclid, fbclid, lead_channel, utm_source,
 * utm_medium. (Campaign and keyword go in the message text; the free HubSpot
 * plan has no room for more custom properties.)
 */
function attributionFields(data: LeadPayload) {
  if (process.env.HUBSPOT_ATTRIBUTION_FIELDS !== "true") return [];
  const t = data.attribution?.last ?? {};
  return [
    { name: "zip",          value: clean(data.zip, 10) },
    { name: "gclid",        value: clean(t.gclid || t.gbraid || t.wbraid, 600) },
    { name: "fbclid",       value: clean(t.fbclid, 600) },
    { name: "lead_channel", value: clean(data.attribution?.channel) },
    { name: "utm_source",   value: clean(t.utm_source) },
    { name: "utm_medium",   value: clean(t.utm_medium) },
  ].filter((f) => f.value);
}

type Result = { ok: true; warning?: string; detail?: string } | { ok: false; error: string };

const escapeHtml = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// ── HubSpot Forms API ────────────────────────────────────────────────────────
// If HubSpot rejects the submission (for example the project_budget dropdown
// doesn't have the new quiz options yet, or attribution fields aren't on the
// form), retry once with just the core fields and everything else in the message.
async function submitToHubSpot(data: LeadPayload, isBuilder: boolean, message: string): Promise<Result> {
  const first = await submitToHubSpotOnce(data, isBuilder, message, false);
  if (first.ok || !first.error.startsWith("HubSpot 400")) return first;
  const fallbackMessage = [data.budget ? `Budget: ${data.budget}` : "", message].filter(Boolean).join("\n");
  const retry = await submitToHubSpotOnce(data, isBuilder, fallbackMessage, true);
  if (retry.ok) {
    console.warn("[lead] HubSpot rejected the full submission; saved core fields only:", first.error);
    return { ok: true, detail: retry.detail, warning: `HubSpot rejected some fields, so only the core fields were saved (budget, zip and tracking are in the message). Error: ${first.error}` };
  }
  return { ok: false, error: `${first.error} | retry: ${retry.error}` };
}

async function submitToHubSpotOnce(data: LeadPayload, isBuilder: boolean, message: string, minimal: boolean): Promise<Result> {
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
          ...(minimal ? [] : [{ name: "project_budget", value: isBuilder ? "" : data.budget }]),
          { name: "message",          value: message },
          ...(minimal ? [] : attributionFields(data)),
        ],
        // hutk links the visitor's tracked page views to the contact, which is what
        // fills in HubSpot's "Original source" (Paid search, Organic, Social...).
        context: {
          ...(data.attribution?.hutk ? { hutk: clean(data.attribution.hutk, 100) } : {}),
          // The visitor's real IP. Without it HubSpot sees Vercel's server IP and
          // flags the submission as spam ("invalid country").
          ...(data.ipAddress ? { ipAddress: data.ipAddress } : {}),
          pageUri: clean(data.attribution?.pageUri, 500) ||
            (isBuilder ? "https://tennesseecustomcabinets.com/builders" : "https://tennesseecustomcabinets.com"),
          pageName: clean(data.attribution?.pageName, 200) || (isBuilder ? "Builders - Trade Inquiry" : "Home"),
        },
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "<unreadable body>");
      return { ok: false, error: `HubSpot ${res.status} ${res.statusText}: ${body}` };
    }
    const okBody = await res.text().catch(() => "");
    return { ok: true, detail: `HTTP ${res.status}${minimal ? " (core fields only)" : ""}, portal ${HUBSPOT_PORTAL_ID}, form ...${HUBSPOT_FORM_GUID.slice(-6)}: ${okBody.slice(0, 300)}` };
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
        ...attributionLines(data.attribution).map((l): [string, unknown] => ["Tracking", l]),
        ["HubSpot", hubspot.ok ? hubspot.detail : hubspot.error],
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
        ["Collection", data.collection],
        ["Zip", data.zip],
        ["Message", data.message],
        ...attributionLines(data.attribution).map((l): [string, unknown] => ["Tracking", l]),
        ["HubSpot", hubspot.ok ? hubspot.detail : hubspot.error],
      ];

  const hubspotNote = hubspot.ok
    ? hubspot.warning
      ? `<p style="color:#b54708"><strong>HubSpot saved this lead with core fields only.</strong><br/>${escapeHtml(hubspot.warning)}</p>`
      : ""
    : `<p style="color:#b42318"><strong>HubSpot submission FAILED. This lead is NOT in HubSpot; add it manually.</strong><br/>${escapeHtml(hubspot.error)}</p>`;

  const html = `${hubspotNote}<table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table>`;

  const subject = `${hubspot.ok ? (hubspot.warning ? "[HubSpot partial] " : "") : "[HubSpot FAILED] "}New ${isBuilder ? "Trade Inquiry" : "Lead"}: ${data.firstName} ${data.lastName}${
    isBuilder ? ` - ${data.company ?? ""}` : ` - ${data.roomType} (${data.budget}${data.collection ? `, ${data.collection}` : ""}, ${data.zip ?? "no zip"})`
  } [${clean(data.attribution?.channel) || "unknown source"}]`;

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: `Tennessee Custom Cabinets <${process.env.RESEND_FROM_EMAIL ?? "leads@tennesseecustomcabinets.com"}>`,
      // Comma-separated list, e.g. "sandy@tennesseecustomcabinets.com, cthompson@paradexo.com"
      to: (process.env.NOTIFICATION_EMAIL ?? business.email).split(",").map((e) => e.trim()).filter(Boolean),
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

  // Visitor IP from Vercel's headers (ignore anything the client sent).
  const forwarded = request.headers.get("x-forwarded-for") ?? request.headers.get("x-real-ip") ?? "";
  const ip = forwarded.split(",")[0]?.trim();
  data.ipAddress = ip && /^[0-9a-fA-F:.]{3,45}$/.test(ip) ? ip : undefined;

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
    : [
        // No room for another custom property on HubSpot free, so collection goes in the message.
        data.collection ? `Collection: ${clean(data.collection)}` : "",
        data.zip ? `Zip: ${data.zip}` : "",
        data.message || "",
      ].filter(Boolean).join("\n");
  const fullMessage = [message, "", ...attributionLines(data.attribution)].join("\n").trim();

  const hubspot = await submitToHubSpot(data, isBuilder, fullMessage);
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
