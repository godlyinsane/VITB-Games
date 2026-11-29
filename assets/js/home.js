/* VITB Games — Home & Pricing Interactive Moments */
(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Hero Rotating Live Count Line */
  const rotator = document.getElementById("hero-rotator");
  if (rotator && !reducedMotion) {
    const games = window.VITB_GAMES || [];
    const total = games.length || 79;
    const latest = games.filter((g) => g.category === "latest").length || 22;
    const bundles = games.filter((g) => g.category === "bundles").length || 21;
    const lines = [
      total + " curated PC titles · " + latest + " latest releases",
      bundles + " multi-game bundles · up to ₹600",
      "VIT Bhopal campus-only · zero Wi-Fi downloads"
    ];
    let idx = 0;
    setInterval(() => {
      rotator.classList.add("is-swapping");
      setTimeout(() => {
        idx = (idx + 1) % lines.length;
        rotator.textContent = lines[idx];
        rotator.classList.remove("is-swapping");
      }, 260);
    }, 3400);
  }

  /* 2. Bento Mini-Demo Flow */
  const flowPills = document.querySelectorAll("[data-flow-step]");
  if (flowPills.length && !reducedMotion) {
    let f = 0;
    setInterval(() => {
      f = (f + 1) % flowPills.length;
      flowPills.forEach((p, i) => p.classList.toggle("is-active", i === f));
    }, 1400);
  }

  /* 3. Sticky 4-Step Story (IntersectionObserver) */
  const storySteps = document.querySelectorAll(".story-step[data-step]");
  const storyPanels = document.querySelectorAll(".story-panel[data-panel]");
  if (storySteps.length && storyPanels.length) {
    const activateStep = (stepId) => {
      storySteps.forEach((s) => s.classList.toggle("is-active", s.dataset.step === stepId));
      storyPanels.forEach((p) => p.classList.toggle("is-active", p.dataset.panel === stepId));
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activateStep(entry.target.dataset.step);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );
    storySteps.forEach((step) => obs.observe(step));
  }

  /* 4. Pricing Ladder Bar & Count-Up */
  const ladders = document.querySelectorAll(".ladder[data-animated]");
  if (ladders.length) {
    const animateLadder = (ladder) => {
      if (ladder.dataset.animated === "true") return;
      ladder.dataset.animated = "true";
      const prices = ladder.querySelectorAll("[data-count-to]");
      prices.forEach((el) => {
        const target = Number(el.dataset.countTo || 0);
        if (reducedMotion) {
          el.textContent = "₹" + target;
          return;
        }
        const start = performance.now();
        const dur = 650;
        const tick = (now) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = "₹" + Math.round(target * eased);
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    };

    const lObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateLadder(entry.target);
            lObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    ladders.forEach((l) => lObs.observe(l));
  }
})();
