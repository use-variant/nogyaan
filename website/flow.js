(() => {
  const desk = document.querySelector("#desk");
  if (!desk) return;

  const STAGES = ["Brief", "Story", "Scenes", "Assets", "Shots", "Studio"];
  const SCENE_NAMES = ["Setup", "Catalyst", "Turn", "Climax"];
  const SHOT_STILLS = [
    [
      "stills/starting-line-lace-up-wide.webp",
      "stills/starting-line-lace-up-closeup.webp",
      "stills/starting-line-starting-blocks-wide.webp",
      "stills/starting-line-starting-blocks-closeup.webp",
      "stills/starting-line-track-bend-wide.webp",
      "stills/starting-line-track-bend-closeup.webp",
      "stills/starting-line-finish-exhale-wide.webp",
      "stills/starting-line-finish-exhale-closeup.webp"
    ],
    [
      "stills/chaiwaale-desk-burnout-wide.webp",
      "stills/chaiwaale-desk-burnout-closeup.webp",
      "stills/chaiwaale-steep-ginger-tea-wide.webp",
      "stills/chaiwaale-steep-ginger-tea-closeup.webp",
      "stills/chaiwaale-pour-kulhad-cups-wide.webp",
      "stills/chaiwaale-pour-kulhad-cups-closeup.webp",
      "stills/chaiwaale-share-tea-window-wide.webp",
      "stills/chaiwaale-share-tea-window-closeup.webp"
    ],
    [
      "stills/pulsecode-slow-build-wait-wide.webp",
      "stills/pulsecode-slow-build-wait-closeup.webp",
      "stills/pulsecode-run-local-ci-wide.webp",
      "stills/pulsecode-run-local-ci-closeup.webp",
      "stills/pulsecode-green-checks-terminal-wide.webp",
      "stills/pulsecode-green-checks-terminal-closeup.webp",
      "stills/pulsecode-ship-release-mug-wide.webp",
      "stills/pulsecode-ship-release-mug-closeup.webp"
    ]
  ];

  const PRESET_META = {
    "starting-line": {
      id: "starting-line",
      slash: "/preset-dev-product-launch",
      label: "Athletic Launch",
      languageNote: "100% English · Sensory minimalism"
    },
    "indian-d2c-story": {
      id: "indian-d2c-story",
      slash: "/preset-indian-d2c-story",
      label: "Indian D2C Story",
      languageNote: "Conversational Hinglish dialogue · English camera"
    },
    "dev-product-launch": {
      id: "dev-product-launch",
      slash: "/preset-dev-product-launch",
      label: "Dev Product Launch",
      languageNote: "100% English · High-tempo engineering cinema"
    },
    "tiktok-ugc-hook": {
      id: "tiktok-ugc-hook",
      slash: "/preset-tiktok-ugc-hook",
      label: "TikTok / Reels Hook",
      languageNote: "100% English · 0–3s scroll-stopper arc"
    }
  };

  const STARTER_BRIEFS = [
    {
      key: "1",
      title: "Starting Line — Carbon Sprint Spikes",
      tag: "Sportswear",
      desc: "Follow one sprinter from the pull of her laces to the quiet exhale past the line.",
      brief: {
        company: "Starting Line",
        product: "Aero Carbon Sprint Spikes",
        goal: "Make runners feel the calm focus before the starting gun",
        presetId: "starting-line"
      }
    },
    {
      key: "2",
      title: "ChaiWaale — Kadak CTC Spiced Tea",
      tag: "Indian D2C",
      desc: "Reconnect late-working teams with warm afternoon chai rituals and Hinglish emotion.",
      brief: {
        company: "ChaiWaale",
        product: "Kadak CTC Spiced Tea",
        goal: "Turn 5 PM office burnout into a shared family tea ritual",
        presetId: "indian-d2c-story"
      }
    },
    {
      key: "3",
      title: "PulseCode — Zero-Config Local CI",
      tag: "Dev Launch",
      desc: "Turn 40-minute deploy queues into instant 10-second builds that ship before coffee cools.",
      brief: {
        company: "PulseCode",
        product: "Zero-Config Local CI Runner",
        goal: "Show developers escaping brittle CI wait screens",
        presetId: "dev-product-launch"
      }
    }
  ];

  const CAMERA_STYLES = [
    [
      {
        title: "Intimate",
        tag: "Auteur · 85mm",
        lens: "85mm f/1.8 portrait lens",
        move: "locked static eye-level hold",
        light: "warm directional side key",
        intent: "Stay close on micro-expression, breath, and tactile finger tension."
      },
      {
        title: "Kinetic",
        tag: "Kinetic · 35mm",
        lens: "35mm anamorphic f/2.0",
        move: "low tracking dolly glide",
        light: "low raking golden-hour rim light",
        intent: "Carry forward physical momentum tightly alongside the subject."
      },
      {
        title: "Graphic",
        tag: "Theatrical · 24mm",
        lens: "24mm wide architectural lens",
        move: "symmetrical locked wide frame",
        light: "crisp overhead contrast pool",
        intent: "Isolate geometry and posture against bold negative space."
      }
    ],
    [
      {
        title: "Observational",
        tag: "Auteur · 50mm",
        lens: "50mm f/1.4 prime",
        move: "gentle lateral pan following eyeline",
        light: "soft natural window bounce",
        intent: "Unobtrusive documentary presence that honors real human pacing."
      },
      {
        title: "Textural",
        tag: "Macro · 100mm",
        lens: "100mm macro f/2.8",
        move: "slow creeping push-in",
        light: "narrow edge highlight on surface grain",
        intent: "Reveal craft, material detail, and physical contact up close."
      },
      {
        title: "Spatial",
        tag: "Reveal · 28mm",
        lens: "28mm wide prime",
        move: "smooth backward pull-back reveal",
        light: "atmospheric backlight haze",
        intent: "Open outward from intimate detail to reveal the full setting."
      }
    ]
  ];

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const state = createFreshState();
  let msgCounter = 0;

  function createFreshState() {
    return {
      stage: 0,
      turnToken: 0,
      busy: false,
      prunedCount: 0,
      showArtifact: true,
      mobileView: "chat",
      brief: null,
      draftBrief: {
        company: "Starting Line",
        product: "Aero Carbon Sprint Spikes",
        goal: "Make runners feel the calm focus before the starting gun",
        presetId: "starting-line"
      },
      story: null,
      storyBatch: 0,
      scenes: [],
      sceneIndex: 0,
      sceneBatch: 0,
      assets: null,
      assetsVariant: 0,
      shots: [],
      shotIndex: 0,
      shotBatch: 0,
      directorNote: "",
      reviseShotIdx: null,
      customizerOpen: false,
      messages: []
    };
  }

  function nextId(prefix = "m") {
    msgCounter += 1;
    return `${prefix}-${msgCounter}`;
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function createClaudeIcon(size = 15) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("fill", "none");
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
      "d",
      "M12 2.5v4.3M12 17.2v4.3M4.8 6.2l3.4 2.5M15.8 15.3l3.4 2.5M2.8 13.6l4.1-1.2M17.1 11.6l4.1-1.2M6.1 19.3l2.6-3.4M15.3 8.1l2.6-3.4"
    );
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "2.15");
    path.setAttribute("stroke-linecap", "round");
    svg.append(path);
    return svg;
  }

  function getStoryOptions(brief, batch) {
    const { company, product, goal, presetId } = brief;
    const isStartingLine = company.toLowerCase().includes("starting line");
    const isChai = presetId === "indian-d2c-story" || company.toLowerCase().includes("chai");
    const isDev = presetId === "dev-product-launch" && !isStartingLine;
    const isUgc = presetId === "tiktok-ugc-hook";

    if (isStartingLine) {
      const batches = [
        [
          {
            tone: "Emotional",
            title: "One more lap",
            premise: `A runner returns to the track after a setback, letting ${product} anchor her rhythm before the gun.`
          },
          {
            tone: "Comedy",
            title: "False alarm",
            premise: `Every everyday click around the stadium sounds like the starting gun—until ${product} grip the track.`
          },
          {
            tone: "Experimental",
            title: "A race in reverse",
            premise: `Open on the quiet exhale after the finish line and trace the sprint backward to one steady breath.`
          }
        ],
        [
          {
            tone: "Emotional",
            title: "Empty stands",
            premise: `Dawn breaks over an empty stadium where ${company} honors the lonely training miles nobody claps for.`
          },
          {
            tone: "Kinetic",
            title: "Heartbeat cadence",
            premise: `Cut purely to breath, lace pull, and spike bite against indigo rubber as speed builds silently.`
          },
          {
            tone: "Experimental",
            title: "Follow the shadow",
            premise: `Tell the entire sprint through long morning shadows across the lanes before revealing ${product}.`
          }
        ]
      ];
      return batches[batch % 2];
    }

    if (isChai) {
      const batches = [
        [
          {
            tone: "Emotional · Hinglish",
            title: "Shaam ke paanch baje",
            premise: `A quiet father-daughter call bridges two cities when ${product} turns a chaotic desk into ghar jaisa sukoon.`
          },
          {
            tone: "Warm Comedy",
            title: "Meeting cancelled",
            premise: `An endless video call freezes right as the kettle whistles—giving the team an excuse to actually share ${product}.`
          },
          {
            tone: "Poetic",
            title: "Chai pe ruko",
            premise: `Follow one steaming kulhad passed hand-to-hand through monsoon rush to deliver ${goal}.`
          }
        ],
        [
          {
            tone: "Nostalgic",
            title: "Maa ki recipe",
            premise: `One sip of ${company} triggers sensory memories of rain on a verandah and unhurried conversation.`
          },
          {
            tone: "Everyday Chaos",
            title: "Slack vs Kettle",
            premise: `Ping notifications battle the rhythmic boil of ${product} until human warmth wins the room.`
          },
          {
            tone: "Quiet Underdog",
            title: "Last train pause",
            premise: `A tired commuter finds stillness on a crowded platform over a single cup of ${company}.`
          }
        ]
      ];
      return batches[batch % 2];
    }

    if (isDev) {
      const batches = [
        [
          {
            tone: "Incident Drama",
            title: "The 2 AM hotfix",
            premise: `Production stalls behind a 40-minute pipeline until ${product} ships the fix before the coffee cools.`
          },
          {
            tone: "Deadpan Satire",
            title: "Spinning wheel museum",
            premise: `An engineer ages gracefully watching YAML logs scroll—then switches to ${company} and finishes in ten seconds.`
          },
          {
            tone: "Kinetic Speedrun",
            title: "Three keystrokes",
            premise: `High-tempo rhythm synced to mechanical switches showcasing ${product} solving ${goal}.`
          }
        ],
        [
          {
            tone: "Builder Craft",
            title: "Zero config calm",
            premise: `Strip away enterprise clutter so a solo founder ships ${company} right from a sunlit desk.`
          },
          {
            tone: "Visual Contrast",
            title: "Before & after coffee",
            premise: `Split-time contrast between watching a progress bar crawl and deploying smoothly with ${product}.`
          },
          {
            tone: "Suspense",
            title: "Demo day countdown",
            premise: `Two minutes before going live on stage, ${product} catches and heals a broken commit instantly.`
          }
        ]
      ];
      return batches[batch % 2];
    }

    if (isUgc) {
      const batches = [
        [
          {
            tone: "0–3s Hook",
            title: "Stop scrolling for this",
            premise: `Open mid-mistake with ${product} rescuing the exact frustration behind ${goal}.`
          },
          {
            tone: "POV Contrast",
            title: "Expectation vs Reality",
            premise: `Fast handheld POV flipping from clumsy old habits to ${company} working in one beat.`
          },
          {
            tone: "Reaction Arc",
            title: "Wait—did that just work?",
            premise: `Unscripted eyebrow-raise reaction proving ${product} delivers ${goal} on camera.`
          }
        ],
        [
          {
            tone: "3-Second Proof",
            title: "No cut, one take",
            premise: `Real-time continuous demo putting ${product} straight to the test in under 15 seconds.`
          },
          {
            tone: "Myth Buster",
            title: "Stop overcomplicating it",
            premise: `Ditch three bulky steps for one clean motion with ${company}.`
          },
          {
            tone: "Storytime",
            title: "I almost skipped this",
            premise: `Personal confession turned instant conversion around ${product}.`
          }
        ]
      ];
      return batches[batch % 2];
    }

    const batches = [
      [
        {
          tone: "Emotional Truth",
          title: "The quiet shift",
          premise: `Anchor ${company} in one relatable human pause where ${product} quietly fulfills ${goal}.`
        },
        {
          tone: "Sharp Contrast",
          title: "Friction vs Flow",
          premise: `Playfully contrast everyday clutter with the effortless ease of ${product}.`
        },
        {
          tone: "Visual Poetry",
          title: "One unbroken gesture",
          premise: `Let tactile light, sound, and motion tell the story of ${company} without narrator hype.`
        }
      ],
      [
        {
          tone: "Underdog",
          title: "Before anyone sees",
          premise: `Capture the private moment of preparation powered by ${product}.`
        },
        {
          tone: "Wit",
          title: "Overthinking it",
          premise: `Poke gentle fun at complicated workarounds until ${company} solves it cleanly.`
        },
        {
          tone: "Reverse Reveal",
          title: "Start at the payoff",
          premise: `Open on the satisfied result of ${goal} and trace back to ${product}.`
        }
      ]
    ];
    return batches[batch % 2];
  }

  function getSceneOptions(brief, story, sceneIdx, batch, prevAnchor) {
    const isStartingLine = brief.company.toLowerCase().includes("starting line");
    const isChai = brief.presetId === "indian-d2c-story" || brief.company.toLowerCase().includes("chai");

    if (isStartingLine) {
      const table = [
        [
          [
            { title: "Pull tight on the laces", tag: "Detail", desc: "Hands cinch orange laces over the carbon spikes as stadium stillness settles in.", anchor: "knotted orange laces pressed into indigo rubber" },
            { title: "Walk the empty lane", tag: "Atmospheric", desc: "Slow stride down lane four; distant bleachers blur in cool dawn air.", anchor: "heel stopping behind the chalk start line" },
            { title: "Close on the spike plate", tag: "Graphic", desc: "Low angle on steel pins meeting textured blue track before any movement.", anchor: "toes angled into the starting blocks" }
          ],
          [
            { title: "Listen to the breath", tag: "Sensory", desc: "Begin on shallow morning breath visible in cool air before showing the track.", anchor: "shoulders dropping into calm alignment" },
            { title: "Shadow across the chalk", tag: "Visual", desc: "Long dawn shadow stretches across lane lines as she kneels.", anchor: "shadow framing her crouched silhouette" },
            { title: "Trackside rail reflection", tag: "Observational", desc: "Catch her profile subtly in polished metal rail before cutting to the blocks.", anchor: "eyes locking onto the distant finish tape" }
          ]
        ],
        [
          [
            { title: "Fingertips on the blocks", tag: "Tension", desc: "Fingertips press chalk at the line; calf muscles coil tightly over the spikes.", anchor: "crouched stillness coiled for launch" },
            { title: "False-twitch silence", tag: "Suspense", desc: "A distant stadium gate clanks; she holds poise without flinching.", anchor: "weight shifting forward onto fingertips" },
            { title: "Eye-line down the straight", tag: "Focus", desc: "Rack focus from beaded sweat on brow to empty lane lines ahead.", anchor: "chin tucked, gaze fixed down lane four" }
          ],
          [
            { title: "Coach stopwatch click", tag: "Rhythm", desc: "Quiet metal click from the rail triggers her slow rise into set position.", anchor: "hips lifted smoothly into set posture" },
            { title: "Wind over fabric", tag: "Tactile", desc: "Orange jersey ripples softly in breeze while legs remain rock-steady.", anchor: "spikes locked flush against block pedals" },
            { title: "Overhead symmetry", tag: "Graphic", desc: "Clean top-down geometry of runner poised between white lane stripes.", anchor: "body centered straight inside the lane" }
          ]
        ],
        [
          [
            { title: "Lean into the curve", tag: "Momentum", desc: "Full stride carving smoothly around the bend, orange spikes flashing cleanly.", anchor: "mid-curve lean gripping the inside line" },
            { title: "Track alongside her stride", tag: "Kinetic", desc: "Lateral glide matches her arm drive as track lines blur beneath.", anchor: "rhythmic arm swing driving toward the home straight" },
            { title: "Overhead bend sweep", tag: "Scale", desc: "High angle sweeps over the curve, contrasting orange kit against deep indigo.", anchor: "bursting out of the apex into clear straight" }
          ],
          [
            { title: "Footstrike close cadence", tag: "Speed", desc: "Low skim over the track showing clean traction off every push.", anchor: "explosive forefoot drive off blue rubber" },
            { title: "Railside blur", tag: "Observational", desc: "Watched from behind white stadium rails as she flashes past.", anchor: "lean straightening into final 30 meters" },
            { title: "Shadow overtaking light", tag: "Poetic", desc: "Her shadow races ahead across golden lane paint toward the finish.", anchor: "chest surging forward toward the finish line" }
          ]
        ],
        [
          [
            { title: "Hold for the exhale", tag: "Payoff", desc: "Past the line she slows, tips her face into warm sun, and exhales a small smile.", anchor: "calm smile lit by warm golden side light" },
            { title: "Unlace in stillness", tag: "Product Beat", desc: "Seated on the track edge, fingers rest gently over the scuffed spikes.", anchor: "hands resting on spikes in warm dusk" },
            { title: "Look back down the lane", tag: "Resolution", desc: "Breath steadies as she glances back toward the starting blocks she conquered.", anchor: "poised silhouette framed by empty stadium" }
          ],
          [
            { title: "Warm rim-light portrait", tag: "Intimate", desc: "Tight hold on glistening forehead and steady eyes catching the horizon glow.", anchor: "quiet victory in warm amber glow" },
            { title: "Wide lane solitude", tag: "Scale", desc: "Pull back softly showing one athlete standing tall across the blue oval.", anchor: "calm stance at center lane" },
            { title: "Final beat on the crest", tag: "Brand Stamp", desc: "Her breath slows as the frame settles cleanly over orange kit and track.", anchor: "clean resting frame ready for brand mark" }
          ]
        ]
      ];
      return table[sceneIdx][batch % 2];
    }

    if (isChai) {
      const table = [
        [
          [
            { title: "Evening desk fatigue", tag: "Setup", desc: `5:15 PM glare on laptop screens; ${brief.product} tin sits untouched beside cold coffee.`, anchor: "tired eyes glancing away from glowing monitor" },
            { title: "Kitchen kettle hum", tag: "Sensory", desc: `Rain taps glass while crushed ginger and ${brief.product} hit warm simmering milk.`, anchor: "steam curling upward into warm tungsten light" },
            { title: "Two rooms, one clock", tag: "Contrast", desc: `Split mood between muted office chatter and calm warmth waiting at the kettle.`, anchor: "hand reaching slowly for the steel saucepan" }
          ],
          [
            { title: "Monsoon window pane", tag: "Atmospheric", desc: `Evening traffic blurs through rain streaks as an empty cup sits on the sill.`, anchor: "fingers tapping ceramic rim" },
            { title: "Whispered phone ring", tag: "Human", desc: `Phone buzzes with 'Chai pee kya?' right as deadlines pile up.`, anchor: "thumb hovering over the unanswered call" },
            { title: "Spice tin opening", tag: "Tactile", desc: `Brass spoon scoops fragrant ${brief.product} leaves into boiling water.`, anchor: "rich amber swirl rising in the pan" }
          ]
        ],
        [
          [
            { title: "First pour into kulhad", tag: "Catalyst", desc: `Strainer catches dark spiced leaves as thick golden chai streams into clay cups.`, anchor: "warm kulhad cupped between both palms" },
            { title: "Laptop lid closes halfway", tag: "Turn", desc: `A colleague drops two steaming cups on the desk: 'Five minutes, bas.'`, anchor: "hand lifting cup away from keyboard" },
            { title: "The unmistakable aroma", tag: "Sensory", desc: `Cardamom and ginger steam curls past weary eyes, breaking the afternoon hush.`, anchor: "shoulders visibly softening on first inhale" }
          ],
          [
            { title: "Shared kitchen counter", tag: "Hinglish", desc: `Laughter sparks over spilled sugar and a quiet 'thoda aur kadak'.`, anchor: "two glasses clinking softly beside the stove" },
            { title: "Balcony breeze break", tag: "Relief", desc: `Stepping out from blue screen light into cool evening air holding hot chai.`, anchor: "steam drifting across twilight rail" },
            { title: "Passing the tray", tag: "Ritual", desc: `One tray moves down the table, turning silent coworkers back into friends.`, anchor: "everyone reaching for a warm cup together" }
          ]
        ],
        [
          [
            { title: "First real sip", tag: "Connection", desc: `Eyes close for half a beat as rich warmth lands—'haan, ab baat bani.'`, anchor: "relaxed smile catching amber cup glow" },
            { title: "Unspoken gesture", tag: "Human Truth", desc: `Father slides the warmer cup toward his son without a single word.`, anchor: "two hands touching briefly across the table" },
            { title: "Phones face-down", tag: "Shift", desc: `Notifications keep blinking, ignored, while real conversation picks up.`, anchor: "screens turned down beside empty biscuit plate" }
          ],
          [
            { title: "Quiet nod across rain", tag: "Poetic", desc: `Two generations share silence comfortably as rain cools the street below.`, anchor: "shared glance framed by warm doorway" },
            { title: "Laughter returns", tag: "Warmth", desc: `A small joke breaks tension across the room over the second pour.`, anchor: "head tilting back in easy laugh" },
            { title: "Pack on the counter", tag: "Hero Beat", desc: `Warm afternoon sun catches ${brief.company} beside clean porcelain cups.`, anchor: "steady pack placement beside steaming cup" }
          ]
        ],
        [
          [
            { title: "Ghar jaisa sukoon", tag: "Payoff", desc: `Warm close-up on satisfied breath and steady eyes—ready for the rest of the day.`, anchor: "calm smile bathed in golden hour glow" },
            { title: "Last warm sip together", tag: "Resolution", desc: `Wide cozy frame of everyone lingering around the table while rain clears.`, anchor: "warm glowing kitchen table silhouette" },
            { title: "Cup beside the pack", tag: "Brand Stamp", desc: `Crisp final rest on steaming chai and ${brief.product} packaging.`, anchor: "clean centered pack & cup lockup" }
          ],
          [
            { title: "Callback to the window", tag: "Full Circle", desc: `Back at the window, shoulders light, steam rising softly against dusk.`, anchor: "serene window silhouette holding warm cup" },
            { title: "Text sent back home", tag: "Heart", desc: `Short thumb tap: 'Pee li maa.' followed by a gentle smile.`, anchor: "soft glow on smiling face" },
            { title: "Clean table stillness", tag: "Minimal", desc: `Two empty cups, one hero ${brief.company} pack resting in quiet gold light.`, anchor: "warm minimal pack hero frame" }
          ]
        ]
      ];
      return table[sceneIdx][batch % 2];
    }

    const p = brief.product;
    const c = brief.company;
    const generic = [
      [
        [
          { title: "Open in the friction", tag: "Setup", desc: `Introduce real-world tension before ${p} enters—grounded posture, clear stakes.`, anchor: "subject pausing mid-frustration in natural light" },
          { title: "Close on tactile ritual", tag: "Sensory", desc: `Begin tightly on hands and texture before widening into ${c}'s world.`, anchor: "hands resting near edge of frame" },
          { title: "Atmospheric wide beat", tag: "Scale", desc: `Establish location mood first so the arrival of ${p} feels earned.`, anchor: "centered figure framed cleanly in environment" }
        ],
        [
          { title: "Sound-led opening", tag: "Rhythm", desc: `Start on an everyday sound cue that pulls attention straight to the subject.`, anchor: "head turning crisply toward source" },
          { title: "Quiet morning stillness", tag: "Intimate", desc: `Gentle natural light catches the subject right before the day accelerates.`, anchor: "steady gaze meeting morning glow" },
          { title: "Fast kinetic tease", tag: "Hook", desc: `Immediate physical motion in frame one that stops scrolling cleanly.`, anchor: "hand entering frame decisively" }
        ]
      ],
      [
        [
          { title: `Enter ${p}`, tag: "Catalyst", desc: `Seamlessly continue from ${prevAnchor || "opening posture"} as ${p} appears naturally in hand.`, anchor: `${p} held cleanly in crisp key light` },
          { title: "Notice the difference", tag: "Contrast", desc: `Show immediate physical ease the moment ${p} replaces the clumsy workaround.`, anchor: "tension releasing across shoulders and hands" },
          { title: "Focused interaction", tag: "Product Beat", desc: `Single clean gesture demonstrating what makes ${c} unmistakable.`, anchor: "fingers completing one smooth action" }
        ],
        [
          { title: "Eyeline shift", tag: "Reaction", desc: `Subject spots ${p} and breaks routine with quiet curiosity.`, anchor: "posture leaning forward toward product" },
          { title: "Rhythmic workflow", tag: "Flow", desc: `Everything locks into cadence the instant ${p} takes center stage.`, anchor: "clean aligned motion across mid-frame" },
          { title: "Quiet proof", tag: "Authentic", desc: `Zero hype—just show ${p} performing cleanly in real environment.`, anchor: "steady hero silhouette in action" }
        ]
      ],
      [
        [
          { title: "Momentum builds", tag: "Turn", desc: `The environment responds as ${brief.goal.toLowerCase()} unfolds visually.`, anchor: "confident stride or clean motion toward payoff" },
          { title: "Human connection", tag: "Heart", desc: `Share the moment with a subtle nod or reaction that anchors ${story.title}.`, anchor: "warm eye contact holding center frame" },
          { title: "Tactile climax beat", tag: "Detail", desc: `Isolate the defining physical instant where ${p} proves its craft.`, anchor: "hero detail catching crisp rim highlight" }
        ],
        [
          { title: "Unexpected delight", tag: "Charm", desc: `A quick knowing smile confirms ${c} delivered faster than expected.`, anchor: "subtle grin as tension clears" },
          { title: "Sweep around subject", tag: "Kinetic", desc: `Energy peaks smoothly without losing clarity on ${p}.`, anchor: "subject emerging cleanly into open space" },
          { title: "Quiet mastery", tag: "Auteur", desc: `Hold steady while everything around the frame settles into calm order.`, anchor: "composed stance in soft side light" }
        ]
      ],
      [
        [
          { title: "Hold on the payoff", tag: "Resolution", desc: `Linger on genuine relief and confidence as ${brief.goal.toLowerCase()} lands cleanly.`, anchor: "calm proud expression in warm finish light" },
          { title: `Hero rest on ${p}`, tag: "Brand Stamp", desc: `Settle onto ${p} resting naturally in scene—ready for final ${c} mark.`, anchor: `${p} centered cleanly in soft ambient glow` },
          { title: "Full-circle exhale", tag: "Poetic", desc: `Mirror the opening motif transformed by quiet triumph.`, anchor: "still resting frame holding warm breath" }
        ],
        [
          { title: "Wide breathing room", tag: "Scale", desc: `Pull gently back to let the setting breathe around the finished moment.`, anchor: "balanced wide frame ready for title card" },
          { title: "Final human glance", tag: "Intimate", desc: `One unhurried look forward that leaves warmth after cut to black.`, anchor: "eyes holding soft directional catchlight" },
          { title: "Clean lockup beat", tag: "Precision", desc: `Subject steps aside cleanly, leaving ${p} crisp and unmistakable.`, anchor: "balanced hero lockup in natural shade" }
        ]
      ]
    ];
    return generic[sceneIdx][batch % 2];
  }

  function suggestAssets(brief, variant) {
    const isStartingLine = brief.company.toLowerCase().includes("starting line");
    const isChai = brief.presetId === "indian-d2c-story" || brief.company.toLowerCase().includes("chai");
    const isDev = brief.presetId === "dev-product-launch" && !isStartingLine;

    if (isStartingLine) {
      return variant % 2 === 0
        ? {
            char: "24yo Black female track sprinter, high ponytail, burnt-orange race singlet & shorts",
            prod: `${brief.product} in signal orange with brushed steel pins and crisp white laces`,
            bg: "Indigo polyurethane 400m track, white chalk lane lines, empty dawn stadium"
          }
        : {
            char: "22yo track athlete, braided hair, weathered wrist stopwatch, burnt-orange warm-up kit",
            prod: `${brief.product} paired with brushed aluminum starting blocks`,
            bg: "Blue lane oval wet with morning dew, warm low horizon sun behind stadium rails"
          };
    }

    if (isChai) {
      return variant % 2 === 0
        ? {
            char: "Late-20s Indian product designer in soft olive cotton kurta shirt, tired warm eyes",
            prod: `${brief.product} kraft tin, brass spoon, and steaming earthen kulhad cup`,
            bg: "Warm Bengaluru apartment kitchen & rainy balcony rail glowing with tungsten light"
          }
        : {
            char: "Early-30s founder & younger teammate sharing a sunlit agency table",
            prod: `${brief.product} matte spice pouch beside glass cutting chai tumblers`,
            bg: "Monsoon evening window overlooking wet street lights and potted ferns"
          };
    }

    if (isDev) {
      return variant % 2 === 0
        ? {
            char: "27yo software engineer in charcoal crewneck, subtle tired grin, rim-lit by monitor",
            prod: `${brief.product} crisp dark terminal UI with glowing emerald deploy checkmarks`,
            bg: "Minimalist midnight desk, tactile mechanical keyboard, warm practical desk lamp"
          }
        : {
            char: "29yo founder in rolled-sleeve oxford shirt standing at clean oak standing desk",
            prod: `${brief.product} split-second build bar completing cleanly on ultrawide display`,
            bg: "Quiet glass-walled studio at blue hour with soft cyan and amber spill"
          };
    }

    return variant % 2 === 0
      ? {
          char: `Relatable protagonist in natural wardrobe tailored to ${brief.company}`,
          prod: `${brief.product} with clean hero label and natural tactile finish`,
          bg: `Authentic lived-in environment reflecting ${brief.goal}`
        }
      : {
          char: `Expressive lead performer framed naturally in warm directional light`,
          prod: `${brief.product} featured clearly in active hands-on use`,
          bg: `Clean architectural backdrop with uncluttered background separation`
        };
  }

  function compileShot(shotIdx, styleObj) {
    const sceneIdx = Math.floor(shotIdx / 2);
    const isSecond = shotIdx % 2 === 1;
    const shotLetter = isSecond ? "B" : "A";
    const scene = state.scenes[sceneIdx];
    const prevShot = shotIdx > 0 ? state.shots[shotIdx - 1] : null;
    const ingress = prevShot
      ? prevShot.egress
      : `Begins cleanly on ${scene.anchor}`;
    const egress = isSecond
      ? `Settles steadily on ${scene.anchor}; 1s breathing hold for match-cut into Scene ${Math.min(sceneIdx + 2, 4)}.`
      : `Hands off mid-beat toward ${scene.title.toLowerCase()} detail while preserving posture and key-light direction.`;

    const mediumPrefix =
      state.brief.presetId === "indian-d2c-story"
        ? "Warm Film Grain 35mm Live-Action"
        : state.brief.presetId === "tiktok-ugc-hook"
        ? "9:16 Handheld Naturalist Live-Action"
        : "Live-Action Anamorphic Cinema";

    const voRule =
      state.brief.presetId === "indian-d2c-story"
        ? "On-Camera Lip-Sync: NONE | Post-Prod VO (Hinglish optional)"
        : "On-Camera Lip-Sync: NONE | Clean ambient foley + Post-Prod VO";

    const refs = "@CHAR_01, @PROD_01, @BG_01";
    const focusLine = isSecond
      ? `Detail / reaction beat inside ${scene.title.toLowerCase()}`
      : `Establishing action — ${scene.beat}`;

    const visualIntent = isSecond
      ? `${styleObj.intent} Hold on ${scene.title.toLowerCase()} inside ${state.assets.bg}.`
      : `${styleObj.intent} ${scene.beat}`;

    const sotaPayload = [
      `[Refs: ${refs}] ${styleObj.lens}, ${styleObj.move}, ${styleObj.light}.`,
      `INGRESS: ${ingress}.`,
      `ACTION: ${focusLine}. ${state.assets.char} interacts cleanly with ${state.assets.prod} inside ${state.assets.bg}. Zero internal cuts.`,
      `EGRESS: ${egress}`,
      `${voRule} | Continuity: Scene ${sceneIdx + 1} Shot ${shotLetter}`
    ].join("\n");

    const fullBody = `[${mediumPrefix}] ${sotaPayload}`;

    return {
      index: shotIdx,
      sceneIdx,
      shotLetter,
      label: `Scene ${sceneIdx + 1} · Shot ${shotLetter}`,
      roleLabel: isSecond ? "Detail / Reaction" : "Establishing",
      styleName: styleObj.title,
      lens: styleObj.lens,
      ingress,
      egress,
      refs,
      visualIntent,
      sotaPayload,
      meta: `${voRule} · Single-take locked`,
      prompt: fullBody
    };
  }

  function buildStudioSnapshot() {
    if (!state.brief) return null;

    const slug =
      state.brief.company
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "custom-campaign";

    const medium =
      state.brief.presetId === "indian-d2c-story"
        ? "Warm Film Grain 35mm Live-Action"
        : state.brief.presetId === "tiktok-ugc-hook"
        ? "9:16 Handheld Naturalist Live-Action"
        : "Live-Action Cinematic";

    const presetInfo = PRESET_META[state.brief.presetId];
    const notes = [
      presetInfo ? presetInfo.languageNote : "100% English direction",
      "Zero on-camera lip-sync; match-cut every exit frame into next ingress."
    ].join(" · ");

    const scenes = state.scenes.map((sc, sIdx) => {
      const sceneShots = {};
      let latestEgress = sc.anchor;
      state.shots
        .filter((sh) => sh.sceneIdx === sIdx)
        .forEach((sh) => {
          const key = `SHOT_${sIdx + 1}${sh.shotLetter}`;
          sceneShots[key] = {
            id: key,
            style: sh.styleName,
            visual_intent: sh.visualIntent,
            sota_payload: sh.sotaPayload
          };
          latestEgress = sh.egress;
        });

      const isIndian = state.brief.presetId === "indian-d2c-story";
      let dialogue = null;
      if (isIndian && sIdx === 1) dialogue = "Paanch minute, bas.";
      else if (isIndian && sIdx === 2) dialogue = "Haan, ab baat bani.";

      return {
        scene_id: `SCENE_0${sIdx + 1}_${SCENE_NAMES[sIdx].toUpperCase()}`,
        locked_script: {
          id: `SCR_0${sIdx + 1}`,
          style: state.story ? state.story.tone : "Locked",
          txt: `${sc.title} — ${sc.beat}`,
          audio_stem: {
            dialogue,
            sfx: `Natural foley anchored to ${sc.title.toLowerCase()}`
          }
        },
        active_refs: state.assets ? ["@CHAR_01", "@PROD_01", "@BG_01"] : [],
        spatial_memory: [
          sc.anchor,
          state.assets ? `Set: ${state.assets.bg}` : "Subject anchored in directional key light"
        ],
        last_shot_egress: latestEgress,
        shots: sceneShots
      };
    });

    return {
      sessionId: `${slug}-claude`,
      project_id: `${state.brief.company.toUpperCase()} // ${state.brief.product.toUpperCase()}`,
      global_medium: medium,
      core_premise: state.story
        ? `${state.story.title} — ${state.story.premise}`
        : `Campaign Goal: ${state.brief.goal} (Selecting story direction in Claude chat...)`,
      global_director_notes: notes,
      assets: {
        product: state.assets ? state.assets.prod : "",
        characters: state.assets ? { CHAR_01: state.assets.char } : {},
        backgrounds: state.assets ? { BG_01: state.assets.bg } : {}
      },
      scenes
    };
  }

  const resultSamples = [
    ["Lace up","Into the blocks","Round the bend","Cross the line"],
    ["At the desk","Steep the tea","Pour for two","Share a cup"],
    ["Wait for the build","Run the command","Watch the checks","Ship the release"]
  ];
  const sampleBeats = [
    ["Pull the laces tight on the spike","Lower into the starting blocks","Accelerate around the curve","Exhale after crossing the line"],
    ["Look up from the laptop beside cold coffee","Crush ginger into simmering milk","Fill two clay cups and close the laptop","Share a quiet cup by the rainy window"],
    ["Wait beside a slow build and a cold coffee","Press Enter on the local CI command","Watch green checks appear in the terminal","Lean back and lift the steaming mug"]
  ];
  function renderResults(){
    const grid = document.getElementById("results-grid");
    const note = document.getElementById("results-note");
    grid.replaceChildren();
    note.textContent = state.shots.length
      ? state.brief.company+" · "+state.shots.length+" approved shots. Sample artwork previews the framing; each caption follows your selected direction."
      : "Approved shots appear here as you direct. Load a completed session in chat to explore all eight now.";
    const campaign = STARTER_BRIEFS.findIndex(s=>s.brief.presetId===state.brief?.presetId);
    state.shots.forEach((shot,i)=>{
      const card=el("article","result-card");
      const style=CAMERA_STYLES.flat().findIndex(s=>s.title===shot.styleName);
      const close=[0,4].includes(style);
      const index=shot.sceneIdx*2+(close?1:0);
      if(campaign>=0){
        const frame=el("div","result-frame");
        const img=el("img");
        img.loading="lazy";
        img.decoding="async";
        img.width=420;
        img.height=420;
        img.alt=state.brief.company+" "+state.scenes[shot.sceneIdx].title+" storyboard frame ("+shot.styleName+", "+shot.lens+")";
        img.src=(SHOT_STILLS[campaign] && SHOT_STILLS[campaign][index]) || "stills/starting-line-lace-up-wide.webp";
        img.style.transform="scale("+([1.08,1.14,1,1.04,1.32,1.01][style]||1)+")";
        frame.append(img);card.append(frame);
      }
      card.append(el("small","",shot.label),el("h4","",state.scenes[shot.sceneIdx].title),el("p","",shot.styleName+" · "+shot.lens));
      const edit=el("button","","Re-roll "+(shot.sceneIdx+1)+shot.shotLetter);
      edit.type="button";edit.disabled=state.busy;
      edit.onclick=()=>{const panel=document.getElementById("direct-study");panel.open=true;state.mobileView="chat";triggerRerollInChat(i);panel.scrollIntoView({block:"start"});composerInput.focus({preventScroll:true});};
      // A revision returns to Studio after selection, so offer it on complete boards.
      if(state.shots.length===8)card.append(edit);
      grid.append(card);
    });
  }
  document.getElementById("load-sample").onclick=()=>{
    const idx=document.getElementById("session-sample").selectedIndex;
    initConversation();
    state.messages=[];
    state.brief={...STARTER_BRIEFS[idx].brief};
    state.story={tone:"Campaign treatment",title:STARTER_BRIEFS[idx].brief.company,premise:STARTER_BRIEFS[idx].desc};
    state.scenes=resultSamples[idx].map((title,i)=>({number:i+1,title,beat:sampleBeats[idx][i],anchor:sampleBeats[idx][i]}));
    state.assets=suggestAssets(state.brief,0);
    for(let i=0;i<8;i++)state.shots.push(compileShot(i,CAMERA_STYLES[0][i%2===0?2:0]));
    state.stage=5;state.sceneIndex=3;state.shotIndex=7;
    pushStudioComplete("load_sample",{campaign:state.brief.company},null,"Completed sample loaded. Explore the eight shots below or type 1 to revise a shot.");
    renderThread();renderArtifact();syncLayoutChrome();
    document.getElementById("results-title").scrollIntoView({block:"start",behavior:reducedMotion.matches?"auto":"smooth"});
  };
  function syncToStandaloneStudio() {
    renderResults();
    const snap = buildStudioSnapshot();
    window.__nogyaanLatestLiveSnapshot = snap;
    if (window.nogyaanStudioBridge && typeof window.nogyaanStudioBridge.updateLiveSession === "function") {
      window.nogyaanStudioBridge.updateLiveSession(snap);
    }
  }

  // Build persistent shell once so composer input never loses focus
  desk.replaceChildren();
  const shell = el("div", "claude-shell");
  desk.append(shell);

  // Top Bar
  const topbar = el("div", "claude-topbar");
  const brandGroup = el("div", "claude-brand-group");
  const mark = el("span", "claude-mark");
  mark.append(createClaudeIcon(14));
  const titleEl = el("span", "claude-title", "Claude");
  const modelPill = el("span", "claude-model-pill", "Sonnet 4.6");
  const mcpPill = el("span", "mcp-pill");
  mcpPill.append(el("span", "mcp-dot"), document.createTextNode("nogyaan MCP"));
  const prunedPill = el("span", "pruned-pill", "0 branches pruned");
  titleEl.textContent = "Direction room";
  modelPill.textContent = "Claude-style demo";
  brandGroup.append(titleEl, modelPill);

  const topActions = el("div", "claude-topbar-actions");
  const mobileTabs = el("div", "mobile-pane-tabs");
  mobileTabs.setAttribute("role", "tablist");
  const tabChat = el("button", "", "Chat");
  tabChat.type = "button";
  tabChat.setAttribute("role", "tab");
  const tabArtifact = el("button", "", "Treatment (0/8)");
  tabArtifact.type = "button";
  tabArtifact.setAttribute("role", "tab");
  mobileTabs.append(tabChat, tabArtifact);

  const toggleArtifactBtn = el("button", "topbar-btn artifact-toggle-desktop", "Treatment · 0/8");
  toggleArtifactBtn.type = "button";
  const resetBtn = el("button", "topbar-btn ghost", "New chat");
  resetBtn.type = "button";
  topActions.append(mobileTabs, toggleArtifactBtn, resetBtn);
  topbar.append(brandGroup, topActions);

  // Workspace grid
  const workspace = el("div", "claude-workspace");
  const chatPane = el("div", "claude-chat-pane");
  const chatFeed = el("div", "chat-feed");
  chatFeed.setAttribute("aria-live", "polite");
  const chatThread = el("div", "chat-thread");
  chatFeed.append(chatThread);

  // Composer
  const composerWrap = el("div", "chat-composer-wrap");
  const composerBox = el("div", "chat-composer");
  const composerInput = el("textarea", "composer-input");
  composerInput.rows = 1;
  composerInput.placeholder = "Pick an option above, or type 1, 2, 3, or your own ad brief...";
  composerInput.setAttribute("aria-label", "Reply to Claude");
  const composerBar = el("div", "composer-bar");
  const quickKeys = el("div", "quick-keys");
  const composerRight = el("div", "composer-right");
  const composerHint = el("span", "composer-hint", "Enter to send");
  const sendBtn = el("button", "send-btn", "↑");
  sendBtn.type = "button";
  sendBtn.setAttribute("aria-label", "Send message");
  sendBtn.disabled = true;
  composerRight.append(composerHint, sendBtn);
  composerBar.append(quickKeys, composerRight);
  composerBox.append(composerInput, composerBar);
  const inputFeedback = el("p", "reply-feedback");
  inputFeedback.setAttribute("role","status");
  composerWrap.append(inputFeedback, composerBox);
  chatPane.append(chatFeed, composerWrap);

  // Right Artifact Pane
  const artifactPane = el("aside", "claude-artifact-pane");
  artifactPane.setAttribute("aria-label", "Live NoGyaan Director's Treatment");
  const artifactHeader = el("div", "artifact-header");
  const artifactTitleWrap = el("div", "artifact-title-wrap");
  const artifactBadge = el("span", "artifact-badge", "Treatment");
  const artifactFilename = el("span", "artifact-filename", "new-session.nogyaan");
  artifactTitleWrap.append(artifactBadge, artifactFilename);

  const artifactActions = el("div", "artifact-actions");
  const copyAllBtn = el("button", "topbar-btn", "Copy all");
  copyAllBtn.type = "button";
  const closeArtifactBtn = el("button", "topbar-btn ghost", "×");
  closeArtifactBtn.type = "button";
  closeArtifactBtn.setAttribute("aria-label", "Hide treatment panel");
  artifactActions.append(copyAllBtn, closeArtifactBtn);
  artifactHeader.append(artifactTitleWrap, artifactActions);

  const artifactScroll = el("div", "artifact-scroll");
  artifactPane.append(artifactHeader, artifactScroll);

  workspace.append(artifactPane, chatPane);
  shell.append(topbar, workspace);

  // Sync helpers
  function syncLayoutChrome() {
    prunedPill.textContent = `${state.prunedCount} branch${state.prunedCount === 1 ? "" : "es"} pruned`;
    const shotCount = state.shots.length;
    toggleArtifactBtn.textContent = `Treatment · ${shotCount}/8`;
    toggleArtifactBtn.setAttribute("aria-pressed", String(state.showArtifact));
    workspace.classList.toggle("artifact-hidden", !state.showArtifact);
    workspace.setAttribute("data-mobile-view", state.mobileView);
    tabChat.setAttribute("aria-selected", String(state.mobileView === "chat"));
    tabArtifact.setAttribute("aria-selected", String(state.mobileView === "artifact"));
    tabArtifact.textContent = `Treatment (${shotCount}/8)`;

    const slug = state.brief
      ? state.brief.company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "campaign"
      : "new-session";
    artifactFilename.textContent = `${slug}-treatment.nogyaan`;
    copyAllBtn.disabled = shotCount === 0;

    document.querySelectorAll("#phases li").forEach((li, idx) => {
      if (idx === state.stage) {
        li.setAttribute("aria-current", "step");
        li.removeAttribute("data-done");
      } else if (idx < state.stage) {
        li.removeAttribute("aria-current");
        li.setAttribute("data-done", "true");
      } else {
        li.removeAttribute("aria-current");
        li.removeAttribute("data-done");
      }
    });

    syncToStandaloneStudio();
  }

  function scrollChatToBottom() {
    requestAnimationFrame(() => {
      chatFeed.scrollTo({
        top: chatFeed.scrollHeight,
        behavior: reducedMotion.matches ? "auto" : "smooth"
      });
    });
  }

  function copyText(text, btn, defaultLabel, doneLabel = "Copied") {
    const markDone = () => {
      btn.textContent = doneLabel;
      setTimeout(() => {
        btn.textContent = defaultLabel;
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markDone).catch(() => fallbackCopy(text, markDone));
    } else {
      fallbackCopy(text, markDone);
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

  // Rendering Chat Messages
  function renderThread() {
    chatThread.replaceChildren();

    state.messages.forEach((msg, mIdx) => {
      const isLatestClaude =
        msg.role === "claude" &&
        mIdx === state.messages.length - 1 &&
        !state.busy;

      if (msg.role === "user") {
        const row = el("div", "msg-user-row msg-enter");
        const bubble = el("div", "msg-user-bubble");
        if (msg.keyBadge) {
          bubble.append(el("span", "user-key-badge", msg.keyBadge));
        }
        bubble.append(el("span", "", msg.text));
        row.append(bubble);
        chatThread.append(row);
        return;
      }

      const row = el("div", "msg-claude-row msg-enter");
      const avatar = el("div", "claude-avatar");
      avatar.append(createClaudeIcon(14));

      const body = el("div", "msg-claude-body");
      const meta = el("div", "claude-meta-line");
      meta.append(el("strong", "", "Claude"));
      if (msg.stageLabel) {
        meta.append(el("span", "", `· ${msg.stageLabel}`));
      }
      body.append(meta);

      if (msg.tool) {
        const toolDetails = el("details", "mcp-tool-card");
        const toolSummary = el("summary", "mcp-tool-summary");
        const left = el("div", "mcp-tool-left");
        left.append(
          el("span", "mcp-tool-check", msg.tool.running ? "◌" : "✓"),
          el(
            "span",
            "",
            msg.tool.running
              ? `Running nogyaan · ${msg.tool.name}...`
              : `Used nogyaan : ${msg.tool.name}`
          )
        );
        toolSummary.append(left);
        if (msg.tool.delta) {
          toolSummary.append(el("span", "mcp-tool-delta", msg.tool.delta));
        }
        const payloadPre = el(
          "pre",
          "mcp-tool-payload",
          JSON.stringify(msg.tool.payload, null, 2)
        );
        toolDetails.append(toolSummary, payloadPre);
        body.append(toolDetails);
      }

      if (msg.thinking) {
        const thinking = el("div", "claude-thinking");
        const dots = el("span", "thinking-dots");
        dots.append(el("i"), el("i"), el("i"));
        thinking.append(dots, el("span", "", msg.thinkingText || "Thinking..."));
        body.append(thinking);
      } else {
        if (msg.prose && msg.prose.length) {
          const proseBox = el("div", "msg-prose");
          if (msg.continuity) {
            proseBox.append(el("span", "continuity-tag", msg.continuity));
          }
          msg.prose.forEach((pText) => proseBox.append(el("p", "", pText)));
          body.append(proseBox);
        }

        if (msg.sotaPrompt) {
          const sp = msg.sotaPrompt;
          const card = el("div", "sota-prompt-card");
          const head = el("div", "sota-card-head");
          head.append(el("span", "", `${sp.label} · ${sp.styleName} (${sp.roleLabel})`));
          const copyBtn = el("button", "sota-copy-btn", "Copy prompt");
          copyBtn.type = "button";
          copyBtn.onclick = () => copyText(sp.prompt, copyBtn, "Copy prompt");
          head.append(copyBtn);

          const cBody = el("div", "sota-card-body");
          cBody.append(
            el("div", "sota-refs", `Refs: ${sp.refs}`),
            el("div", "", sp.prompt),
            el("div", "sota-meta", sp.meta)
          );
          card.append(head, cBody);
          body.append(card);
        }

        if (msg.widget === "asset-editor") {
          body.append(buildAssetEditor(msg));
        }

        if (msg.options && msg.options.length) {
          const optList = el("div", "msg-options");
          const locked = !isLatestClaude || msg.chosenKey !== null;

          msg.options.forEach((opt) => {
            const btn = el("div", "choice-card");
            btn.type = "button";
            const isChosen = msg.chosenKey === opt.key;
            if (isChosen) btn.classList.add("is-chosen");
            else if (locked && msg.chosenKey !== null) btn.classList.add("is-pruned");
            btn.disabled = locked || state.busy;

            const keySpan = el("span", "choice-key", isChosen ? "✓" : opt.key);
            const content = el("span", "choice-content");
            const cHead = el("span", "choice-head");
            cHead.append(el("span", "choice-title", opt.title));
            if (opt.tag) cHead.append(el("span", "choice-tag", opt.tag));
            content.append(cHead);
            if (opt.desc) content.append(el("span", "choice-desc", opt.desc));

            const cueText = isChosen
              ? "Selected"
              : locked && msg.chosenKey !== null
              ? "Pruned"
              : "";
            const cue = el("span", "choice-cue", cueText);

            btn.append(keySpan, content, cue);
            
            optList.append(btn);
          });
          body.append(optList);
        }

        if (msg.widget === "brief-customizer" && !msg.widgetDone) {
          body.append(buildBriefCustomizer(msg));
        }

        if (msg.secondaryActions && msg.secondaryActions.length && isLatestClaude && msg.chosenKey === null) {
          const actRow = el("div", "msg-actions-row");
          msg.secondaryActions.forEach((act) => {
            const chip = el("span", "typed-command", act.key + " · " + act.label);
            actRow.append(chip);
          });
          body.append(actRow);
        }

        if (msg.ruleNote) {
          body.append(el("p", "msg-rule-note", msg.ruleNote));
        }
      }

      row.append(avatar, body);
      chatThread.append(row);
    });

    renderQuickKeys();
  }

  function buildBriefCustomizer(msg) {
    const details = el("details", "customizer-details");
    details.open = state.customizerOpen;
    const summary = el("summary", "customizer-summary");
    summary.append(
      el("span", "", "✎ Or customize your own brand, product & story preset"),
      el("small", "", state.customizerOpen ? "Hide" : "Expand")
    );
    details.addEventListener("toggle", () => {
      state.customizerOpen = details.open;
      summary.lastChild.textContent = details.open ? "Hide" : "Expand";
    });

    const card = el("div", "inline-card");
    const head = el("div", "inline-card-head");
    head.append(
      el("span", "", "Custom campaign brief"),
      el("small", "", msg.widgetDone ? "Locked into session" : "Editable before sending")
    );

    const presetRow = el("div", "preset-pills");
    const presetChoices = [
      { id: "dev-product-launch", label: "Dev / Product Launch" },
      { id: "indian-d2c-story", label: "Indian D2C Story" },
      { id: "tiktok-ugc-hook", label: "TikTok / Reels Hook" }
    ];
    presetChoices.forEach((p) => {
      const btn = el("button", "preset-pill", p.label);
      btn.type = "button";
      const active =
        state.draftBrief.presetId === p.id ||
        (state.draftBrief.presetId === "starting-line" && p.id === "dev-product-launch");
      btn.setAttribute("aria-pressed", String(active));
      btn.disabled = msg.widgetDone || state.busy;
      btn.onclick = () => {
        state.draftBrief.presetId = p.id;
        renderThread();
      };
      presetRow.append(btn);
    });

    const grid = el("div", "inline-grid");
    const fCompany = makeInlineInput("Company", state.draftBrief.company, msg.widgetDone, (val) => {
      state.draftBrief.company = val;
    });
    const fProduct = makeInlineInput("Product", state.draftBrief.product, msg.widgetDone, (val) => {
      state.draftBrief.product = val;
    });
    const fGoal = makeInlineInput("Ad goal", state.draftBrief.goal, msg.widgetDone, (val) => {
      state.draftBrief.goal = val;
    });
    fGoal.classList.add("full");
    grid.append(fCompany, fProduct, fGoal);

    const submit = el("button", "primary-chat-btn", "Send brief to Claude →");
    submit.type = "button";
    submit.disabled = msg.widgetDone || state.busy;
    submit.onclick = () => {
      const c = state.draftBrief.company.trim() || "Brand";
      const p = state.draftBrief.product.trim() || "Product";
      const g = state.draftBrief.goal.trim() || "Launch campaign";
      const pid = state.draftBrief.presetId;
      lockPreviousMessageChoice("CUSTOM");
      startBrief(
        { company: c, product: p, goal: g, presetId: pid },
        `${c} — ${p}`,
        "/brief"
      );
    };

    card.append(head, presetRow, grid);
    if (!msg.widgetDone) card.append(submit);
    details.append(summary, card);
    return details;
  }

  function buildAssetEditor(msg) {
    const card = el("div", "inline-card");
    const head = el("div", "inline-card-head");
    head.append(
      el("span", "", "Extracted Asset Bible"),
      el("small", "", msg.widgetDone ? "Locked (@CHAR_01 / @PROD_01 / @BG_01)" : "Review or tweak before shot breakdown")
    );

    const grid = el("div", "inline-grid");
    const draft = msg.assetDraft;
    const fChar = makeInlineInput("@CHAR_01 · Character", draft.char, msg.widgetDone, (v) => {
      draft.char = v;
    });
    fChar.classList.add("full");
    const fProd = makeInlineInput("@PROD_01 · Hero Product", draft.prod, msg.widgetDone, (v) => {
      draft.prod = v;
    });
    fProd.classList.add("full");
    const fBg = makeInlineInput("@BG_01 · Setting & Light", draft.bg, msg.widgetDone, (v) => {
      draft.bg = v;
    });
    fBg.classList.add("full");
    grid.append(fChar, fProd, fBg);
    card.append(head, grid);
    return card;
  }

  function makeInlineInput(label, value, disabled, onInput) {
    const wrap = el("label", "inline-field");
    wrap.append(el("span", "", label));
    const input = document.createElement("input");
    input.value = value;
    input.maxLength = 160;
    input.disabled = Boolean(disabled);
    input.oninput = () => onInput(input.value);
    wrap.append(input);
    return wrap;
  }

  function getActiveClaudeMessage() {
    const last = state.messages[state.messages.length - 1];
    if (!last || last.role !== "claude" || last.thinking || last.chosenKey !== null) return null;
    return last;
  }

  function renderQuickKeys() {
    quickKeys.replaceChildren();
    const active = getActiveClaudeMessage();
    if (!active || state.busy) {
      quickKeys.append(el("small", "", "nogyaan · waiting"));
      return;
    }

    const keys = [...(active.options || []), ...(active.secondaryActions || [])].map(action => action.key);
    quickKeys.append(el("small", "", "Reply: " + keys.join(" / ")));
    composerInput.placeholder = "Type " + keys.join(", ") + " and press Enter";
  }
  // Rendering Live Treatment Artifact
  function renderArtifact() {
    artifactScroll.replaceChildren();

    // 1. Brief & Core Theme Block
    const briefBlock = el("div", "treatment-block");
    const bLabel = el("div", "treatment-block-label");
    bLabel.append(
      el("span", "", "01 / Campaign Brief"),
      el("span", "", state.brief ? PRESET_META[state.brief.presetId]?.label || "Custom" : "Waiting")
    );
    briefBlock.append(bLabel);

    if (state.brief) {
      const briefHeadline =
        state.brief.product && state.brief.product.toLowerCase() !== state.brief.company.toLowerCase()
          ? `${state.brief.company} · ${state.brief.product}`
          : state.brief.company;
      briefBlock.append(
        el("div", "treatment-brief-title", briefHeadline),
        el("div", "treatment-sub", state.brief.goal)
      );
      if (state.story) {
        briefBlock.append(
          el("div", "treatment-sub", `Premise (${state.story.tone}): ${state.story.title} — ${state.story.premise}`)
        );
      }
    } else {
      briefBlock.append(el("div", "treatment-empty", "Choose a starter brief or type one in Claude chat to begin."));
    }
    artifactScroll.append(briefBlock);

    // 2. 4-Scene Sequence Block
    const sceneBlock = el("div", "treatment-block");
    const sLabel = el("div", "treatment-block-label");
    sLabel.append(el("span", "", "02 / Four-Scene Arc"), el("span", "", `${state.scenes.length}/4 locked`));
    sceneBlock.append(sLabel);

    const sceneList = el("div", "scene-list");
    const showStills =
      state.brief && state.brief.company.toLowerCase().includes("starting line");

    for (let i = 0; i < 4; i++) {
      const lockedScene = state.scenes[i];
      const slot = el("div", "scene-slot" + (lockedScene ? "" : " is-pending"));
      const txtWrap = el("div");
      txtWrap.append(
        el(
          "div",
          "scene-slot-num",
          lockedScene ? `Scene 0${i + 1} · ${lockedScene.title}` : `Scene 0${i + 1} · ${SCENE_NAMES[i]}`
        )
      );
      txtWrap.append(
        el(
          "div",
          "scene-slot-text",
          lockedScene ? lockedScene.beat : "Pending choice in Claude chat..."
        )
      );
      slot.append(txtWrap);
      sceneList.append(slot);
    }
    sceneBlock.append(sceneList);
    artifactScroll.append(sceneBlock);

    // 3. Asset Locker Block
    const assetBlock = el("div", "treatment-block");
    const aLabel = el("div", "treatment-block-label");
    aLabel.append(el("span", "", "03 / Asset Locker"), el("span", "", state.assets ? "Locked" : "Pending"));
    assetBlock.append(aLabel);

    if (state.assets) {
      const tags = el("div", "asset-tags");
      [
        ["@CHAR_01", state.assets.char],
        ["@PROD_01", state.assets.prod],
        ["@BG_01", state.assets.bg]
      ].forEach(([code, desc]) => {
        const row = el("div", "asset-item");
        row.append(el("span", "asset-tag", code), document.createTextNode(desc));
        tags.append(row);
      });
      assetBlock.append(tags);
    } else {
      assetBlock.append(el("div", "treatment-empty", "Cast, product, and location lock after Scene 4."));
    }
    artifactScroll.append(assetBlock);

    // 4. Compiled Shots Block
    const shotBlock = el("div", "treatment-block");
    const shLabel = el("div", "treatment-block-label");
    shLabel.append(el("span", "", "04 / SOTA Shot Prompts"), el("span", "", `${state.shots.length}/8 compiled`));
    shotBlock.append(shLabel);

    if (!state.shots.length) {
      shotBlock.append(
        el("div", "treatment-empty", "Single-take camera payloads appear here as you choose shot directions.")
      );
    } else {
      const cards = el("div", "shot-cards");
      state.shots.forEach((shot, idx) => {
        const det = el("details", "shot-artifact-card");
        det.open = idx === state.shots.length - 1 || state.stage === 5 && idx === 0;
        const sum = el("summary", "shot-artifact-summary");
        sum.append(
          el("span", "", `${shot.label} · ${shot.styleName}`),
          el("small", "", shot.lens.split(" ")[0])
        );
        const body = el("div", "shot-artifact-body");
        const ta = document.createElement("textarea");
        ta.value = shot.prompt;
        ta.setAttribute("aria-label", `Prompt for ${shot.label}`);
        ta.oninput = () => {
          shot.prompt = ta.value;
          shot.sotaPayload = ta.value.replace(/^\[[^\]]+\]\s*/, "");
          syncToStandaloneStudio();
        };
        const acts = el("div", "shot-artifact-actions");
        const copyBtn = el("button", "topbar-btn", "Copy prompt");
        copyBtn.type = "button";
        copyBtn.onclick = () => copyText(ta.value, copyBtn, "Copy prompt");

        const rerollBtn = el("button", "topbar-btn ghost", "Re-roll in chat");
        rerollBtn.type = "button";
        rerollBtn.disabled = state.busy;
        rerollBtn.onclick = () => {
          state.mobileView = "chat";
          syncLayoutChrome();
          triggerRerollInChat(idx);
        };
        acts.append(copyBtn, rerollBtn);
        body.append(ta, acts);
        det.append(sum, body);
        cards.append(det);
      });
      shotBlock.append(cards);
    }
    artifactScroll.append(shotBlock);

    // Bottom studio & setup CTAs
    const footerActions = el("div", "artifact-footer-actions");
    const studioLink = el("a", "artifact-footer-cta", "Open in full NoGyaan Studio ↓");
    studioLink.href = "#studio";
    const ctaLink = el("a", "artifact-footer-cta secondary", "Install NoGyaan in Claude & Codex ↓");
    ctaLink.href = "#setup";
    footerActions.append(studioLink, ctaLink);
    artifactScroll.append(footerActions);
  }

  // Claude Turn Dispatcher (User message -> Brief MCP call -> Claude response)
  function sendUserMessage(text, keyBadge, onToolReady) {
    if (state.busy) return;
    const token = state.turnToken;

    state.messages.push({
      id: nextId("u"),
      role: "user",
      keyBadge: keyBadge || null,
      text
    });

    state.busy = true;
    const thinkingId = nextId("c");
    const thinkingMsg = {
      id: thinkingId,
      role: "claude",
      stageLabel: STAGES[state.stage],
      thinking: true,
      thinkingText: "Running nogyaan MCP...",
      chosenKey: null
    };
    state.messages.push(thinkingMsg);

    renderThread();
    syncLayoutChrome();
    scrollChatToBottom();

    const delay = reducedMotion.matches ? 40 : 280;
    setTimeout(() => {
      if (token !== state.turnToken) return;
      state.busy = false;
      const idx = state.messages.findIndex((m) => m.id === thinkingId);
      if (idx !== -1) state.messages.splice(idx, 1);

      onToolReady();
      renderThread();
      renderArtifact();
      syncLayoutChrome();
      scrollChatToBottom();
    }, delay);
  }

  function lockPreviousMessageChoice(chosenKey) {
    for (let i = state.messages.length - 1; i >= 0; i--) {
      const m = state.messages[i];
      if (m.role === "claude" && !m.thinking) {
        if (m.options && m.options.length) {
          m.chosenKey = chosenKey;
        }
        if (m.widget) {
          m.widgetDone = true;
        }
        break;
      }
    }
  }

  // Stage Flows
  function initConversation() {
    inputFeedback.textContent = "";
    const fresh = createFreshState();
    fresh.turnToken = state.turnToken + 1;
    Object.assign(state, fresh);

    state.messages.push({
      id: nextId("c"),
      role: "claude",
      stageLabel: "Brief intake",
      prose: [
        "Which campaign would you like to direct?",
        "Type the number beside a brief. Your approved brief appears in the treatment."
      ],
      chosenKey: null,
      
      widgetDone: false,
      options: STARTER_BRIEFS.map((s) => ({
        key: s.key,
        title: s.title,
        tag: s.tag,
        desc: s.desc,
        onSelect: () => {
          lockPreviousMessageChoice(s.key);
          startBrief({ ...s.brief }, `${s.brief.company} — ${s.brief.product}`, s.key);
        }
      })),
      ruleNote: "Type 1, 2 or 3 and press Enter."
    });

    renderThread();
    renderArtifact();
    syncLayoutChrome();
  }

  function startBrief(brief, displayLabel, keyBadge) {
    state.brief = brief;
    state.stage = 1;
    state.storyBatch = 0;

    sendUserMessage(displayLabel, keyBadge, () => {
      pushStoryPrompt("init_brief", {
        company: brief.company,
        product: brief.product,
        goal: brief.goal,
        preset: PRESET_META[brief.presetId]?.slash || "/preset-dev-product-launch",
        stage: "CORE_THEME"
      });
    });
  }

  function pushStoryPrompt(toolName, payload, note) {
    const themes = getStoryOptions(state.brief, state.storyBatch);
    const intro = note
      ? `${note} Here are three fresh campaign premises for ${state.brief.company}:`
      : `Brief locked for ${state.brief.company}. Pick one overarching story direction to carry forward:`;

    state.messages.push({
      id: nextId("c"),
      role: "claude",
      stageLabel: "CORE_THEME",
      tool: {
        name: toolName,
        delta: "Session initialized · Stage → Story",
        payload
      },
      prose: [intro],
      chosenKey: null,
      options: themes.map((t, idx) => {
        const key = String(idx + 1);
        return {
          key,
          title: t.title,
          tag: t.tone,
          desc: t.premise,
          onSelect: () => selectStory(t, key)
        };
      }),
      secondaryActions: [
        {
          key: "R",
          label: "↻ R · Three more directions",
          onSelect: () => {
            lockPreviousMessageChoice("R");
            state.storyBatch = 1 - state.storyBatch;
            sendUserMessage("Three more story directions", "R", () => {
              pushStoryPrompt(
                "init_brief · recalibrate",
                { preset: state.brief.presetId, batch: state.storyBatch + 1 },
                "Regenerated 3 fresh premises."
              );
            });
          }
        },
        {
          key: "AUTO",
          label: "✨ Use recommended",
          onSelect: () => selectStory(themes[0], "1")
        }
      ],
      ruleNote: "Reply 1, 2, 3, or R (regenerate)."
    });
  }

  function selectStory(theme, key) {
    lockPreviousMessageChoice(key);
    state.story = theme;
    state.stage = 2;
    state.sceneIndex = 0;
    state.sceneBatch = 0;
    state.prunedCount += 2;

    sendUserMessage(`${theme.title} (${theme.tone})`, key, () => {
      pushScenePrompt("lock_core_theme", {
        chosen_theme: theme.title,
        pruned_options: 2,
        stage: "SCENE_1_SETUP"
      });
    });
  }

  function pushScenePrompt(toolName, payload, note) {
    const idx = state.sceneIndex;
    const prevAnchor = idx > 0 ? state.scenes[idx - 1].anchor : null;
    const opts = getSceneOptions(state.brief, state.story, idx, state.sceneBatch, prevAnchor);

    const lead =
      note ||
      (idx === 0
        ? `Locked premise "${state.story.title}" and pruned the other two. How should Scene 1 (${SCENE_NAMES[0]}) open?`
        : `Scene ${idx} locked. How should Scene ${idx + 1} (${SCENE_NAMES[idx]}) continue?`);

    state.messages.push({
      id: nextId("c"),
      role: "claude",
      stageLabel: `Scene 0${idx + 1} · ${SCENE_NAMES[idx]}`,
      tool: {
        name: toolName,
        delta: "2 branches pruned",
        payload
      },
      continuity: prevAnchor ? `Entry bridge ← ${prevAnchor}` : null,
      prose: [lead],
      chosenKey: null,
      options: opts.map((o, i) => {
        const key = String(i + 1);
        return {
          key,
          title: o.title,
          tag: o.tag,
          desc: o.desc,
          onSelect: () => selectScene(o, key)
        };
      }),
      secondaryActions: [
        {
          key: "R",
          label: "↻ R · Three more options",
          onSelect: () => {
            lockPreviousMessageChoice("R");
            state.sceneBatch = 1 - state.sceneBatch;
            sendUserMessage(`Three more options for Scene ${idx + 1}`, "R", () => {
              pushScenePrompt(
                "branch_scene · regenerate",
                { scene: idx + 1, action: "R", batch: state.sceneBatch + 1 },
                `Here are three alternative angles for Scene ${idx + 1}:`
              );
            });
          }
        },
        {
          key: "AUTO",
          label: "✨ Use suggested",
          onSelect: () => selectScene(opts[(idx + 1) % 3], String(((idx + 1) % 3) + 1))
        }
      ],
      ruleNote: "Reply 1, 2, 3, or R (regenerate)."
    });
  }

  function selectScene(sceneChoice, key) {
    lockPreviousMessageChoice(key);
    const num = state.sceneIndex + 1;
    state.scenes.push({
      number: num,
      title: sceneChoice.title,
      beat: sceneChoice.desc,
      anchor: sceneChoice.anchor
    });
    state.prunedCount += 2;
    state.sceneBatch = 0;

    if (state.sceneIndex < 3) {
      state.sceneIndex += 1;
      sendUserMessage(`Scene ${num}: ${sceneChoice.title}`, key, () => {
        pushScenePrompt("branch_scene", {
          scene_number: num,
          chosen_option: key,
          exit_frame_anchor: sceneChoice.anchor,
          pruned_branches: 2
        });
      });
    } else {
      state.stage = 3;
      state.assetsVariant = 0;
      sendUserMessage(`Scene 4: ${sceneChoice.title}`, key, () => {
        pushAssetPrompt("extract_active_assets", {
          scenes_locked: 4,
          pruned_branches: 2,
          stage: "LOCK_ASSETS"
        });
      });
    }
  }

  function pushAssetPrompt(toolName, payload, note) {
    const assetDraft = suggestAssets(state.brief, state.assetsVariant);
    state.messages.push({
      id: nextId("c"),
      role: "claude",
      stageLabel: "Asset Locker",
      tool: {
        name: toolName,
        delta: "3 canonical refs extracted",
        payload
      },
      prose: [
        note ||
          "All 4 scenes are locked with physical continuity. Review your Cast, Hero Product, and Location before shooting:"
      ],
      chosenKey: null,
      widget: "asset-editor",
      widgetDone: false,
      assetDraft,
      options: [
        {
          key: "1",
          title: "Lock these visual references",
          tag: "@CHAR_01 · @PROD_01 · @BG_01",
          desc: "Freeze cast, product, and location so faces and props never morph between shots.",
          onSelect: () => confirmAssets(assetDraft, "1")
        }
      ],
      secondaryActions: [
        {
          key: "R",
          label: "↻ R · Suggest alternate look",
          onSelect: () => {
            lockPreviousMessageChoice("R");
            state.assetsVariant = 1 - state.assetsVariant;
            sendUserMessage("Suggest alternate cast & look", "R", () => {
              pushAssetPrompt(
                "extract_active_assets · variant",
                { variant: state.assetsVariant + 1 },
                "Updated visual casting & set lighting suggestions:"
              );
            });
          }
        }
      ]
    });
  }

  function confirmAssets(assetDraft, key) {
    lockPreviousMessageChoice(key);
    state.assets = {
      char: assetDraft.char.trim() || "Lead performer",
      prod: assetDraft.prod.trim() || state.brief.product,
      bg: assetDraft.bg.trim() || "Primary campaign location"
    };
    state.stage = 4;
    state.shotIndex = 0;
    state.shotBatch = 0;

    sendUserMessage("Lock @CHAR_01, @PROD_01, and @BG_01", key, () => {
      pushShotPitchPrompt("lock_assets", {
        refs_locked: ["@CHAR_01", "@PROD_01", "@BG_01"],
        next_step: "pitch_shot_concepts (Scene 1 Shot A)"
      });
    });
  }

  function pushShotPitchPrompt(toolName, payload, note) {
    const shotIdx = state.shotIndex;
    const sceneIdx = Math.floor(shotIdx / 2);
    const isSecond = shotIdx % 2 === 1;
    const shotLetter = isSecond ? "B" : "A";
    const scene = state.scenes[sceneIdx];
    const styles = CAMERA_STYLES[state.shotBatch % 2];
    const prevShot = shotIdx > 0 ? state.shots[shotIdx - 1] : null;

    const secondary = [
      {
        key: "R",
        label: "↻ R · Three more camera angles",
        onSelect: () => {
          lockPreviousMessageChoice("R");
          state.shotBatch = 1 - state.shotBatch;
          sendUserMessage(`More angles for Scene ${sceneIdx + 1} Shot ${shotLetter}`, "R", () => {
            pushShotPitchPrompt(
              "pitch_shot_concepts",
              { scene_id: sceneIdx + 1, shot_id: shotLetter, batch: state.shotBatch + 1 },
              `Three more DP concepts for Scene ${sceneIdx + 1} Shot ${shotLetter}:`
            );
          });
        }
      }
    ];

    if (state.reviseShotIdx === null && state.shots.length < 8) {
      secondary.push({
        key: "FAST",
        label: `⚡ Auto-direct remaining ${8 - state.shots.length} shots`,
        onSelect: () => autoCompileRemaining("⚡")
      });
    }

    state.messages.push({
      id: nextId("c"),
      role: "claude",
      stageLabel: `DP Suite · S${sceneIdx + 1}${shotLetter}`,
      tool: {
        name: toolName,
        delta: "Halted for DP choice",
        payload
      },
      continuity: prevShot
        ? `Ingress ← ${prevShot.egress}`
        : `Scene ${sceneIdx + 1}: ${scene.title}`,
      prose: [
        note ||
          `Directing Scene ${sceneIdx + 1}, Shot ${shotLetter} (${isSecond ? "Detail / Reaction" : "Establishing"}). Choose a visual direction:`
      ],
      chosenKey: null,
      options: styles.map((st, idx) => {
        const key = String(idx + 1);
        return {
          key,
          title: st.title,
          tag: st.tag,
          desc: `${st.intent} (${st.lens} · ${st.move})`,
          onSelect: () => selectShotStyle(st, key)
        };
      }),
      secondaryActions: secondary,
      ruleNote: "Reply 1, 2, or 3 to compile a single-take SOTA prompt."
    });
  }

  function selectShotStyle(styleObj, key) {
    lockPreviousMessageChoice(key);
    const isRevision = state.reviseShotIdx !== null;
    const targetIdx = isRevision ? state.reviseShotIdx : state.shotIndex;
    const compiled = compileShot(targetIdx, styleObj);

    if (isRevision) {
      state.shots[targetIdx] = compiled;
      state.reviseShotIdx = null;
      state.stage = 5;
      sendUserMessage(`Re-roll ${compiled.label} as ${styleObj.title}`, key, () => {
        pushStudioComplete(
          "reroll_node",
          { updated_shot: compiled.label, style: styleObj.title },
          compiled,
          `Updated ${compiled.label} with your ${styleObj.title} direction. Your Treatment panel is synced.`
        );
      });
      return;
    }

    state.shots.push(compiled);
    state.prunedCount += 2;
    state.shotBatch = 0;

    if (targetIdx < 7) {
      state.shotIndex = targetIdx + 1;
      const nextScene = Math.floor(state.shotIndex / 2) + 1;
      const nextLetter = state.shotIndex % 2 === 1 ? "B" : "A";

      sendUserMessage(`${compiled.label}: ${styleObj.title}`, key, () => {
        state.messages.push({
          id: nextId("c"),
          role: "claude",
          stageLabel: `Compiled · S${compiled.sceneIdx + 1}${compiled.shotLetter}`,
          tool: {
            name: "compile_sota_prompt",
            delta: `${compiled.label} locked · 2 pruned`,
            payload: {
              shot: compiled.label,
              style: compiled.styleName,
              refs: compiled.refs,
              egress_saved: true
            }
          },
          prose: [
            `Compiled ${compiled.label} (${compiled.styleName}) with INGRESS/EGRESS match-cut continuity:`
          ],
          sotaPrompt: compiled,
          chosenKey: null,
          options: [
            {
              key: "N",
              title: `Direct next shot (Scene ${nextScene} · Shot ${nextLetter})`,
              tag: `${state.shots.length}/8 done`,
              desc: `Pitch 3 DP options anchored to ${compiled.label}'s exit frame.`,
              onSelect: () => {
                lockPreviousMessageChoice("N");
                sendUserMessage(`Next shot (Scene ${nextScene} Shot ${nextLetter})`, "N", () => {
                  pushShotPitchPrompt("pitch_shot_concepts", {
                    scene_id: nextScene,
                    shot_id: nextLetter,
                    ingress_from: compiled.label
                  });
                });
              }
            },
            {
              key: "2",
              title: `Auto-compile remaining ${8 - state.shots.length} shots`,
              tag: "Fast-forward to Studio",
              desc: "Apply suggested DP camera styles to the remaining shots and open the complete Treatment.",
              onSelect: () => autoCompileRemaining("2")
            }
          ],
          secondaryActions: [
            {
              key: "R",
              label: `↻ R · Re-pitch ${compiled.label}`,
              onSelect: () => {
                lockPreviousMessageChoice("R");
                state.shots.pop();
                state.shotIndex = targetIdx;
                sendUserMessage(`Re-pitch ${compiled.label}`, "R", () => {
                  pushShotPitchPrompt(
                    "pitch_shot_concepts",
                    { scene_id: compiled.sceneIdx + 1, shot_id: compiled.shotLetter },
                    `Let's re-pitch ${compiled.label}:`
                  );
                });
              }
            }
          ]
        });
      });
    } else {
      state.stage = 5;
      sendUserMessage(`${compiled.label}: ${styleObj.title}`, key, () => {
        pushStudioComplete(
          "compile_sota_prompt",
          { shot: compiled.label, total_shots: 8, stage: "STUDIO" },
          compiled,
          "All 8 single-take prompts are compiled and saved in your Director's Treatment."
        );
      });
    }
  }

  function autoCompileRemaining(key) {
    lockPreviousMessageChoice(key);
    const startCount = state.shots.length;
    const remaining = 8 - startCount;
    for (let i = startCount; i < 8; i++) {
      const styleChoice = CAMERA_STYLES[0][i % 2 === 0 ? 1 : 0];
      state.shots.push(compileShot(i, styleChoice));
      state.prunedCount += 2;
    }
    state.shotIndex = 7;
    state.stage = 5;

    sendUserMessage(`Auto-compile remaining ${remaining} shots`, key, () => {
      pushStudioComplete(
        "compile_sota_prompt · batch",
        { compiled_shots: remaining, total_shots: 8, stage: "STUDIO" },
        state.shots[state.shots.length - 1],
        `Compiled all ${remaining} remaining shots with continuous INGRESS/EGRESS handshakes. Open any shot in the Treatment panel to copy or edit.`
      );
    });
  }

  function pushStudioComplete(toolName, payload, latestShot, summaryText) {
    state.messages.push({
      id: nextId("c"),
      role: "claude",
      stageLabel: "Studio Ready",
      tool: {
        name: toolName,
        delta: "8/8 shots ready",
        payload
      },
      prose: [summaryText],
      sotaPrompt: latestShot || null,
      chosenKey: null,
      options: [
        {
          key: "1",
          title: "Revise a specific shot in chat",
          tag: "Targeted re-roll",
          desc: "Pick any of the 8 shots to re-pitch its camera direction without touching other scenes.",
          onSelect: () => startShotRevisionPicker("1")
        },
        {
          key: "2",
          title: "Switch story direction for this brief",
          tag: "Keep brief",
          desc: `Return to Story stage for ${state.brief.company} and explore another narrative angle.`,
          onSelect: () => {
            lockPreviousMessageChoice("2");
            state.stage = 1;
            state.story = null;
            state.scenes = [];
            state.assets = null;
            state.shots = [];
            state.sceneIndex = 0;
            state.shotIndex = 0;
            sendUserMessage("Explore a new story angle for this brief", "2", () => {
              pushStoryPrompt("init_brief · rebranch", {
                company: state.brief.company,
                product: state.brief.product
              });
            });
          }
        },
        {
          key: "3",
          title: "Start a brand new ad brief",
          tag: "New session",
          desc: "Clear this treatment and direct another brand from scratch.",
          onSelect: () => {
            lockPreviousMessageChoice("3");
            initConversation();
          }
        }
      ],
      secondaryActions: [
        {
          key: "STUDIO",
          label: "🎬 Inspect in full NoGyaan Studio ↓",
          onSelect: () => {
            const target = document.querySelector("#studio");
            if (target && typeof target.scrollIntoView === "function") {
              target.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
            }
          }
        },
        {
          key: "COPY",
          label: "📋 Copy full 8-shot treatment",
          onSelect: (btnEl) => {
            const full = formatFullTreatment();
            if (btnEl) {
              copyText(full, btnEl, "📋 Copy full 8-shot treatment", "✓ Copied 8-shot treatment");
            }
          }
        }
      ]
    });
  }

  function startShotRevisionPicker(key) {
    lockPreviousMessageChoice(key);
    sendUserMessage("Revise a shot", key, () => {
      state.messages.push({
        id: nextId("c"),
        role: "claude",
        stageLabel: "Targeted Re-roll",
        prose: ["Which scene would you like to revise?"],
        chosenKey: null,
        options: [0, 2, 4, 6].map((shotIdx, idx) => {
          const s = state.shots[shotIdx];
          const sNum = Math.floor(shotIdx / 2) + 1;
          return {
            key: String(idx + 1),
            title: `Scene ${sNum} · Shot B (${state.shots[shotIdx + 1].styleName})`,
            tag: "Climax / Detail",
            desc: state.scenes[sNum - 1].beat,
            onSelect: () => {
              lockPreviousMessageChoice(String(idx + 1));
              triggerRerollInChat(shotIdx + 1);
            }
          };
        })
      });
    });
  }

  function triggerRerollInChat(shotIdx) {
    state.reviseShotIdx = shotIdx;
    state.shotIndex = shotIdx;
    state.shotBatch = 0;
    const s = state.shots[shotIdx];
    sendUserMessage(`Re-roll ${s.label}`, "R", () => {
      pushShotPitchPrompt(
        "reroll_node · pitch",
        { target_shot: s.label, current_style: s.styleName },
        `Re-pitching ${s.label} (currently ${s.styleName}) while keeping all other scenes locked:`
      );
    });
  }

  function formatFullTreatment() {
    if (!state.brief) return "";
    const header = [
      `NOGYAAN DIRECTOR'S TREATMENT — ${state.brief.company.toUpperCase()}`,
      `Product: ${state.brief.product}`,
      `Goal: ${state.brief.goal}`,
      state.story ? `Story (${state.story.tone}): ${state.story.title} — ${state.story.premise}` : "",
      state.assets
        ? `Assets: @CHAR_01: ${state.assets.char} | @PROD_01: ${state.assets.prod} | @BG_01: ${state.assets.bg}`
        : ""
    ]
      .filter(Boolean)
      .join("\n");

    const shotsText = state.shots
      .map((s) => `\n--- ${s.label} (${s.styleName}) ---\n${s.prompt}`)
      .join("\n");

    return `${header}\n${shotsText}`;
  }

  // Freeform text / keyboard handler
  function handleTextSubmit(raw) {
    const trimmed = raw.trim();
    if (!trimmed || state.busy) return;
    const active = getActiveClaudeMessage();
    if (!active) return;
    const commands = [...(active.options || []), ...(active.secondaryActions || [])];
    const command = commands.find(item => item.key.toUpperCase() === trimmed.toUpperCase());
    composerInput.value = "";
    autoSizeComposer();
    if (command) {
      inputFeedback.textContent = "";
      if (command.key === "COPY") copyText(formatFullTreatment(), copyAllBtn, "Copy all");
      else command.onSelect();
    } else {
      inputFeedback.textContent = "I didn’t understand that reply. Could you choose " + commands.map(item => item.key).join(", ") + "?";
    }
    composerInput.focus({preventScroll:true});
  }
  function parseBriefFromPrompt(text) {
    const clean = text
      .replace(/^(?:make|direct|create|write|plan)\s+(?:an?\s+)?(?:ad|video|commercial|spot|campaign)?\s*(?:for|about)?\s*/i, "")
      .trim();
    const parts = clean.split(/\s*(?:,|—|-|\||\/)\s*/).filter(Boolean);
    let company = "";
    let product = "";
    let goal = "";

    if (parts.length >= 2) {
      company = parts[0];
      product = parts[1];
      goal = parts.slice(2).join(" — ");
    } else {
      const intentMatch = clean.match(/^(.+?)\s+(?:to|for|aimed at|focused on)\s+(.+)$/i);
      const subject = (intentMatch ? intentMatch[1] : clean).trim();
      goal = intentMatch ? intentMatch[2].trim() : "";
      const words = subject.split(/\s+/);
      if (words.length >= 2) {
        company = words[0];
        product = words.slice(1).join(" ");
      } else {
        company = subject || "Custom Brand";
        product = subject || "Hero Product";
      }
    }

    company = (company || "Custom Brand").slice(0, 48);
    product = (product || company).slice(0, 64);
    goal = (goal || `Create an unforgettable moment for ${company}`).slice(0, 120);

    const isIndian = /chai|masala|diwali|hinglish|india|kurta|deshi|desi/i.test(text);
    const isHook = /tiktok|reel|short|ugc|scroll/i.test(text);
    const presetId = isIndian ? "indian-d2c-story" : isHook ? "tiktok-ugc-hook" : "dev-product-launch";
    return { company, product, goal, presetId };
  }

  function autoSizeComposer() {
    composerInput.style.height = "auto";
    composerInput.style.height = Math.min(composerInput.scrollHeight, 92) + "px";
    sendBtn.disabled = !composerInput.value.trim() || state.busy;
  }

  // Event wiring
  composerInput.addEventListener("input", autoSizeComposer);
  composerInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleTextSubmit(composerInput.value);
    }
  });
  sendBtn.addEventListener("click", () => handleTextSubmit(composerInput.value));

  resetBtn.addEventListener("click", initConversation);

  toggleArtifactBtn.addEventListener("click", () => {
    state.showArtifact = !state.showArtifact;
    syncLayoutChrome();
  });

  closeArtifactBtn.addEventListener("click", () => {
    state.showArtifact = false;
    syncLayoutChrome();
  });

  tabChat.addEventListener("click", () => {
    state.mobileView = "chat";
    syncLayoutChrome();
  });

  tabArtifact.addEventListener("click", () => {
    state.mobileView = "artifact";
    syncLayoutChrome();
  });

  copyAllBtn.addEventListener("click", () => {
    if (!state.shots.length) return;
    copyText(formatFullTreatment(), copyAllBtn, "Copy all");
  });

  // Scoped keyboard shortcuts (1, 2, 3, R, N) when focused inside workspace (not typing)
  window.nogyaanLaunchStarter = (starterIdx) => {
    const s = STARTER_BRIEFS[starterIdx] || STARTER_BRIEFS[0];
    const details = document.querySelector("#direct-study");
    if (details) details.open = true;
    if (details && typeof details.scrollIntoView === "function") {
      details.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
    }
    initConversation();
    lockPreviousMessageChoice(s.key);
    startBrief({ ...s.brief }, `${s.brief.company} — ${s.brief.product}`, s.key);
  };

  // External cartridge preset triggers ("Try in Claude chat")
  document.querySelectorAll("[data-preset-try]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-preset-try");
      const details = document.querySelector("#direct-study");
      if (details) details.open = true;
      if (details && typeof details.scrollIntoView === "function") {
        details.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
      }
      initConversation();
      if (target === "chaiwaale") {
        const s = STARTER_BRIEFS[1];
        lockPreviousMessageChoice(s.key);
        startBrief({ ...s.brief }, `${s.brief.company} — ${s.brief.product}`, s.key);
      } else if (target === "pulsecode") {
        const s = STARTER_BRIEFS[2];
        lockPreviousMessageChoice(s.key);
        startBrief({ ...s.brief }, `${s.brief.company} — ${s.brief.product}`, s.key);
      } else if (target === "ugc") {
        const ugcBrief = {
          company: "GlowDrop",
          product: "5-Second Dew Tint",
          goal: "Hook vertical viewers in the first 3 seconds with unscripted morning proof",
          presetId: "tiktok-ugc-hook"
        };
        lockPreviousMessageChoice("CUSTOM");
        startBrief(ugcBrief, `${ugcBrief.company} — ${ugcBrief.product}`, "/preset-tiktok-ugc-hook");
      }
    });
  });

  const cards = [...document.querySelectorAll(".pick-cards button")];
  const continueScene = document.querySelector("#continue-scene");
  let opening;
  cards.forEach(card => card.addEventListener("click", () => {
    const img = card.querySelector("img");
    opening = {number:1, title:card.querySelector("b").textContent, beat:img.alt, anchor:img.alt};
    const frame = document.querySelector("#picked-image");
    frame.src = img.src;
    frame.alt = img.alt;
    frame.hidden = false;
    document.querySelector("#picked-title").textContent = opening.title;
    cards.forEach(item => item.setAttribute("aria-pressed", String(item === card)));
    continueScene.disabled = false;
  }));
  continueScene.addEventListener("click", () => {
    if (!opening) return;
    const panel = document.querySelector("#direct-study");
    panel.open = true;
    if (!(state.scenes[0]?.title === opening.title && state.brief?.company === STARTER_BRIEFS[0].brief.company)) {
      initConversation();
      state.messages = [];
      state.brief = {...STARTER_BRIEFS[0].brief};
      state.story = {title:"Before the gun",tone:"Emotional",premise:"Make us feel the moment before the race begins."};
      state.scenes = [{...opening}];
      state.stage = 2;
      state.sceneIndex = 1;
      state.prunedCount = 2;
      pushScenePrompt("branch_scene",{scene_number:1,chosen_direction:opening.title},"Opening approved: "+opening.title+". How does scene two continue?");
      renderThread();renderArtifact();syncLayoutChrome();
    }
    state.mobileView = "chat";
    syncLayoutChrome();
    panel.scrollIntoView({behavior:reducedMotion.matches?"auto":"smooth",block:"start"});
    composerInput.focus({preventScroll:true});
  });
  initConversation();
})();




