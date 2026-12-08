const el = (id) => document.getElementById(id);

let activeCurrency = "usd";
let activeServiceTab = "waitlist";

function applyCurrency(currency) {
  activeCurrency = currency === "inr" ? "inr" : "usd";

  document.querySelectorAll("[data-currency]").forEach((btn) => {
    btn.setAttribute(
      "aria-pressed",
      btn.getAttribute("data-currency") === activeCurrency ? "true" : "false"
    );
  });

  document.querySelectorAll("[data-price-usd][data-price-inr]").forEach((node) => {
    node.textContent =
      activeCurrency === "inr"
        ? node.getAttribute("data-price-inr")
        : node.getAttribute("data-price-usd");
  });

  document.querySelectorAll("[data-alt-usd][data-alt-inr]").forEach((node) => {
    node.textContent =
      activeCurrency === "inr"
        ? node.getAttribute("data-alt-inr")
        : node.getAttribute("data-alt-usd");
  });

  document.querySelectorAll("[data-currency-input]").forEach((input) => {
    input.value = activeCurrency;
  });
}

function setServiceTab(tab) {
  activeServiceTab = tab === "founding" ? "founding" : "waitlist";

  document.querySelectorAll("[data-service-tab]").forEach((btn) => {
    const selected = btn.getAttribute("data-service-tab") === activeServiceTab;
    btn.setAttribute("aria-selected", selected ? "true" : "false");
  });

  document.querySelectorAll("[data-service-panel]").forEach((panel) => {
    const match = panel.getAttribute("data-service-panel") === activeServiceTab;
    panel.hidden = !match;
  });
}

document.querySelectorAll("[data-currency]").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyCurrency(btn.getAttribute("data-currency"));
  });
});

document.querySelectorAll("[data-service-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    setServiceTab(btn.getAttribute("data-service-tab"));
  });
});

document.querySelectorAll("[data-select-plan]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const plan = btn.getAttribute("data-select-plan") || "studio";
    if (plan === "founding") {
      setServiceTab("founding");
    } else {
      setServiceTab("waitlist");
      const planSelect = el("wl-plan");
      if (planSelect) {
        planSelect.value = plan;
      }
    }
    const target = el("cloud-access");
    if (target && typeof target.scrollIntoView === "function") {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Support deep links like pricing.html?mode=founding&plan=studio#cloud-access
try {
  const params = new URLSearchParams(window.location?.search || "");
  const mode = params.get("mode");
  const plan = params.get("plan");
  const curr = params.get("currency");
  if (curr === "inr" || curr === "usd") activeCurrency = curr;
  if (mode === "founding") {
    setServiceTab("founding");
  } else {
    setServiceTab("waitlist");
    if (plan && el("wl-plan")) {
      el("wl-plan").value = plan;
    }
  }
} catch {
  setServiceTab("waitlist");
}

applyCurrency(activeCurrency);
