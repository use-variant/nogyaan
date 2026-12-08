(() => {
  const el = (id) => document.getElementById(id);
  const forms = Array.from(document.querySelectorAll("[data-waitlist-form]"));
  if (!forms.length && !document.querySelector("[data-waitlist-count]")) return;

  function updateCounts(counts) {
    if (!counts || typeof counts !== "object") return;
    document.querySelectorAll("[data-waitlist-count]").forEach((node) => {
      node.textContent = String(counts.waitlist ?? 0);
    });
    document.querySelectorAll("[data-founding-left]").forEach((node) => {
      const left = counts.foundingSpotsLeft;
      const total = counts.foundingSpotsTotal || 10;
      node.textContent =
        left !== undefined ? `${left} of ${total} spots open` : `First ${total} spots open`;
    });
    document.querySelectorAll("[data-market-stat]").forEach((node) => {
      const w = counts.waitlist ?? 0;
      const left = counts.foundingSpotsLeft ?? 10;
      const total = counts.foundingSpotsTotal || 10;
      node.textContent = `${w} on cloud wishlist · ${left}/${total} founding spots open`;
    });
  }

  async function refreshStatus() {
    if (window.location?.protocol === "file:") return;
    try {
      const res = await fetch("/api/waitlist", { method: "GET" });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.ok && data.counts) {
        updateCounts(data.counts);
      }
    } catch {
      // Static preview without server running; keep clean default copy
    }
  }

  function setStatus(statusEl, state, msg) {
    if (!statusEl) return;
    statusEl.hidden = false;
    statusEl.setAttribute("data-state", state);
    statusEl.textContent = msg;
  }

  forms.forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const statusEl = form.querySelector("[data-form-status]");
      const originalLabel = submitBtn ? submitBtn.textContent : "";

      const fd = new FormData(form);
      const payload = {};
      for (const [k, v] of fd.entries()) {
        payload[k] = typeof v === "string" ? v.trim() : "";
      }

      if (!payload.kind) {
        payload.kind = form.getAttribute("data-waitlist-form") || "waitlist";
      }
      if (!payload.currency) {
        const activeCurr = document.querySelector("[data-currency][aria-pressed='true']");
        payload.currency = activeCurr ? activeCurr.getAttribute("data-currency") : "usd";
      }
      payload.source_page = window.location?.pathname || "website";

      if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email)) {
        setStatus(statusEl, "error", "Please enter a valid email address.");
        return;
      }

      if (payload.kind === "founding") {
        if (!payload.name || payload.name.length < 2) {
          setStatus(statusEl, "error", "Please enter your name so the founder can reach out.");
          return;
        }
        if (!payload.studio_name || payload.studio_name.length < 2) {
          setStatus(statusEl, "error", "Please enter your studio, agency, or brand name.");
          return;
        }
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent =
          payload.kind === "founding" ? "Sending request..." : "Joining wishlist...";
      }
      setStatus(statusEl, "pending", "Connecting to waitlist service...");

      try {
        const res = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => null);

        if (!res.ok || !data || !data.ok) {
          const errMsg =
            (data && data.error) ||
            (window.location?.protocol === "file:"
              ? "Run website via local dev server (`node website/local-dev.mjs`) or Vercel to submit."
              : "Could not submit right now. Please try again.");
          setStatus(statusEl, "error", errMsg);
        } else {
          if (data.counts) updateCounts(data.counts);
          if (typeof window.va === "function") {
            window.va("event", {
              name: payload.kind === "founding" ? "founding_connect" : "wishlist_signup",
              data: { plan: payload.plan_interest || "studio", currency: payload.currency || "usd" }
            });
          }
          setStatus(statusEl, "success", data.message || "You’re on the list!");
          const emailKeep = payload.email;
          form.reset();
          const emailInput = form.querySelector('input[name="email"]');
          if (emailInput && data.duplicate) {
            emailInput.value = emailKeep;
          }
        }
      } catch {
        setStatus(
          statusEl,
          "error",
          window.location?.protocol === "file:"
            ? "Offline file preview: start `node website/local-dev.mjs` or host on Vercel to submit."
            : "Network error while saving your request. Please retry."
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  });

  refreshStatus();
})();
