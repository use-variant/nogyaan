(() => {
  const carousel = document.querySelector(".hero-carousel");
  const heroTrack = document.querySelector("#hero-track");
  const treatmentTrack = document.querySelector("#treatment-track");
  if (!treatmentTrack) return;

  const SLIDES = [
    { title: "Starting Line", sub: "Sportswear campaign study" },
    { title: "ChaiWaale", sub: "Indian D2C campaign study" },
    { title: "PulseCode", sub: "Dev product launch study" }
  ];

  const INTERVAL_MS = 5500;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const heroSlides = Array.from(heroTrack?.querySelectorAll(".hero-slide") || []);
  const treatmentSlides = [...treatmentTrack.querySelectorAll(".treatment-slide")];
  const pillButtons = Array.from(carousel?.querySelectorAll(".hero-pill[data-goto]") || []);
  const titleEl = document.querySelector("#hero-slide-title");
  const subEl = document.querySelector("#hero-slide-sub");
  const syncLabelEl = document.querySelector("#board-sync-label");
  const prevBtn = document.querySelector("#hero-prev");
  const nextBtn = document.querySelector("#hero-next");
  const playBtn = document.querySelector("#hero-play");
  const directThisBtn = document.querySelector("#board-direct-this");
  const boardNavBtns = [...document.querySelectorAll("[data-board-nav]")];
  const boardSection = document.querySelector("#board");

  let index = 0;
  let userPaused = reducedMotion.matches;
  let hoverPaused = false;
  let timer = null;

  function isAutoPlaying() {
    return !userPaused && !hoverPaused && !document.hidden && !reducedMotion.matches;
  }

  function restartProgressBar() {
    if (!carousel) return;
    carousel?.classList.remove("is-playing");
    // Trigger CSS animation reset cleanly when auto-playing
    void carousel.offsetWidth;
    if (isAutoPlaying()) {
      carousel.classList.add("is-playing");
    }
  }

  function scheduleNext() {
    clearTimeout(timer);
    if (!isAutoPlaying()) {
      carousel?.classList.remove("is-playing");
      return;
    }
    restartProgressBar();
    timer = setTimeout(() => {
      goTo((index + 1) % SLIDES.length, false);
    }, INTERVAL_MS);
  }

  function goTo(nextIdx, fromUser = false) {
    index = ((nextIdx % SLIDES.length) + SLIDES.length) % SLIDES.length;
    const offset = `translateX(-${index * 100}%)`;
    if (heroTrack) heroTrack.style.transform = offset;
    treatmentTrack.style.transform = offset;

    heroSlides.forEach((s, i) => {
      if (i === index) s.removeAttribute("aria-hidden");
      else s.setAttribute("aria-hidden", "true");
    });

    treatmentSlides.forEach((s, i) => {
      if (i === index) s.removeAttribute("aria-hidden");
      else s.setAttribute("aria-hidden", "true");
    });

    pillButtons.forEach((btn, i) => {
      btn.setAttribute("aria-selected", String(i === index));
    });

    const meta = SLIDES[index];
    if (titleEl) titleEl.textContent = meta.title;
    if (subEl) subEl.textContent = meta.sub;
    if (syncLabelEl) {
      syncLabelEl.textContent = `Showing 0${index + 1} / 0${SLIDES.length} · ${meta.title}`;
    }
    if (directThisBtn) {
      directThisBtn.textContent = `Direct ${meta.title} in Claude ↓`;
    }

    if (playBtn) {
      playBtn.setAttribute("aria-pressed", String(userPaused));
      playBtn.setAttribute("aria-label", userPaused ? "Resume automatic carousel" : "Pause automatic carousel");
      playBtn.textContent = userPaused ? "▶" : "❚❚";
    }

    if (fromUser) {
      scheduleNext();
    } else {
      scheduleNext();
    }
  }

  pillButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = Number(btn.getAttribute("data-goto"));
      if (!Number.isNaN(target)) goTo(target, true);
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => goTo(index - 1, true));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => goTo(index + 1, true));
  }
  if (playBtn) {
    playBtn.addEventListener("click", () => {
      userPaused = !userPaused;
      goTo(index, true);
    });
  }

  boardNavBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = btn.getAttribute("data-board-nav");
      goTo(dir === "prev" ? index - 1 : index + 1, true);
    });
  });

  if (directThisBtn) {
    directThisBtn.addEventListener("click", () => {
      if (typeof window.nogyaanLaunchStarter === "function") {
        window.nogyaanLaunchStarter(index);
      }
    });
  }

  function setHoverPause(paused) {
    if (hoverPaused === paused) return;
    hoverPaused = paused;
    scheduleNext();
  }

  carousel?.addEventListener("mouseenter", () => setHoverPause(true));
  carousel?.addEventListener("mouseleave", () => setHoverPause(false));
  if (boardSection) {
    boardSection.addEventListener("mouseenter", () => setHoverPause(true));
    boardSection.addEventListener("mouseleave", () => setHoverPause(false));
  }

  document.addEventListener("visibilitychange", () => scheduleNext());
  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) userPaused = true;
      goTo(index, false);
    });
  }

  goTo(0, false);
})();

