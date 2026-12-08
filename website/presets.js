(() => {
  const section = document.querySelector("#presets");
  if (!section) return;

  const PRESETS = {
    "indian-d2c-story": {
      id: "indian-d2c-story",
      slash: "/preset-indian-d2c-story",
      tryTarget: "chaiwaale",
      eyebrow: "ACTIVE CARTRIDGE // INDIAN-D2C-STORY",
      title: "Indian D2C & Cultural Emotional Storytelling",
      heuristics: [
        "Generational craftsmanship vs rapid modernization",
        "Father-son unspoken sacrifices & quiet pride",
        "Street tapri chai, galli cricket & neighborhood warmth",
        "Monsoon rains, local trains & everyday urban resilience"
      ],
      branches: [
        "1 · Nostalgic / Family Bond — high emotional resonance & human truth",
        "2 · Cultural Contrast / Everyday Chaos — relatable hustle & warmth",
        "3 · Quiet Underdog / Poetic Dignity — visual poetry & subtle triumph",
        "R · Recalibrate — explore a fresh cultural angle"
      ],
      dialogue:
        "Spoken character lines in natural conversational Hinglish; all camera, lens, and action directions in 100% English.",
      visual:
        "Golden-hour sun & warm tungsten bulbs; 35mm–85mm intimate close-ups of hands & eyes; terracotta, mustard, brass & chai brown.",
      tagline: "“Kyunki kuch cheezein sirf dil se banti hain.”"
    },
    "dev-product-launch": {
      id: "dev-product-launch",
      slash: "/preset-dev-product-launch",
      tryTarget: "pulsecode",
      eyebrow: "ACTIVE CARTRIDGE // DEV-PRODUCT-LAUNCH",
      title: "Developer Product Launch & Tech Showcase",
      heuristics: [
        "The 2 AM production bug pager nightmare",
        "Legacy spaghetti config vs clean local architecture",
        "Localhost works cleanly, production replicas crash",
        "3 keystrokes that fix an hour-long bottleneck"
      ],
      branches: [
        "1 · High-Stakes Incident — suspenseful failure turned triumphant ship",
        "2 · Deadpan Parody — satirical contrast against bloated legacy tools",
        "3 · Kinetic Speedrun — high-cadence hacker montage",
        "R · Recalibrate — explore an alternative builder persona"
      ],
      dialogue:
        "Strictly 100% English across all dialogue, voiceover, and directions. Zero Hinglish or regional slang.",
      visual:
        "High-contrast dark-mode rim light & glowing terminal reflections; 24mm multi-monitor setups & 50mm macro keyboard shots.",
      tagline: "“Engineered for builders who hate wasting keystrokes.”"
    },
    "tiktok-ugc-hook": {
      id: "tiktok-ugc-hook",
      slash: "/preset-tiktok-ugc-hook",
      tryTarget: "ugc",
      eyebrow: "ACTIVE CARTRIDGE // TIKTOK-UGC-HOOK",
      title: "TikTok & Reels High-Retention UGC Hook",
      heuristics: [
        "Controversial hot take / anti-guru debunk in 2 seconds",
        "Behind-the-scenes ‘secret’ workflow discovery",
        "Embarrassing before vs effortless after transformation",
        "Day-in-the-life chaos turning into a satisfying routine"
      ],
      branches: [
        "1 · Shocking Pattern Interrupt — sensory sound or unexpected frame one",
        "2 · Relatable Pain Point Callout — calls out viewer frustration in 0–2s",
        "3 · Visual Transformation Hook — starts at payoff, then rewinds",
        "R · Recalibrate — explore an alternative viral hook archetype"
      ],
      dialogue:
        "Strictly 100% English across all dialogue, voiceover, and directions with fast peer-to-peer creator cadence.",
      visual:
        "9:16 vertical framing, rapid 1.3× punch-ins & quick tilt-downs to hands; 24mm selfie vlog to 85mm reaction close-ups.",
      tagline: "“Try it before it sells out completely.”"
    }
  };

  const cards = [...section.querySelectorAll(".preset-card[data-preset-card]")];
  const inspectBtns = [...section.querySelectorAll(".preset-inspect-btn[data-inspect-preset]")];
  const eyebrowEl = document.querySelector("#ins-eyebrow");
  const titleEl = document.querySelector("#ins-title");
  const heuristicsEl = document.querySelector("#ins-heuristics");
  const branchesEl = document.querySelector("#ins-branches");
  const dialogueEl = document.querySelector("#ins-dialogue");
  const visualEl = document.querySelector("#ins-visual");
  const taglineEl = document.querySelector("#ins-tagline");
  const copyCmdBtn = document.querySelector("#ins-copy-cmd");
  const launchBtn = document.querySelector("#ins-launch-btn");

  let activeId = "indian-d2c-story";

  function renderList(ul, items) {
    if (!ul) return;
    ul.replaceChildren();
    items.forEach((txt) => {
      const li = document.createElement("li");
      li.textContent = txt;
      ul.append(li);
    });
  }

  function selectPreset(id) {
    const p = PRESETS[id];
    if (!p) return;
    activeId = id;

    cards.forEach((card) => {
      card.classList.toggle("is-selected", card.getAttribute("data-preset-card") === id);
    });
    inspectBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-inspect-preset") === id));
    });

    if (eyebrowEl) eyebrowEl.textContent = p.eyebrow;
    if (titleEl) titleEl.textContent = p.title;
    renderList(heuristicsEl, p.heuristics);
    renderList(branchesEl, p.branches);
    if (dialogueEl) dialogueEl.textContent = p.dialogue;
    if (visualEl) visualEl.textContent = p.visual;
    if (taglineEl) taglineEl.textContent = p.tagline;
    if (copyCmdBtn) copyCmdBtn.textContent = `Copy ${p.slash}`;
  }

  inspectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-inspect-preset");
      if (id) selectPreset(id);
    });
  });

  if (copyCmdBtn) {
    copyCmdBtn.addEventListener("click", () => {
      const p = PRESETS[activeId];
      if (!p) return;
      const done = () => {
        copyCmdBtn.textContent = `Copied ${p.slash}`;
        setTimeout(() => {
          if (PRESETS[activeId]?.id === p.id) {
            copyCmdBtn.textContent = `Copy ${p.slash}`;
          }
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(p.slash).then(done).catch(done);
      } else {
        done();
      }
    });
  }

  if (launchBtn) {
    launchBtn.addEventListener("click", () => {
      const p = PRESETS[activeId];
      if (!p) return;
      const trigger = section.querySelector(`[data-preset-try="${p.tryTarget}"]`);
      if (trigger && typeof trigger.click === "function") {
        trigger.click();
      }
    });
  }

  selectPreset(activeId);
})();

