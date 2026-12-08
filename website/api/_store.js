import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WEBSITE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const VALID_KINDS = new Set(["waitlist", "founding"]);
const VALID_PLANS = new Set(["sandbox", "founding", "studio", "agency"]);
const VALID_CURRENCIES = new Set(["usd", "inr"]);

function cleanStr(val, max = 200) {
  if (typeof val !== "string") return "";
  return val.replace(/[\r\n\t]+/g, " ").trim().slice(0, max);
}

function cleanMultiline(val, max = 500) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, max);
}

function escHtml(text) {
  return String(text || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getLocalStoreFile() {
  const override = process.env.NOGYAAN_WAITLIST_FILE;
  if (override) return path.resolve(override);
  return path.join(WEBSITE_ROOT, ".data", "leads.jsonl");
}

function getConfig() {
  const supabaseUrl = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  const resendKey = process.env.RESEND_API_KEY || "";
  const notifyEmail = cleanStr(process.env.FOUNDER_NOTIFY_EMAIL || "", 160);
  const fromEmail =
    cleanStr(process.env.RESEND_FROM_EMAIL || "", 160) ||
    "NoGyaan Studio <onboarding@resend.dev>";
  const webhookUrl = cleanStr(process.env.WAITLIST_WEBHOOK_URL || "", 300);
  const parsedSpots = Number.parseInt(process.env.FOUNDING_SPOTS_TOTAL || "10", 10);
  const foundingSpotsTotal = Number.isFinite(parsedSpots) && parsedSpots > 0 ? parsedSpots : 10;

  return {
    hasSupabase: Boolean(supabaseUrl && supabaseKey),
    hasResend: Boolean(resendKey && notifyEmail),
    hasWebhook: Boolean(webhookUrl),
    isVercel: Boolean(process.env.VERCEL),
    supabaseUrl,
    supabaseKey,
    resendKey,
    notifyEmail,
    fromEmail,
    webhookUrl,
    foundingSpotsTotal
  };
}

export function validateLeadPayload(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { error: "Invalid request payload." };
  }

  // Silently accept honeypot traps without writing or notifying
  if (cleanStr(raw.company_website, 100)) {
    return { honeypot: true };
  }

  const kind = cleanStr(raw.kind || "waitlist", 20).toLowerCase();
  if (!VALID_KINDS.has(kind)) {
    return { error: "Unsupported request track." };
  }

  const email = cleanStr(raw.email, 160).toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  const name = cleanStr(raw.name, 100);
  const studioName = cleanStr(raw.studio_name || raw.studioName, 120);
  if (kind === "founding") {
    if (name.length < 2) {
      return { error: "Please enter your name so the founder can address you." };
    }
    if (studioName.length < 2) {
      return { error: "Please enter your studio, agency, or brand name." };
    }
  }

  const rawPlan = cleanStr(raw.plan_interest || raw.planInterest || (kind === "founding" ? "founding" : "studio"), 32).toLowerCase();
  const planInterest = VALID_PLANS.has(rawPlan) ? rawPlan : kind === "founding" ? "founding" : "studio";

  const rawCurrency = cleanStr(raw.currency || "usd", 10).toLowerCase();
  const currency = VALID_CURRENCIES.has(rawCurrency) ? rawCurrency : "usd";

  return {
    lead: {
      kind,
      email,
      name,
      studio_name: studioName,
      plan_interest: planInterest,
      currency,
      local_client: cleanStr(raw.local_client || raw.localClient || "Claude Code", 60),
      ad_volume: cleanStr(raw.ad_volume || raw.adVolume, 40),
      connect_via: cleanStr(raw.connect_via || raw.connectVia, 40),
      contact_handle: cleanStr(raw.contact_handle || raw.contactHandle, 120),
      notes: cleanMultiline(raw.notes, 500),
      source_page: cleanStr(raw.source_page || raw.sourcePage, 120)
    }
  };
}

async function fetchSupabaseCount(cfg, kind) {
  const url = `${cfg.supabaseUrl}/rest/v1/waitlist_leads?select=id&kind=eq.${encodeURIComponent(kind)}`;
  const res = await fetch(url, {
    method: "HEAD",
    headers: {
      apikey: cfg.supabaseKey,
      Authorization: `Bearer ${cfg.supabaseKey}`,
      Prefer: "count=exact"
    }
  });
  if (!res.ok) return null;
  const contentRange = res.headers.get("content-range") || "";
  const match = /\/(\d+)$/.exec(contentRange);
  return match ? Number.parseInt(match[1], 10) : 0;
}

async function upsertSupabaseLead(cfg, lead) {
  const url = `${cfg.supabaseUrl}/rest/v1/waitlist_leads?on_conflict=email,kind`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      apikey: cfg.supabaseKey,
      Authorization: `Bearer ${cfg.supabaseKey}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=representation"
    },
    body: JSON.stringify(lead)
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Supabase error (${res.status}): ${body.slice(0, 200)}`);
  }

  const rows = await res.json().catch(() => []);
  const row = Array.isArray(rows) ? rows[0] : rows;
  const duplicate = Boolean(
    row && row.created_at && row.updated_at && row.created_at !== row.updated_at
  );
  return { duplicate, id: row?.id || crypto.randomUUID() };
}

