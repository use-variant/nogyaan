const el = (id) => document.getElementById(id);

const SETUP_CLIENTS = {
  "Claude Code": {
    tag: "CLAUDE CODE // USER-SCOPED MCP",
    note: "Paste in Claude Code local chat",
    prompt:
      "Install nogyaan@2.1.2 from npm as a user-scoped local MCP server named nogyaan. Use nogyaan serve as the server entry point. Verify that it appears in claude mcp list and tell me if I need to restart.",
    cliLabel: {
      unix: "TERMINAL ALTERNATIVE · MACOS / LINUX",
      win: "TERMINAL ALTERNATIVE · WINDOWS POWERSHELL"
    },
    cli: {
      unix: "claude mcp add --transport stdio --scope user nogyaan -- npx -y nogyaan@2.1.2 serve",
      win: "claude mcp add --transport stdio --scope user nogyaan -- cmd.exe /d /c npx.cmd -y nogyaan@2.1.2 serve"
    },
    tip: {
      prefix: "Open a fresh session, check ",
      code: "/mcp",
      suffix: ", then ask “Use NoGyaan to storyboard a 15-second product ad.”"
    }
  },
  Codex: {
    tag: "CODEX DESKTOP OR CLI // LOCAL MCP",
    note: "Paste in local Codex chat",
    prompt:
      "Install nogyaan@2.1.2 from npm as a local MCP server named nogyaan. Use nogyaan serve as the server entry point. Verify that it appears in codex mcp list and tell me if I need to restart.",
    cliLabel: {
      unix: "TERMINAL ALTERNATIVE · MACOS / LINUX",
      win: "TERMINAL ALTERNATIVE · WINDOWS POWERSHELL"
    },
    cli: {
      unix: "codex mcp add nogyaan -- npx -y nogyaan@2.1.2 serve",
      win: "codex mcp add nogyaan -- cmd.exe /d /c npx.cmd -y nogyaan@2.1.2 serve"
    },
    tip: {
      prefix: "Open a fresh session, check ",
      code: "codex mcp list",
      suffix: ", then ask “Use NoGyaan to storyboard a 15-second product ad.”"
    }
  },
  Antigravity: {
    tag: "ANTIGRAVITY // INSTALL NOGYAAN MCP",
    note: "Use Install NoGyaan in Antigravity",
    prompt:
      "Install nogyaan@2.1.2 from npm as a local MCP server named nogyaan. Add it via Install NoGyaan to Antigravity (~/.gemini/config/mcp_config.json) using npx -y nogyaan@2.1.2 serve (Windows: cmd.exe /d /c npx.cmd -y nogyaan@2.1.2 serve). Verify nogyaan appears under Additional Options (...) > MCP Servers and tell me if I need to refresh.",
    cliLabel: {
      unix: "MCP_CONFIG.JSON ENTRY (~/.GEMINI/CONFIG/MCP_CONFIG.JSON)",
      win: "MCP_CONFIG.JSON ENTRY (WINDOWS POWERSHELL / CMD)"
    },
    cli: {
      unix: '"nogyaan": {\n  "command": "npx",\n  "args": ["-y", "nogyaan@2.1.2", "serve"]\n}',
      win: '"nogyaan": {\n  "command": "cmd.exe",\n  "args": ["/d", "/c", "npx.cmd", "-y", "nogyaan@2.1.2", "serve"]\n}'
    },
    tip: {
      prefix: "Check ",
      code: "Additional Options (...) > MCP Servers",
      suffix: " to confirm NoGyaan loads, then ask “Use NoGyaan to storyboard a 15-second product ad.”"
    }
  }
};

let activeClient = "Claude Code";
let activeOs = "unix";

function renderSetupTip(node, tip) {
  if (!node || !tip) return;
  const codeEl = document.createElement("code");
  codeEl.textContent = tip.code;
  node.replaceChildren(
    document.createTextNode(tip.prefix),
    codeEl,
    document.createTextNode(tip.suffix)
  );
}

function renderSetupState() {
  const spec = SETUP_CLIENTS[activeClient] || SETUP_CLIENTS["Claude Code"];
  const osKey = activeOs === "win" ? "win" : "unix";

  document.querySelectorAll("[data-setup-client]").forEach((btn) => {
    const selected = btn.getAttribute("data-setup-client") === activeClient;
    btn.setAttribute("aria-selected", selected ? "true" : "false");
  });

  document.querySelectorAll("[data-setup-os]").forEach((btn) => {
    const pressed = btn.getAttribute("data-setup-os") === osKey;
    btn.setAttribute("aria-pressed", pressed ? "true" : "false");
  });

  if (el("setup-client-tag")) el("setup-client-tag").textContent = spec.tag;
  if (el("setup-client-note")) el("setup-client-note").textContent = spec.note;
  if (el("prompt")) el("prompt").textContent = spec.prompt;
  if (el("setup-cli-label")) el("setup-cli-label").textContent = spec.cliLabel[osKey];
  if (el("setup-cli")) el("setup-cli").textContent = spec.cli[osKey];
  renderSetupTip(el("setup-tip"), spec.tip);

  const copyBtn = el("copy");
  if (copyBtn) {
    copyBtn.textContent = "Copy Install NoGyaan prompt";
    copyBtn.classList.remove("is-copied");
  }
  const copyCliBtn = el("copy-cli");
  if (copyCliBtn) {
    copyCliBtn.textContent = "Copy snippet";
    copyCliBtn.classList.remove("is-copied");
  }
}

async function copyTextWithFeedback(text, btn, defaultLabel, copiedLabel, fallbackNode, trackEventName) {
  if (!btn) return;
  try {
    await navigator.clipboard.writeText(text);
    if (trackEventName && typeof window.va === "function") {
      window.va("event", { name: trackEventName, data: { client: activeClient } });
    }
    btn.textContent = copiedLabel;
    btn.classList.add("is-copied");
    setTimeout(() => {
      btn.textContent = defaultLabel;
      btn.classList.remove("is-copied");
    }, 1800);
  } catch {
    if (fallbackNode) {
      const range = document.createRange();
      range.selectNodeContents(fallbackNode);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    btn.textContent = "Selected — copy";
  }
}

document.querySelectorAll("[data-setup-client]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const next = btn.getAttribute("data-setup-client");
    if (SETUP_CLIENTS[next]) {
      activeClient = next;
      renderSetupState();
    }
  });
});

document.querySelectorAll("[data-setup-os]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const nextOs = btn.getAttribute("data-setup-os");
    if (nextOs === "win" || nextOs === "unix") {
      activeOs = nextOs;
      renderSetupState();
    }
  });
});

if (el("copy")) {
  el("copy").addEventListener("click", () => {
    copyTextWithFeedback(
      el("prompt").textContent,
      el("copy"),
      "Copy Install NoGyaan prompt",
      "Copied!",
      el("prompt"),
      "copy_setup_prompt"
    );
  });
}

if (el("copy-cli")) {
  el("copy-cli").addEventListener("click", () => {
    copyTextWithFeedback(
      el("setup-cli").textContent,
      el("copy-cli"),
      "Copy snippet",
      "Copied!",
      el("setup-cli"),
      "copy_setup_cli"
    );
  });
}

if (el("copy-mcpb-starter")) {
  el("copy-mcpb-starter").addEventListener("click", () => {
    copyTextWithFeedback(
      "Start a NoGyaan brief.",
      el("copy-mcpb-starter"),
      "Copy starter prompt",
      "Copied!",
      null,
      "copy_mcpb_starter"
    );
  });
}

renderSetupState();
