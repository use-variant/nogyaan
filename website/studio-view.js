(() => {
  const mount = document.querySelector("#nogyaan-studio-mount");
  if (!mount) return;

  const bannerEl = document.querySelector("#studio-sync-banner");

  const DUMMY_SESSIONS = [
    {
      sessionId: "starting-line-spikes",
      isDummy: true,
      project_id: "STARTING LINE // SPRINT SPIKES",
      global_medium: "Live-Action Cinematic",
      core_premise:
        "One more lap — A sprinter returns to the empty dawn track after a setback, letting the tactile tension of carbon spikes anchor her rhythm before the starting gun.",
      global_director_notes:
        "Burnt-orange singlet and signal-orange spikes against deep indigo polyurethane lanes. Zero on-camera lip-sync; match-cut every exit frame seamlessly into the next shot's ingress.",
      assets: {
        product: "Aero Carbon Sprint Spikes in signal orange with brushed steel pins and crisp white laces.",
        characters: {
          CHAR_01: "24yo Black female track sprinter, high ponytail, burnt-orange race singlet and shorts, poised focused gaze."
        },
        backgrounds: {
          BG_01: "Indigo polyurethane 400m track, crisp white chalk lane lines, empty dawn stadium with low golden horizon glow."
        }
      },
      scenes: [
        {
          scene_id: "SCENE_01_SETUP",
          locked_script: {
            id: "SCR_01",
            style: "Heartfelt",
            txt: "Dawn hush hangs over lane four as weathered hands pull orange laces taut over brushed steel spikes.",
            audio_stem: {
              dialogue: null,
              sfx: "Crisp lace pull, faint fabric rustle, distant hollow stadium breeze."
            }
          },
          active_refs: ["@CHAR_01", "@PROD_01", "@BG_01"],
          spatial_memory: [
            "Runner crouched low in Lane 4 facing east",
            "Warm low horizon key light from camera-left",
            "Starting blocks anchored 1.2m behind chalk start line"
          ],
          last_shot_egress: "Fingertips settle gently against white chalk start line while heels lock into starting blocks.",
          shots: {
            SHOT_1A: {
              id: "SHOT_1A",
              style: "Auteur",
              visual_intent: "Hold tightly on scarred knuckles cinching orange laces over the carbon plate before revealing the stadium.",
              sota_payload:
                "[Refs: @CHAR_01, @PROD_01, @BG_01] 85mm f/1.8 macro-portrait, locked static low angle 20cm above track surface, warm low raking key from camera-left. INGRESS: Opens on resting orange spikes inside @BG_01. ACTION: @CHAR_01 pulls white laces tight across @PROD_01, pins biting softly into indigo rubber; zero internal cuts. EGRESS: Hands drop cleanly toward track surface."
            },
            SHOT_1B: {
              id: "SHOT_1B",
              style: "Kinetic",
              visual_intent: "Follow her slow exhale in cool dawn air as she settles fingertips onto the chalk line.",
              sota_payload:
                "[Refs: @CHAR_01, @PROD_01, @BG_01] 35mm anamorphic f/2.0, smooth subtle downward boom settle, golden rim highlight along shoulders. INGRESS: Hands drop cleanly toward track surface. ACTION: @CHAR_01 lowers into crouch inside @BG_01, fingertips meeting chalk line ahead of @PROD_01; zero internal cuts. EGRESS: Fingertips settle gently against white chalk start line while heels lock into starting blocks."
            }
          }
        },
        {
          scene_id: "SCENE_02_CATALYST",
          locked_script: {
            id: "SCR_02",
            style: "Minimalist",
            txt: "A distant stadium gate clanks like a false gun; she does not flinch, rising cleanly into set posture.",
            audio_stem: {
              dialogue: null,
              sfx: "Metallic distant gate clack, steady measured inhale, soft spike creak."
            }
          },
          active_refs: ["@CHAR_01", "@PROD_01", "@BG_01"],
          spatial_memory: [
            "Calf muscles coiled cleanly over aluminum pedals",
            "Gaze locked straight down Lane 4 toward finish tape",
            "Side-profile silhouette framed by clean lane stripes"
          ],
          last_shot_egress: "Hips lift into poised set position, gaze locked straight down Lane 4.",
          shots: {
            SHOT_2A: {
              id: "SHOT_2A",
              style: "Theatrical",
              visual_intent: "Symmetrical lane-level frame isolating coiled calf tension and motionless shoulders when the gate clacks.",
              sota_payload:
                "[Refs: @CHAR_01, @PROD_01, @BG_01] 50mm f/1.4 prime, dead-level side profile track hold, crisp dawn side light carving muscle and track grain. INGRESS: Fingertips settle gently against white chalk start line while heels lock into starting blocks. ACTION: @CHAR_01 lifts smoothly into set stance inside @BG_01, @PROD_01 firmly planted; zero internal cuts. EGRESS: Hips lift into poised set position, gaze locked straight down Lane 4."
            }
          }
        },
        {
          scene_id: "SCENE_03_TWIST",
          locked_script: {
            id: "SCR_03",
            style: "Kinetic",
            txt: "She explodes out of the blocks and carves the indigo curve, burnt-orange stride matching the bend's clean arc.",
            audio_stem: {
              dialogue: null,
              sfx: "Explosive rubber bite off blocks, rhythmic sprint footfalls fading into clean wind rush."
            }
          },
          active_refs: ["@CHAR_01", "@PROD_01", "@BG_01"],
          spatial_memory: [
            "Body leaning 18 degrees inward around Lane 4 curve",
            "Tracking dolly moving parallel along outer rail",
            "White lane markings sweeping diagonally right-to-left"
          ],
          last_shot_egress: "Chest surges upright out of the curve apex into the sunlit home straight.",
          shots: {
            SHOT_3A: {
              id: "SHOT_3A",
              style: "Kinetic",
              visual_intent: "Low parallel tracking glide keeping pace with her mid-curve stride so the blue oval streaks underneath.",
              sota_payload:
                "[Refs: @CHAR_01, @PROD_01, @BG_01] 35mm f/2.0 tracking dolly lateral glide, golden morning rim lighting across @CHAR_01. INGRESS: Hips lift into poised set position, gaze locked straight down Lane 4. ACTION: @CHAR_01 drives smoothly around the curve inside @BG_01, @PROD_01 biting crisply with every stride; zero internal cuts. EGRESS: Chest surges upright out of the curve apex into the sunlit home straight."
            }
          }
        },
        {
          scene_id: "SCENE_04_CLIMAX",
          locked_script: {
            id: "SCR_04",
            style: "Heartfelt",
            txt: "Past the finish she slows without checking the clock, tips her face toward warm sun, and exhales a quiet smile.",
            audio_stem: {
              dialogue: null,
              sfx: "Slowing footsteps on rubber, long unhurried exhale, soft morning birdsong."
            }
          },
          active_refs: ["@CHAR_01", "@PROD_01", "@BG_01"],
          spatial_memory: [
            "Standing tall past finish chalk line",
            "Warm amber backlight grazing brow and shoulders",
            "Empty bleachers softly defocused behind subject"
          ],
          last_shot_egress: "Face tips upward into warm amber light with a calm, unhurried smile.",
          shots: {
            SHOT_4A: {
              id: "SHOT_4A",
              style: "Auteur",
              visual_intent: "Stay close on her glistening face as sprint intensity melts into quiet relief.",
              sota_payload:
                "[Refs: @CHAR_01, @PROD_01, @BG_01] 85mm f/1.4 portrait prime, slow gentle push-in stopping on chest-up close-up, warm golden side key. INGRESS: Chest surges upright out of the curve apex into the sunlit home straight. ACTION: @CHAR_01 decelerates inside @BG_01 past the finish line, tips chin slightly upward, and exhales calmly; zero internal cuts. EGRESS: Face tips upward into warm amber light with a calm, unhurried smile."
            }
          }
        }
      ]
    },
    {
      sessionId: "chaiwaale-kadak-chai",
      isDummy: true,
      project_id: "CHAIWAALE // KADAK CTC",
      global_medium: "Live-Action Cinematic",
      core_premise:
        "Shaam ke paanch baje — Turning solitary 5 PM laptop fatigue into five minutes of warm human connection over boiling spiced chai.",
      global_director_notes:
        "Warm tungsten tungsten-vs-twilight contrast. Hinglish spoken dialogue separated cleanly into audio stems; zero on-camera lip-sync inside video payloads.",
      assets: {
        product: "ChaiWaale matte kraft tin, brass measuring spoon, and steaming earthen kulhad.",
        characters: {
          CHAR_01: "Late-20s Bengaluru designer in soft olive cotton shirt, tired warm eyes, rolled sleeves.",
          CHAR_02: "Close teammate carrying two steaming kulhads carefully on a small wooden tray."
        },
        backgrounds: {
          BG_01: "Warm apartment-studio kitchen counter and rain-streaked balcony window overlooking evening street lights."
        }
      },
      scenes: [
        {
          scene_id: "SCENE_01_SETUP",
          locked_script: {
            id: "SCR_01",
            style: "Heartfelt",
            txt: "Cold coffee sits beside a glowing Slack window until rain taps the balcony glass and the kettle starts humming.",
            audio_stem: {
              dialogue: null,
              sfx: "Monsoon rain on glass, subtle kettle simmer, muted keyboard taps."
            }
          },
          active_refs: ["@CHAR_01", "@PROD_01", "@BG_01"],
          spatial_memory: [
            "Laptop placed camera-right casting cool cyan glow",
            "Untouched ChaiWaale tin resting near warm kitchen lamp camera-left"
          ],
          last_shot_egress: "Fingers pause above keyboard as head turns toward warm kitchen steam.",
          shots: {
            SHOT_1A: {
              id: "SHOT_1A",
              style: "Auteur",
              visual_intent: "Contrast cool screen fatigue on his face against the warm tungsten glow of the untouched chai tin.",
              sota_payload:
                "[Refs: @CHAR_01, @PROD_01, @BG_01] 50mm f/1.4 prime, slow lateral rack focus from glowing desk monitor to @PROD_01 on counter. INGRESS: Opens on @CHAR_01 seated at dusk inside @BG_01. ACTION: @CHAR_01 pauses typing as warm steam rises off-camera; zero internal cuts. EGRESS: Fingers pause above keyboard as head turns toward warm kitchen steam."
            }
          }
        },
        {
          scene_id: "SCENE_02_CLIMAX",
          locked_script: {
            id: "SCR_02",
            style: "Heartfelt",
            txt: "Steaming kulhads land beside the closed laptop; one slow sip restores the quiet smile of home.",
            audio_stem: {
              dialogue: "Paanch minute, bas.",
              sfx: "Clay kulhad set on wood, gentle chai pour, soft evening breeze."
            }
          },
          active_refs: ["@CHAR_01", "@CHAR_02", "@PROD_01", "@BG_01"],
          spatial_memory: [
            "Laptop lid folded shut center-frame",
            "Two earthen kulhads steaming cleanly beside @PROD_01"
          ],
          last_shot_egress: "Both palms wrapped comfortably around warm kulhad catching golden window light.",
          shots: {
            SHOT_2A: {
              id: "SHOT_2A",
              style: "Auteur",
              visual_intent: "Close intimate frame as both hands wrap around the warm earthen cup and shoulders finally drop.",
              sota_payload:
                "[Refs: @CHAR_01, @CHAR_02, @PROD_01, @BG_01] 85mm f/1.8 warm amber key light, locked subtle breathing hold. INGRESS: Fingers pause above keyboard as head turns toward warm kitchen steam. ACTION: @CHAR_02 sets @PROD_01 kulhad beside closed laptop in @BG_01; @CHAR_01 cups it warmly and exhales; zero internal cuts. EGRESS: Both palms wrapped comfortably around warm kulhad catching golden window light."
            }
          }
        }
      ]
    }
  ];

  const studioState = {
    selectedSessionId: DUMMY_SESSIONS[0].sessionId,
    liveSession: null,
    copiedShotId: null,
    collapsedPayloads: {},
    mobilePane: "timeline", // 'timeline' | 'assets'
    toastTimer: null
  };

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function getAvailableSessions() {
    const list = [];
    if (studioState.liveSession) list.push(studioState.liveSession);
    DUMMY_SESSIONS.forEach((d) => list.push(d));
    return list;
  }

  function getActiveSession() {
    const all = getAvailableSessions();
    return (
      all.find((s) => s.sessionId === studioState.selectedSessionId) || all[0]
    );
  }

  function showToast(msg) {
    const t = mount.querySelector(".ngs-toast");
    if (!t) return;
    t.textContent = msg || "PROMPT COPIED TO CLIPBOARD";
    t.classList.add("show");
    clearTimeout(studioState.toastTimer);
    studioState.toastTimer = setTimeout(() => {
      t.classList.remove("show");
    }, 2000);
  }

  function copyPayload(shotId, medium, payloadText) {
    const full = `[${medium}] ${payloadText}`;
    const done = () => {
      studioState.copiedShotId = shotId;
      render();
      showToast("PROMPT COPIED TO CLIPBOARD");
      setTimeout(() => {
        if (studioState.copiedShotId === shotId) {
          studioState.copiedShotId = null;
          render();
        }
      }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full).then(done).catch(() => fallbackCopy(full, done));
    } else {
      fallbackCopy(full, done);
    }
  }

  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch {
      // ignore
    }
    ta.remove();
    done();
  }

  function exportPrintableTreatment(session) {
    const lines = [
      "NOGYAAN STUDIO // DIRECTOR'S TREATMENT",
      `PROJECT: ${session.project_id}`,
      `GLOBAL RENDER MEDIUM: [${session.global_medium}]`,
      "",
      "CAMPAIGN CORE PREMISE:",
      session.core_premise || "No core premise locked yet.",
      session.global_director_notes ? `\nPERSISTENT CINEMATIC RULES:\n${session.global_director_notes}` : "",
      "",
      "ASSET BIBLE:",
      `- @PROD_01: ${session.assets?.product || "Pending"}`,
      ...Object.entries(session.assets?.characters || {}).map(([k, v]) => `- @${k.replace(/^@/, "")}: ${v}`),
      ...Object.entries(session.assets?.backgrounds || {}).map(([k, v]) => `- @${k.replace(/^@/, "")}: ${v}`),
      ""
    ];

    (session.scenes || []).forEach((sc, idx) => {
      const txt = sc.locked_script?.txt || sc.locked_script?.narrative_block || "Pending script";
      lines.push(`=== ACT 0${idx + 1} // ${sc.scene_id} ===`);
      lines.push(`Narrative: "${txt}"`);
      if (sc.active_refs?.length) lines.push(`Refs: ${sc.active_refs.join("  ")}`);
      if (sc.spatial_memory?.length) lines.push(`Spatial: ${sc.spatial_memory.join(" | ")}`);
      if (sc.last_shot_egress) lines.push(`Egress: ${sc.last_shot_egress}`);
      Object.entries(sc.shots || {}).forEach(([k, sh]) => {
        lines.push(`  [${k}] (${sh.style || "Shot"})`);
        if (sh.visual_intent) lines.push(`  Visual Intent: ${sh.visual_intent}`);
        lines.push(`  Payload: [${session.global_medium}] ${sh.sota_payload}`);
      });
      lines.push("");
    });

    const formatted = lines.filter((l) => l !== null && l !== undefined).join("\n");
    try {
      const blob = new Blob([formatted], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `nogyaan-${session.sessionId}-treatment.txt`;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("DIRECTOR'S TREATMENT EXPORTED");
    } catch {
      fallbackCopy(formatted, () => showToast("TREATMENT COPIED TO CLIPBOARD"));
    }
  }

  function renderBanner(active) {
    if (!bannerEl) return;
    bannerEl.replaceChildren();
    const isLive = !active.isDummy;
    const pill = el("span", "studio-sync-pill" + (isLive ? " is-live" : ""));
    pill.append(
      el("span", "studio-sync-dot"),
      document.createTextNode(
        isLive
          ? `Synced live from your Claude chat · ${active.project_id}`
          : "Sample production loaded · Customize in Claude above to sync live"
      )
    );
    const jump = el("a", "studio-sync-jump", isLive ? "Back to Claude chat ↑" : "Direct your own version ↑");
    jump.href = "#direct-study";
    bannerEl.append(pill, jump);
  }

  function render() {
    const active = getActiveSession();
    const sessions = getAvailableSessions();
    const isLive = !active.isDummy;
    const assets = active.assets || { characters: {}, backgrounds: {}, product: "" };
    const scenes = active.scenes || [];

    renderBanner(active);

    mount.replaceChildren();
    const app = el("div", "ngs-app");
    app.setAttribute("data-pane", studioState.mobilePane);

    // 1. Global Header (52px monochrome)
    const header = el("div", "ngs-header");
    const brand = el("div", "ngs-brand");
    const mark = el("div", "ngs-logo-mark", "n.");
    mark.setAttribute("aria-hidden", "true");
    brand.append(
      mark,
      el("span", "ngs-app-title", "NOGYAAN STUDIO"),
      el("span", "ngs-badge", "THE DIRECTOR'S TREATMENT")
    );

    const headerRight = el("div", "ngs-header-right");
    const mobileSwitch = el("div", "ngs-mobile-switch");
    mobileSwitch.setAttribute("role", "tablist");
    const tabTimeline = el("button", "", "Timeline");
    tabTimeline.type = "button";
    tabTimeline.setAttribute("aria-selected", String(studioState.mobilePane === "timeline"));
    tabTimeline.onclick = () => {
      studioState.mobilePane = "timeline";
      render();
    };
    const tabAssets = el("button", "", "Asset Locker");
    tabAssets.type = "button";
    tabAssets.setAttribute("aria-selected", String(studioState.mobilePane === "assets"));
    tabAssets.onclick = () => {
      studioState.mobilePane = "assets";
      render();
    };
    mobileSwitch.append(tabTimeline, tabAssets);

    const exportBtn = el("button", "ngs-action-btn", "EXPORT NOGYAAN PDF");
    exportBtn.type = "button";
    exportBtn.onclick = () => exportPrintableTreatment(active);

    headerRight.append(
      mobileSwitch,
      exportBtn,
      el("span", "ngs-badge", isLive ? "SYNCED FROM CLAUDE" : "READ-ONLY LIVE VIEWER")
    );
    header.append(brand, headerRight);

    // 2. Two-Pane Body
    const body = el("div", "ngs-body");

    // Left Sticky Sidebar (Asset Locker)
    const sidebar = el("aside", "ngs-sidebar");
    const sbHead = el("div", "ngs-sb-sticky-head");
    const sbTitleGrp = el("div");
    sbTitleGrp.append(
      el("h3", "", "ASSET LOCKER"),
      el("span", "ngs-sb-sub", "SPECIFICATION BIBLE")
    );
    sbHead.append(
      sbTitleGrp,
      el("span", "ngs-sse-badge" + (isLive ? " is-live" : ""), isLive ? "LIVE SYNC" : "SAMPLE SSE")
    );
    sidebar.append(sbHead);

    // Active Session Switcher
    const sessBox = el("div", "ngs-sb-block");
    const sessLblRow = el("div", "ngs-lbl-row");
    sessLblRow.append(
      el("span", "ngs-mono-lbl", "ACTIVE SESSION"),
      el("span", "ngs-mono-muted", `${sessions.length} AVAILABLE`)
    );
    const selectWrap = el("div", "ngs-select-wrap");
    const select = document.createElement("select");
    select.className = "ngs-select";
    select.setAttribute("aria-label", "Select Studio Session");
    sessions.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.sessionId;
      opt.textContent = s.isDummy
        ? `${s.sessionId} [Sample]`
        : `${s.sessionId} [Your Claude Cut]`;
      opt.selected = s.sessionId === active.sessionId;
      select.append(opt);
    });
    select.onchange = () => {
      studioState.selectedSessionId = select.value;
      render();
    };
    selectWrap.append(select, el("span", "ngs-select-caret", "v"));

    const sessFooter = el("div", "ngs-sess-footer");
    sessFooter.append(el("span", "", `ID: ${active.sessionId}`));
    const refreshBtn = el("button", "ngs-refresh-btn", "[REFRESH]");
    refreshBtn.type = "button";
    refreshBtn.onclick = () => {
      render();
      showToast(`SESSIONS REFRESHED (${sessions.length} FOUND)`);
    };
    sessFooter.append(refreshBtn);
    sessBox.append(sessLblRow, selectWrap, sessFooter);
    sidebar.append(sessBox);

    // Global Render Medium
    const medBox = el("div", "ngs-sb-block");
    medBox.append(
      el("span", "ngs-mono-lbl", "GLOBAL RENDER MEDIUM"),
      el("span", "ngs-medium-val", active.global_medium || "Live-Action Cinematic"),
      el("p", "ngs-hint", "Prepended dynamically to video prompts upon copy.")
    );
    sidebar.append(medBox);

    // Persistent Cinematic Rules
    if (active.global_director_notes) {
      const notesBox = el("div", "ngs-sb-block");
      notesBox.append(
        el("span", "ngs-mono-lbl", "PERSISTENT CINEMATIC RULES"),
        el("p", "ngs-rules-txt", active.global_director_notes)
      );
      sidebar.append(notesBox);
    }

    // Asset Cards Stack
    const cardsStack = el("div", "ngs-cards-stack");

    // Hero Product Card
    const prodCard = el("div", "ngs-asset-card");
    const prodHdr = el("div", "ngs-lbl-row");
    prodHdr.append(el("span", "ngs-mono-lbl", "HERO PRODUCT"), el("span", "ngs-ref-pill", "@PROD_01"));
    prodCard.append(prodHdr);
    if (assets.product) {
      prodCard.append(el("p", "ngs-asset-body", assets.product));
    } else {
      prodCard.append(el("p", "ngs-empty-italic", "Awaiting asset extraction in Claude chat."));
    }
    cardsStack.append(prodCard);

    // Characters Card
    const charEntries = Object.entries(assets.characters || {});
    const charCard = el("div", "ngs-asset-card");
    const charHdr = el("div", "ngs-lbl-row");
    charHdr.append(
      el("span", "ngs-mono-lbl", "CHARACTERS"),
      el("span", "ngs-mono-muted", `${charEntries.length} TOTAL`)
    );
    charCard.append(charHdr);
    const charList = el("div", "ngs-ref-list");
    if (!charEntries.length) {
      charList.append(el("p", "ngs-empty-italic", "No characters locked yet."));
    } else {
      charEntries.forEach(([id, desc]) => {
        const item = el("div", "ngs-ref-item");
        item.append(el("strong", "", `@${id.replace(/^@/, "")}`), el("p", "", desc));
        charList.append(item);
      });
    }
    charCard.append(charList);
    cardsStack.append(charCard);

    // Environments Card
    const bgEntries = Object.entries(assets.backgrounds || {});
    const bgCard = el("div", "ngs-asset-card");
    const bgHdr = el("div", "ngs-lbl-row");
    bgHdr.append(
      el("span", "ngs-mono-lbl", "ENVIRONMENTS"),
      el("span", "ngs-mono-muted", `${bgEntries.length} TOTAL`)
    );
    bgCard.append(bgHdr);
    const bgList = el("div", "ngs-ref-list");
    if (!bgEntries.length) {
      bgList.append(el("p", "ngs-empty-italic", "No environments locked yet."));
    } else {
      bgEntries.forEach(([id, desc]) => {
        const item = el("div", "ngs-ref-item");
        item.append(el("strong", "", `@${id.replace(/^@/, "")}`), el("p", "", desc));
        bgList.append(item);
      });
    }
    bgCard.append(bgList);
    cardsStack.append(bgCard);

    sidebar.append(cardsStack);

    // Right Main Timeline
    const timeline = el("div", "ngs-timeline");

    // Document Header
    const docHeader = el("div", "ngs-doc-header");
    const docTop = el("div", "ngs-doc-top");
    const docLeft = el("div");
    docLeft.append(
      el("span", "ngs-doc-eyebrow", "THE DIRECTOR'S TREATMENT // READ-ONLY LIVE WORKBENCH"),
      el("h3", "ngs-project-title", active.project_id || "NOGYAAN PRODUCTION")
    );
    const docMetaPills = el("div", "ngs-meta-pills");
    docMetaPills.append(
      el("span", "ngs-badge", active.global_medium || "Live-Action Cinematic"),
      el("span", "ngs-badge", `${scenes.length} SCENES IN SEQUENCE`)
    );
    docTop.append(docLeft, docMetaPills);

    const coreBox = el("div", "ngs-core-box");
    coreBox.append(
      el("span", "ngs-mono-lbl", "CAMPAIGN CORE PREMISE & EMOTIONAL GOAL"),
      el(
        "p",
        "ngs-core-premise",
        active.core_premise || "Select a story direction in Claude chat above to lock your core campaign premise."
      )
    );
    if (active.global_director_notes) {
      const notesWrap = el("div", "ngs-core-notes");
      notesWrap.append(
        el("span", "ngs-mono-lbl", "PERSISTENT CINEMATIC DIRECTIVES:"),
        el("p", "", active.global_director_notes)
      );
      coreBox.append(notesWrap);
    }
    docHeader.append(docTop, coreBox);
    timeline.append(docHeader);

    // Scenes Stack
    if (!scenes.length) {
      const empty = el("div", "ngs-empty-timeline");
      empty.append(
        el("h4", "", "No Scenes Locked Yet"),
        el(
          "p",
          "",
          "Choose a story and scene options in the Claude chat above — each act appears here live."
        )
      );
      timeline.append(empty);
    } else {
      const stack = el("div", "ngs-scenes-stack");
      scenes.forEach((scene, sIdx) => {
        const card = el("section", "ngs-scene-card");

        // Scene Header
        const sHdr = el("div", "ngs-scene-hdr");
        const idRow = el("div", "ngs-scene-id-row");
        idRow.append(
          el("span", "ngs-act-badge", `ACT ${String(sIdx + 1).padStart(2, "0")}`),
          el("h4", "ngs-scene-id", scene.scene_id)
        );
        const lockedScript = scene.locked_script;
        const scriptStyle = lockedScript?.style || "Locked";
        const statusPill = el(
          "span",
          "ngs-status-pill" + (lockedScript ? "" : " is-pending"),
          lockedScript ? `SCRIPT LOCKED (${scriptStyle})` : "PENDING SCRIPT"
        );
        sHdr.append(idRow, statusPill);
        card.append(sHdr);

        // Narrative Visual Intent Block
        if (lockedScript) {
          const narBox = el("div", "ngs-narrative-box");
          const narHead = el("div", "ngs-narrative-head");
          narHead.append(
            el("span", "ngs-mono-lbl", "SCENE NARRATIVE // VISUAL INTENT"),
            el("span", "ngs-mono-muted", lockedScript.id || scene.scene_id)
          );
          narBox.append(
            narHead,
            el("p", "ngs-narrative-quote", `"${lockedScript.txt || ""}"`)
          );

          if (scene.active_refs && scene.active_refs.length) {
            const refRow = el("div", "ngs-scene-meta-row");
            refRow.append(el("span", "ngs-mono-lbl", "ACTIVE REFERENCES:"));
            const group = el("div", "ngs-pill-group");
            scene.active_refs.forEach((r) => group.append(el("span", "ngs-chip", r)));
            refRow.append(group);
            narBox.append(refRow);
          }

          if (scene.spatial_memory && scene.spatial_memory.length) {
            const spCol = el("div", "ngs-scene-meta-col");
            spCol.append(el("span", "ngs-mono-lbl", "ROOM GEOMETRY (SPATIAL MEMORY):"));
            const group = el("div", "ngs-pill-group");
            scene.spatial_memory.forEach((f) => group.append(el("span", "ngs-chip", `[SPATIAL] ${f}`)));
            spCol.append(group);
            narBox.append(spCol);
          }

          if (scene.last_shot_egress) {
            const egCol = el("div", "ngs-scene-meta-col");
            egCol.append(
              el("span", "ngs-mono-lbl", "TEMPORAL HANDSHAKE (LAST SHOT EGRESS):"),
              el("div", "ngs-egress-box", `[EGRESS] ${scene.last_shot_egress}`)
            );
            narBox.append(egCol);
          }

          if (lockedScript.audio_stem) {
            const stems = el("div", "ngs-stems-grid");
            const dBox = el("div", "ngs-stem-box");
            dBox.append(
              el("span", "ngs-mono-lbl", "DIALOGUE (LIP-SYNC STEM)"),
              el(
                "p",
                "ngs-stem-dialogue",
                lockedScript.audio_stem.dialogue
                  ? `"${lockedScript.audio_stem.dialogue}"`
                  : "None (Action only)"
              )
            );
            const sBox = el("div", "ngs-stem-box");
            sBox.append(
              el("span", "ngs-mono-lbl", "SFX & AMBIENCE (FOLEY STEM)"),
              el("p", "ngs-stem-sfx", lockedScript.audio_stem.sfx || "Ambient soundscape")
            );
            stems.append(dBox, sBox);
            narBox.append(stems);
          }

          card.append(narBox);
        }

        // DP Coverage
        const dpWrap = el("div");
        const shotEntries = Object.entries(scene.shots || {});
        const dpHead = el("div", "ngs-dp-head");
        dpHead.append(
          el("h4", "", "DIRECTOR OF PHOTOGRAPHY (DP) COVERAGE"),
          el("span", "ngs-mono-muted", `${shotEntries.length} SHOTS TOTAL`)
        );
        dpWrap.append(dpHead);

        if (!shotEntries.length) {
          dpWrap.append(
            el(
              "p",
              "ngs-mono-muted",
              "No shots compiled yet for this scene. Lock assets and pick shot angles in Claude chat."
            )
          );
        } else {
          const shotsList = el("div", "ngs-shots-list");
          shotEntries.forEach(([shotKey, shotObj]) => {
            const sId = `${scene.scene_id}:${shotKey}`;
            const isCopied = studioState.copiedShotId === sId;
            const isCollapsed = !!studioState.collapsedPayloads[sId];
            const shotStyle = shotObj.style || "Auteur";
            const visualIntent = shotObj.visual_intent || "";
            const payload = shotObj.sota_payload || "";

            const scard = el("div", "ngs-shot-card");
            const shHdr = el("div", "ngs-shot-hdr");
            const tags = el("div", "ngs-shot-tags");
            tags.append(
              el("span", "ngs-shot-key", shotKey),
              el("span", "ngs-shot-persona", shotStyle)
            );

            const copyBtn = el(
              "button",
              "ngs-copy-btn" + (isCopied ? " is-copied" : ""),
              isCopied ? "COPIED" : "COPY AI PAYLOAD"
            );
            copyBtn.type = "button";
            copyBtn.onclick = () => copyPayload(sId, active.global_medium || "Live-Action Cinematic", payload);
            shHdr.append(tags, copyBtn);
            scard.append(shHdr);

            if (visualIntent) {
              const viBox = el("div", "ngs-intent-box");
              viBox.append(
                el("span", "ngs-mono-lbl", "SHOT VISUAL INTENT"),
                el("blockquote", "ngs-intent-quote", `"${visualIntent}"`)
              );
              scard.append(viBox);
            }

            const aiBox = el("div");
            const aiHead = el("div", "ngs-payload-head");
            aiHead.append(el("span", "ngs-mono-lbl", "AI VIDEO DIFFUSION PAYLOAD (SOTA COMPILATION)"));
            const togBtn = el("button", "ngs-toggle-btn", isCollapsed ? "[EXPAND]" : "[COLLAPSE]");
            togBtn.type = "button";
            togBtn.onclick = () => {
              studioState.collapsedPayloads[sId] = !studioState.collapsedPayloads[sId];
              render();
            };
            aiHead.append(togBtn);
            aiBox.append(aiHead);

            if (!isCollapsed) {
              const term = el("div", "ngs-payload-term");
              term.append(
                el("span", "ngs-term-prompt", "$"),
                el("span", "ngs-term-medium", `[${active.global_medium || "Live-Action Cinematic"}] `),
                document.createTextNode(payload)
              );
              aiBox.append(term);
            }

            scard.append(aiBox);
            shotsList.append(scard);
          });
          dpWrap.append(shotsList);
        }

        card.append(dpWrap);
        stack.append(card);
      });
      timeline.append(stack);
    }

    body.append(sidebar, timeline);
    const toast = el("div", "ngs-toast", "PROMPT COPIED TO CLIPBOARD");
    app.append(header, body, toast);
    mount.append(app);
  }

  window.nogyaanStudioBridge = {
    updateLiveSession(sessionSnapshot) {
      if (!sessionSnapshot) {
        const wasOnLive = studioState.liveSession && studioState.selectedSessionId === studioState.liveSession.sessionId;
        studioState.liveSession = null;
        if (wasOnLive) {
          studioState.selectedSessionId = DUMMY_SESSIONS[0].sessionId;
        }
        render();
        return;
      }

      studioState.liveSession = {
        ...sessionSnapshot,
        isDummy: false
      };
      studioState.selectedSessionId = sessionSnapshot.sessionId;
      render();
    }
  };

  if (window.__nogyaanLatestLiveSnapshot) {
    window.nogyaanStudioBridge.updateLiveSession(window.__nogyaanLatestLiveSnapshot);
  } else {
    render();
  }
})();