async function sendResendAlert(cfg, lead, isDuplicate) {
  const isFounding = lead.kind === "founding";
  const badge = isFounding ? "FOUNDING STUDIO CONNECT ($29/mo | ₹2,500/mo)" : "CLOUD WAITLIST SIGNUP";
  const subject = `[NoGyaan] ${isFounding ? "Founding Lead" : "Wishlist"}: ${lead.studio_name || lead.email} (${lead.plan_interest.toUpperCase()})`;

  const rows = [
    ["Track", badge + (isDuplicate ? " (Updated)" : "")],
    ["Email", lead.email],
    ["Name", lead.name || "—"],
    ["Studio / Team", lead.studio_name || "—"],
    ["Plan Interest", `${lead.plan_interest} (${lead.currency.toUpperCase()})`],
    ["Local MCP Client", lead.local_client || "—"],
    ["Monthly Volume", lead.ad_volume || "—"],
    ["Connect Via", lead.connect_via || "—"],
    ["Phone / Handle", lead.contact_handle || "—"],
    ["Notes", lead.notes || "—"],
    ["Source", lead.source_page || "website"]
  ];

  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:7px 12px;border:1px solid #d5d0bf;font-weight:700;background:#f3efe4;color:#16201a">${escHtml(k)}</td><td style="padding:7px 12px;border:1px solid #d5d0bf;background:#fffcf3;color:#16201a">${escHtml(v)}</td></tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;color:#16201a">
      <div style="background:#16201a;color:#c0ed78;padding:14px 18px;font-family:Consolas,monospace;font-weight:700;letter-spacing:0.06em">
        NOGYAAN // ${escHtml(badge)}
      </div>
      <table style="width:100%;border-collapse:collapse;margin-top:12px">${htmlRows}</table>
      <p style="margin-top:14px;font-size:13px;color:#535343">Hit Reply to respond directly to ${escHtml(lead.email)}.</p>
    </div>
  `;

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.resendKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: cfg.fromEmail,
      to: [cfg.notifyEmail],
      reply_to: lead.email,
      subject,
      html,
      text
    })
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Resend error (${res.status}): ${body.slice(0, 200)}`);
  }
}

async function postWebhook(cfg, lead) {
  const res = await fetch(cfg.webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      event: `nogyaan.${lead.kind}`,
      created_at: new Date().toISOString(),
      ...lead
    })
  });
  if (!res.ok) {
    throw new Error(`Webhook failed with status ${res.status}`);
  }
}

async function readLocalLeads() {
  const filePath = getLocalStoreFile();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const map = new Map();
    for (const line of raw.split(/\r?\n/)) {
      if (!line.trim()) continue;
      try {
        const rec = JSON.parse(line);
        map.set(`${rec.email}::${rec.kind}`, rec);
      } catch {}
    }
    return map;
  } catch (err) {
    if (err.code === "ENOENT") return new Map();
    throw err;
  }
}

