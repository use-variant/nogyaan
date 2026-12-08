(() => {
  const root = document.querySelector("#eff-comparator");
  if (!root) return;

  const tabs = [...root.querySelectorAll(".eff-stage-tab[data-eff-step]")];
  const rawLog = document.querySelector("#eff-raw-log");
  const ngLog = document.querySelector("#eff-ng-log");
  const rawChip = document.querySelector("#eff-raw-chip");
  const ngChip = document.querySelector("#eff-ng-chip");
  const rawState = document.querySelector("#eff-raw-state");
  const rawEffort = document.querySelector("#eff-raw-effort");
  const ngState = document.querySelector("#eff-ng-state");
  const ngEffort = document.querySelector("#eff-ng-effort");
  const rawVisTitle = document.querySelector("#eff-raw-visual-title");
  const rawVisNote = document.querySelector("#eff-raw-visual-note");
  const ngVisTitle = document.querySelector("#eff-ng-visual-title");
  const ngVisNote = document.querySelector("#eff-ng-visual-note");

  const STEPS = [
    {
      rawChip: "~1,200 out tokens",
      ngChip: "~380 out tokens · −68%",
      rawVisTitle: "Essays instead of options",
      rawVisNote: "Both assistants dump long scripts early—forcing you to repeat format rules.",
      ngVisTitle: "One card, one keystroke",
      ngVisNote: "NoGyaan enforces 2-sentence choices and routes approvals cleanly.",
      rawState: "3 full story pitches stuck in context",
      rawEffort: "Writing rules & format instructions by hand",
      ngState: "Options 2 & 3 deleted from state",
      ngEffort: "1 keystroke · zero prompting rules",
      rawTurns: [
        {
          kind: "user",
          role: "You",
          tag: "Prompt",
          text: "Write 3 different ad ideas for sprint spikes, make sure they are 4 scenes, no camera jargon yet, keep them short."
        },
        {
          kind: "alert",
          role: "Claude / Codex",
          tag: "650-word wall",
          text: "Dumps three full multi-paragraph scripts anyway—already mixing 35mm dolly pans, voiceover lines, and camera cuts into every scene."
        },
        {
          kind: "user",
          role: "You",
          tag: "Re-guiding",
          text: "Stop adding camera specs and don’t write full scripts yet. Just give me one premise from Option 1."
        }
      ],
      ngTurns: [
        {
          kind: "mcp",
          role: "nogyaan MCP",
          tag: "init_brief",
          text: "Enforced 2-sentence law & anti-jargon gate. Waiting on 1 / 2 / 3."
        },
        {
          kind: "bot",
          role: "Claude / Codex",
          tag: "38 words",
          text: "1) One more lap — return after a setback. 2) False alarm — comedic twitch. 3) Reverse — finish to breath. Reply 1, 2, 3, or R."
        },
        {
          kind: "user",
          role: "You",
          tag: "Zero typing",
          keystroke: "1",
          text: "Approved premise locked via lock_core_theme."
        }
      ]
    },
    {
      rawChip: "~2,400 out tokens",
      ngChip: "~760 out tokens · −68%",
      rawVisTitle: "Buried under old drafts",
      rawVisNote: "Rejected scenes sit in history forever—causing Scene 3 drift and recaps.",
      ngVisTitle: "Dead branches pruned",
      ngVisNote: "Unpicked angles are deleted from state so Claude keeps full focus.",
      rawState: "Rejected story ideas still pollute Scene 3",
      rawEffort: "Constantly repeating earlier scene beats",
      ngState: "Only chosen scenes kept · Exit anchors linked",
      ngEffort: "1 keystroke per scene",
      rawTurns: [
        {
          kind: "alert",
          role: "Claude / Codex",
          tag: "Context drift",
          text: "In Scene 3, it blends Option 2’s comedy false-start into your emotional film and invents a coach character you rejected earlier."
        },
        {
          kind: "user",
          role: "You",
          tag: "Re-guiding",
          text: "No, forget the comedy idea and delete the coach. Remember she is alone on the track from Scene 1!"
        },
        {
          kind: "alert",
          role: "Claude / Codex",
          tag: "Full recap bloat",
          text: "Apologizes and reprints Scenes 1, 2, and 3 all over again—burning another 900 output tokens in chat."
        }
      ],
      ngTurns: [
        {
          kind: "mcp",
          role: "nogyaan MCP",
          tag: "branch_scene",
          text: "Pruned unpicked branches from state. Enforced entry bridge from Scene 2 exit frame."
        },
        {
          kind: "bot",
          role: "Claude / Codex",
          tag: "46 words",
          text: "Scene 3 options: 1) Lean into the curve. 2) Lateral track glide. 3) Overhead indigo contrast. Reply 1, 2, 3, or R."
        },
        {
          kind: "user",
          role: "You",
          tag: "1 keystroke",
          keystroke: "1",
          text: "Scene 3 locked. Saved cleanly to Studio without cluttering chat."
        }
      ]
    },
    {
      rawChip: "~3,600 out tokens",
      ngChip: "~1,150 out tokens · −68%",
      rawVisTitle: "Characters start morphing",
      rawVisNote: "Without locked refs, shoes, outfits, and lighting change mid-commercial.",
      ngVisTitle: "Cast & props locked",
      ngVisNote: "@CHAR_01, @PROD_01, and @BG_01 stay consistent across every shot.",
      rawState: "Wardrobe & product color morphs across shots",
      rawEffort: "Copy-pasting actor descriptions manually",
      ngState: "@CHAR_01 / @PROD_01 / @BG_01 frozen once",
      ngEffort: "Auto-injected into every shot",
      rawTurns: [
        {
          kind: "alert",
          role: "Claude / Codex",
          tag: "Hallucination",
          text: "Shot 1 describes orange spikes on blue track; by Shot 5 she wears white trainers on a red clay track under stadium floodlights."
        },
        {
          kind: "user",
          role: "You",
          tag: "Manual fix",
          text: "Keep her in the burnt-orange singlet and signal-orange spikes at dawn! And stop mixing narrator voiceover into the prompt."
        }
      ],
      ngTurns: [
        {
          kind: "mcp",
          role: "nogyaan MCP",
          tag: "lock_assets",
          text: "Frozen: @CHAR_01 (burnt-orange singlet), @PROD_01 (orange spikes), @BG_01 (indigo dawn track)."
        },
        {
          kind: "bot",
          role: "Claude / Codex",
          tag: "42 words",
          text: "Pitching Shot 1A: 1) Auteur 85mm hold. 2) Kinetic 35mm dolly. 3) Theatrical 24mm wide. Reply 1, 2, or 3."
        },
        {
          kind: "user",
          role: "You",
          tag: "Locked refs",
          keystroke: "1",
          text: "Compiles single-take prompt with @CHAR_01, @PROD_01, @BG_01 and Lip-Sync: NONE."
        }
      ]
    },
    {
      rawChip: "~4,800 out tokens",
      ngChip: "~1,530 out tokens · −68%",
      rawVisTitle: "Cluttered 8-shot rewrites",
      rawVisNote: "Asking to tweak one shot triggers a whole new 2,000-word chat dump.",
      ngVisTitle: "Surgical 1-shot re-roll",
      ngVisNote: "Only Shot 4B updates—and your full plan stays clean in Studio.",
      rawState: "2,000-word buried thread · hard to revise",
      rawEffort: "Scrolling up & re-generating whole ad",
      ngState: "Clean 1-shot re-roll · full plan in Studio",
      ngEffort: "Zero chat clutter · instant Studio view",
      rawTurns: [
        {
          kind: "user",
          role: "You",
          tag: "Revision pain",
          text: "Can you change just Shot 4B to a tighter portrait without altering Scenes 1–3?"
        },
        {
          kind: "alert",
          role: "Claude / Codex",
          tag: "Cluttered rewrite",
          text: "Rewrites the entire 8-shot treatment in chat anyway—shifting Shot 2A’s lens and burying your approved prompts."
        }
      ],
      ngTurns: [
        {
          kind: "mcp",
          role: "nogyaan MCP",
          tag: "reroll_node",
          text: "Targeted Scene 4 Shot B only. Scenes 1–3 and spatial memory untouched."
        },
        {
          kind: "bot",
          role: "Claude / Codex",
          tag: "35 words",
          text: "Updated Shot 4B (85mm f/1.8 tight portrait) and preserved INGRESS from 4A. Studio synced."
        },
        {
          kind: "user",
          role: "Studio",
          tag: "Clutter-free",
          text: "Full script & PDF treatment live in Studio—chat stays short from Brief to Cut."
        }
      ]
    }
  ];

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function renderTurnList(container, turns) {
    if (!container) return;
    container.replaceChildren();
    turns.forEach((t) => {
      const cls =
        "eff-turn" +
        (t.kind === "user" ? " is-user" : "") +
        (t.kind === "mcp" ? " is-mcp" : "") +
        (t.kind === "alert" ? " is-alert" : "");
      const card = el("div", cls);
      const roleRow = el("div", "eff-turn-role");
      roleRow.append(el("span", "", t.role), el("span", "eff-turn-tag", t.tag));
      const body = el("div", "eff-turn-text");
      if (t.keystroke) {
        body.append(el("span", "eff-keystroke", t.keystroke));
      }
      body.append(document.createTextNode(t.text));
      card.append(roleRow, body);
      container.append(card);
    });
  }

  function selectStep(stepIdx) {
    const data = STEPS[stepIdx] || STEPS[0];
    tabs.forEach((t, i) => {
      t.setAttribute("aria-selected", String(i === stepIdx));
    });

    if (rawChip) rawChip.textContent = data.rawChip;
    if (ngChip) ngChip.textContent = data.ngChip;
    if (rawVisTitle) rawVisTitle.textContent = data.rawVisTitle;
    if (rawVisNote) rawVisNote.textContent = data.rawVisNote;
    if (ngVisTitle) ngVisTitle.textContent = data.ngVisTitle;
    if (ngVisNote) ngVisNote.textContent = data.ngVisNote;
    if (rawState) rawState.textContent = data.rawState;
    if (rawEffort) rawEffort.textContent = data.rawEffort;
    if (ngState) ngState.textContent = data.ngState;
    if (ngEffort) ngEffort.textContent = data.ngEffort;

    renderTurnList(rawLog, data.rawTurns);
    renderTurnList(ngLog, data.ngTurns);
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.getAttribute("data-eff-step"));
      if (!Number.isNaN(idx)) selectStep(idx);
    });
  });

  selectStep(0);
})();

