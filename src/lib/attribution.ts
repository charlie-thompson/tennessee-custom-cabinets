// Client-side lead attribution.
//
// On every page load we read ad click IDs (gclid, fbclid, ...) and UTM tags from
// the URL and store them for 90 days. When a lead form submits, getAttribution()
// is sent with it so HubSpot and the lead email show where the lead came from,
// and the click ID can later be uploaded to Google Ads or Meta when the job closes.

const STORAGE_KEY = "tcc_attr";
const TTL_MS = 90 * 24 * 60 * 60 * 1000; // Google Ads accepts click imports up to 90 days

const PARAMS = [
  "gclid", "gbraid", "wbraid", "fbclid", "msclkid",
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
] as const;

type Touch = Partial<Record<(typeof PARAMS)[number], string>> & {
  landing_page?: string;
  referrer?: string;
  ts?: number;
};

export interface Attribution {
  channel: string;          // human label: "Google Ads", "Meta Ads", "Google organic", ...
  first: Touch;             // first visit we saw in the last 90 days
  last: Touch;              // most recent visit that carried a source
  hutk?: string;            // HubSpot tracking cookie, links page views to the contact
  pageUri?: string;
  pageName?: string;
}

function read(): { first?: Touch; last?: Touch } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed?.first?.ts && Date.now() - parsed.first.ts > TTL_MS) return {};
    return parsed;
  } catch {
    return {};
  }
}

function write(v: { first?: Touch; last?: Touch }) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(v));
  } catch {
    /* storage blocked: attribution falls back to the current URL only */
  }
}

function currentTouch(): Touch {
  const url = new URL(window.location.href);
  const t: Touch = {};
  for (const p of PARAMS) {
    const v = url.searchParams.get(p);
    if (v) t[p] = v.slice(0, 500);
  }
  const ref = document.referrer;
  if (ref && !ref.includes(window.location.hostname)) t.referrer = ref.slice(0, 500);
  t.landing_page = url.pathname;
  t.ts = Date.now();
  return t;
}

const hasSource = (t: Touch) => PARAMS.some((p) => t[p]) || Boolean(t.referrer);

/** Call on every page view. Cheap and safe to call repeatedly. */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  const stored = read();
  const now = currentTouch();
  const next = { ...stored };
  if (!next.first) next.first = now;
  if (hasSource(now)) next.last = now;
  write(next);
}

function channelOf(t: Touch): string {
  if (t.gclid || t.gbraid || t.wbraid) return "Google Ads";
  if (t.fbclid) return t.utm_medium?.includes("paid") || t.utm_source ? "Meta Ads" : "Facebook/Instagram";
  if (t.msclkid) return "Microsoft Ads";
  if (t.utm_source) return `${t.utm_source}${t.utm_medium ? ` / ${t.utm_medium}` : ""}`;
  const r = t.referrer ?? "";
  if (/google\./.test(r)) return "Google organic";
  if (/bing\.|duckduckgo|yahoo\./.test(r)) return "Other search";
  if (/facebook|instagram|fb\.com/.test(r)) return "Facebook/Instagram";
  if (/houzz/.test(r)) return "Houzz";
  if (/chatgpt|openai|perplexity|claude\.ai|gemini/.test(r)) return "AI assistant";
  if (r) return `Referral: ${(() => { try { return new URL(r).hostname; } catch { return r; } })()}`;
  return "Direct";
}

function cookie(name: string): string | undefined {
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : undefined;
}

export function getAttribution(): Attribution {
  captureAttribution();
  const { first = {}, last = {} } = read();
  const best = hasSource(last) ? last : first;
  return {
    channel: channelOf(best),
    first,
    last: best,
    hutk: cookie("hubspotutk"),
    pageUri: window.location.href,
    pageName: document.title,
  };
}

/** Normalize a US phone to E.164 for Google enhanced conversions. */
function e164(phone: string): string | undefined {
  const d = phone.replace(/\D/g, "");
  if (d.length === 10) return `+1${d}`;
  if (d.length === 11 && d.startsWith("1")) return `+${d}`;
  return undefined;
}

/**
 * Tell Google Tag Manager a lead was captured. GTM forwards it to GA4,
 * Google Ads (with hashed email/phone for enhanced conversions) and Meta.
 */
export function pushLeadEvent(lead: {
  type: "consultation" | "builder";
  email: string;
  phone: string;
  budget?: string;
  zip?: string;
}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({
    event: "generate_lead",
    lead_type: lead.type,
    lead_budget: lead.budget ?? "",
    lead_zip: lead.zip ?? "",
    user_data: {
      email: lead.email.trim().toLowerCase(),
      phone_number: e164(lead.phone),
      address: lead.zip ? { postal_code: lead.zip, country: "US" } : undefined,
    },
  });
}
