import { getWaitlistStatus, submitLead } from "./_store.js";

async function readBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "string") {
      return JSON.parse(req.body || "{}");
    }
    return req.body;
  }

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.setHeader("Allow", "GET, POST, OPTIONS");
    res.end();
    return;
  }

  try {
    if (req.method === "GET") {
      const status = await getWaitlistStatus();
      sendJson(res, 200, status);
      return;
    }

    if (req.method === "POST") {
      let payload;
      try {
        payload = await readBody(req);
      } catch {
        sendJson(res, 400, { ok: false, error: "Malformed JSON request body." });
        return;
      }
      const result = await submitLead(payload);
      sendJson(res, result.status, result.body);
      return;
    }

    res.setHeader("Allow", "GET, POST, OPTIONS");
    sendJson(res, 405, { ok: false, error: `Method ${req.method} not allowed.` });
  } catch (err) {
    console.error("[nogyaan waitlist api]", err);
    sendJson(res, 500, {
      ok: false,
      error: "Unable to record your request right now. Please try again in a moment."
    });
  }
}