async function saveLocalLead(lead) {
  const filePath = getLocalStoreFile();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const existing = await readLocalLeads();
  const key = `${lead.email}::${lead.kind}`;
  const prev = existing.get(key);
  const now = new Date().toISOString();
  const record = {
    id: prev?.id || crypto.randomUUID(),
    created_at: prev?.created_at || now,
    updated_at: now,
    ...lead
  };
  existing.set(key, record);
  const lines = Array.from(existing.values()).map((r) => JSON.stringify(r)).join("\n") + "\n";
  await fs.writeFile(filePath, lines, "utf8");
  return { duplicate: Boolean(prev), id: record.id, records: existing };
}

function summarizeCounts(waitlist, founding, cfg) {
  return {
    waitlist,
    founding,
    foundingSpotsTotal: cfg.foundingSpotsTotal,
    foundingSpotsLeft: Math.max(0, cfg.foundingSpotsTotal - founding)
  };
}

export async function getWaitlistStatus() {
  const cfg = getConfig();
  if (cfg.hasSupabase) {
    const [wCount, fCount] = await Promise.all([
      fetchSupabaseCount(cfg, "waitlist"),
      fetchSupabaseCount(cfg, "founding")
    ]);
    return {
      ok: true,
      configured: true,
      storage: "supabase",
      emailAlerts: cfg.hasResend,
      counts: summarizeCounts(wCount ?? 0, fCount ?? 0, cfg)
    };
  }

  if (!cfg.isVercel) {
    const existing = await readLocalLeads();
    let waitlist = 0;
    let founding = 0;
    for (const r of existing.values()) {
      if (r.kind === "founding") founding++;
      else waitlist++;
    }
    return {
      ok: true,
      configured: true,
      storage: "local-dev",
      emailAlerts: cfg.hasResend,
      counts: summarizeCounts(waitlist, founding, cfg)
    };
  }

  return {
    ok: true,
    configured: cfg.hasResend || cfg.hasWebhook,
    storage: cfg.hasResend ? "resend-only" : cfg.hasWebhook ? "webhook-only" : "unconfigured",
    emailAlerts: cfg.hasResend,
    counts: summarizeCounts(0, 0, cfg)
  };
}

export async function submitLead(rawPayload) {
  const check = validateLeadPayload(rawPayload);
  if (check.error) {
    return { status: 400, body: { ok: false, error: check.error } };
  }
  if (check.honeypot) {
    return {
      status: 200,
      body: {
        ok: true,
        duplicate: false,
        message: "Request received."
      }
    };
  }

  const lead = check.lead;
  const cfg = getConfig();
  const deliveredVia = [];
  let duplicate = false;

  if (cfg.hasSupabase) {
    const res = await upsertSupabaseLead(cfg, lead);
    duplicate = res.duplicate;
    deliveredVia.push("supabase");
  } else if (!cfg.isVercel) {
    const res = await saveLocalLead(lead);
    duplicate = res.duplicate;
    deliveredVia.push("local-dev");
  }

  if (cfg.hasResend) {
    try {
      await sendResendAlert(cfg, lead, duplicate);
      deliveredVia.push("resend");
    } catch (err) {
      if (deliveredVia.length === 0) throw err;
    }
  }

  if (cfg.hasWebhook) {
    try {
      await postWebhook(cfg, lead);
      deliveredVia.push("webhook");
    } catch (err) {
      if (deliveredVia.length === 0) throw err;
    }
  }

  if (deliveredVia.length === 0) {
    return {
      status: 503,
      body: {
        ok: false,
        code: "NOT_CONFIGURED",
        error:
          "Cloud waitlist storage is not wired on this host yet. Configure SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY or RESEND_API_KEY + FOUNDER_NOTIFY_EMAIL in Vercel Environment Variables."
      }
    };
  }

  const statusData = await getWaitlistStatus();
  const isFounding = lead.kind === "founding";
  const message = isFounding
    ? duplicate
      ? "Founding Studio details updated — we’ve logged your latest preferences and will reach out directly."
      : "Founding Studio request received! We’ll reach out directly via your preferred channel to lock your $29/mo pilot slot."
    : duplicate
      ? "You’re already on the NoGyaan Cloud Wishlist — we updated your plan preference."
      : "You’re on the NoGyaan Cloud Wishlist! We’ll email you as soon as Cloud Studio opens.";

  return {
    status: 200,
    body: {
      ok: true,
      kind: lead.kind,
      duplicate,
      deliveredVia,
      message,
      counts: statusData.counts
    }
  };
}
