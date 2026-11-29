/* VITB Games — Core UI, Theme, Command Palette & Card Renderer */
(function () {
  "use strict";

  const root = document.documentElement;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function getEffectiveTheme() {
    const saved = localStorage.getItem("vitb-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("vitb-theme", theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(theme === "dark"));
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  document.addEventListener("click", (e) => {
    const toggle = e.target.closest("[data-theme-toggle]");
    if (!toggle) return;
    const next = getEffectiveTheme() === "dark" ? "light" : "dark";
    if (reducedMotion.matches) {
      applyTheme(next);
      return;
    }
    if (document.startViewTransition) {
      document.startViewTransition(() => applyTheme(next));
    } else {
      root.classList.add("theme-transition");
      applyTheme(next);
      setTimeout(() => root.classList.remove("theme-transition"), 380);
    }
  });

    const sheet = document.getElementById("mobile-sheet");
  function setSheet(open) {
    if (!sheet) return;
    sheet.setAttribute("data-open", String(open));
    sheet.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    const trigger = document.querySelector("[data-menu-open]");
    if (trigger) trigger.setAttribute("aria-expanded", String(open));
    if (open) {
      const closeBtn = sheet.querySelector("[data-menu-close]");
      if (closeBtn) closeBtn.focus();
    }
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-menu-open]")) setSheet(true);
    if (e.target.closest("[data-menu-close]")) setSheet(false);
  });

    const cmdBackdrop = document.getElementById("cmd-palette");
  const cmdInput = document.getElementById("cmd-input");
  const cmdResults = document.getElementById("cmd-results");
  let cmdIndex = 0;
  let currentMatches = [];

  function fuzzyScore(text, query) {
    if (!query) return 1;
    const t = text.toLowerCase();
    const q = query.toLowerCase().trim();
    if (t.includes(q)) return 100 - t.indexOf(q);
    let qi = 0;
    for (let ti = 0; ti < t.length && qi < q.length; ti++) {
      if (t[ti] === q[qi]) qi++;
    }
    return qi === q.length ? 20 : 0;
  }

  function renderCmdResults(query) {
    if (!cmdResults || !window.VITB_GAMES) return;
    const q = (query || "").trim();
    const scored = window.VITB_GAMES
      .map((g) => ({
        game: g,
        score: Math.max(
          fuzzyScore(g.title, q),
          fuzzyScore(g.category + " " + g.genre.join(" "), q) * 0.6
        )
      }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);

    currentMatches = scored.map((x) => x.game);
    cmdIndex = 0;

    if (currentMatches.length === 0) {
      cmdResults.innerHTML =
        '<div class="cmd-item" style="color:var(--text-muted);justify-content:center;">No matching titles. <a href="' +
        window.VITB_WA_URL(q || "a custom game") +
        '" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline;margin-inline-start:0.5rem;">Request on WhatsApp</a></div>';
      return;
    }

    cmdResults.innerHTML = currentMatches
      .map((g, i) => {
        const tag = g.bundleCount ? g.bundleCount + " games" : g.category;
        return (
          '<button type="button" class="cmd-item" role="option" aria-selected="' +
          (i === 0 ? "true" : "false") +
          '" data-cmd-idx="' +
          i +
          '" data-game-id="' +
          escapeHtml(g.id) +
          '">' +
          '<span><strong>' + escapeHtml(g.title) + '</strong> <span class="eyebrow" style="margin-inline-start:0.5rem;">' + escapeHtml(tag) + '</span></span>' +
          '<span class="mono" style="font-size:0.75rem;color:var(--accent);">Details ↗</span>' +
          "</button>"
        );
      })
      .join("");
  }

  function openCmd() {
    if (!cmdBackdrop) return;
    setSheet(false);
    document.body.style.overflow = "hidden";
    cmdBackdrop.setAttribute("data-open", "true");
    cmdBackdrop.setAttribute("aria-hidden", "false");
    renderCmdResults(cmdInput ? cmdInput.value : "");
    requestAnimationFrame(() => {
      if (cmdInput) {
        cmdInput.focus();
        cmdInput.select();
      }
    });
  }

  function closeCmd() {
    if (!cmdBackdrop) return;
    cmdBackdrop.setAttribute("data-open", "false");
    cmdBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-cmd-open]")) {
      e.preventDefault();
      openCmd();
    } else if (e.target.closest("[data-cmd-close]") || e.target === cmdBackdrop) {
      closeCmd();
    }
  });

  if (cmdInput) {
    cmdInput.addEventListener("input", () => renderCmdResults(cmdInput.value));
    cmdInput.addEventListener("keydown", (e) => {
      if (!currentMatches.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        cmdIndex = (cmdIndex + (e.key === "ArrowDown" ? 1 : -1) + currentMatches.length) % currentMatches.length;
        cmdResults.querySelectorAll("[data-cmd-idx]").forEach((el, idx) => {
          el.setAttribute("aria-selected", String(idx === cmdIndex));
          if (idx === cmdIndex) el.scrollIntoView({ block: "nearest" });
        });
      } else if (e.key === "Enter") {
        const active = cmdResults.querySelector('[data-cmd-idx="' + cmdIndex + '"]');
        if (active) {
          e.preventDefault();
          active.click();
          closeCmd();
        }
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      cmdBackdrop && cmdBackdrop.getAttribute("data-open") === "true" ? closeCmd() : openCmd();
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f") {
      e.preventDefault();
      openCmd();
    } else if (e.key === "/" && !typing) {
      e.preventDefault();
      openCmd();
    } else if (e.key === "Escape") {
      closeCmd();
      closeGameModal();
      setSheet(false);
    }
  });

    let modalEl = null;
  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.className = "game-modal-backdrop";
    modalEl.setAttribute("data-open", "false");
    modalEl.setAttribute("aria-hidden", "true");
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "true");
    modalEl.innerHTML = '<div class="game-modal" id="game-modal-card"></div>';
    document.body.appendChild(modalEl);
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl || e.target.closest("[data-modal-close]")) closeGameModal();
    });
    return modalEl;
  }

  function closeGameModal() {
    if (!modalEl) return;
    modalEl.setAttribute("data-open", "false");
    modalEl.setAttribute("aria-hidden", "true");
  }

  function openGameModal(id) {
    const g = (window.VITB_GAMES || []).find((x) => x.id === id);
    if (!g) return;
    const m = ensureModal();
    const tone = window.VITB_HASH_COVER(g.title);
    const isB = Boolean(g.bundleCount);
    const perTitle = isB ? (g.bundleCount > 5 ? 150 : Math.round(600 / g.bundleCount)) : null;
    const catUrl = "/games/" + g.category + "/";
    m.querySelector("#game-modal-card").innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;">' +
      '<div style="display:flex;align-items:center;gap:0.75rem;">' +
      '<span style="width:36px;height:48px;border-radius:6px;background:' + tone.bg + ";color:" + tone.fg + ';display:grid;place-items:center;font-family:var(--font-mono);font-size:0.6875rem;flex-shrink:0;">' + g.year + "</span>" +
      '<div><div class="eyebrow">' + escapeHtml(g.category) + (isB ? " · " + g.bundleCount + " titles" : "") + '</div><h2 style="font-size:1.375rem;line-height:1.15;letter-spacing:-0.02em;margin-block-start:0.15rem;">' + escapeHtml(g.title) + "</h2></div></div>" +
      '<button type="button" class="icon-btn" data-modal-close aria-label="Close details"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<p style="color:var(--text-muted);font-size:0.9375rem;line-height:1.5;">' + escapeHtml(g.desc || "") + "</p>" +
      (isB && g.includes ? '<p style="font-size:0.875rem;line-height:1.45;"><strong>Includes:</strong> ' + g.includes.map(escapeHtml).join(" · ") + "</p>" : "") +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">' +
      '<div class="genre-row">' + g.genre.map((x) => '<span class="chip">' + escapeHtml(x) + "</span>").join("") + "</div>" +
      '<span class="status-ready"><span class="status-dot" aria-hidden="true"></span>' + (isB ? (g.bundleCount > 5 ? "₹150 / game" : "~₹" + perTitle + " / title") : "Ready to play") + "</span></div>" +
      '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-block-start:0.25rem;">' +
      '<a class="btn btn--primary" style="flex:1;" href="' + window.VITB_WA_URL(g.title) + '" target="_blank" rel="noopener"><span>Order on WhatsApp</span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a>' +
      '<a class="btn btn--ghost" href="' + catUrl + '">View shelf</a></div>';
    m.setAttribute("data-open", "true");
    m.setAttribute("aria-hidden", "false");
    const closeBtn = m.querySelector("[data-modal-close]");
    if (closeBtn) closeBtn.focus();
  }

  document.addEventListener("click", (e) => {
    const cmdItem = e.target.closest(".cmd-item[data-game-id]");
    if (cmdItem) {
      closeCmd();
      openGameModal(cmdItem.dataset.gameId);
      return;
    }
    if (e.target.closest("a, button")) return;
    const slot = e.target.closest(".game-card-slot[data-id]");
    if (slot) openGameModal(slot.dataset.id);
  });

    if (finePointer.matches && !reducedMotion.matches) {
    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        btn.style.transform = "translate(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });

    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".game-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    }, { passive: true });
  }

    function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  window.VITB_ESCAPE = escapeHtml;

  window.VITB_RENDER_CARD = function (game) {
    const tone = window.VITB_HASH_COVER(game.title);
    const isBundle = game.category === "bundles" || Boolean(game.bundleCount);
    const coverClass = isBundle ? "game-cover game-cover--bundle" : "game-cover";
    const topLeft = isBundle ? game.bundleCount + " GAMES" : (game.genre[0] || game.category).toUpperCase();
    const perTitle = isBundle ? (game.bundleCount > 5 ? 150 : Math.round(600 / game.bundleCount)) : null;

    const descHtml = game.desc
      ? '<p style="font-size:0.875rem;color:var(--text-muted);line-height:1.45;">' + escapeHtml(game.desc) + "</p>"
      : "";

    const includesHtml = isBundle && game.includes
      ? '<p style="font-size:0.875rem;color:var(--text-muted);line-height:1.45;"><strong>Includes:</strong> ' +
        game.includes.map(escapeHtml).join(" · ") +
        "</p>"
      : "";

    const priceLineHtml = isBundle
      ? '<div class="card-meta"><span>' + game.bundleCount + ' titles</span><span>' + (game.bundleCount > 5 ? '₹150 / game' : '~₹' + perTitle + ' / title') + '</span></div>'
      : '<div class="genre-row">' + game.genre.slice(0, 2).map((g) => '<span class="chip">' + escapeHtml(g) + "</span>").join("") + "</div>";

    return (
      '<article class="game-card-slot" data-id="' + escapeHtml(game.id) + '">' +
      '<div class="game-card">' +
      '<div class="' + coverClass + '" style="--cover-bg:' + tone.bg + ";--cover-fg:" + tone.fg + ';">' +
      '<svg class="game-cover-grain" width="100%" height="100%" aria-hidden="true"><rect width="100%" height="100%" filter="url(#vitb-grain)"/></svg>' +
      '<div class="game-cover-top"><span>' + escapeHtml(topLeft) + "</span><span>" + game.year + "</span></div>" +
      '<div class="game-cover-title">' + escapeHtml(game.title) + "</div>" +
      "</div>" +
      '<div class="stack-sm" style="flex:1;">' +
      '<h2 class="card-title">' + escapeHtml(game.title) + "</h2>" +
      descHtml +
      includesHtml +
      priceLineHtml +
      '<div class="card-meta mt-auto" style="padding-block-start:0.375rem;">' +
      '<span class="status-ready"><span class="status-dot" aria-hidden="true"></span>Ready to play</span>' +
      "<span>" + game.year + "</span>" +
      "</div>" +
      '<a class="btn btn--surface" style="width:100%;" href="' + window.VITB_WA_URL(game.title) + '" target="_blank" rel="noopener">' +
      '<span>Order on WhatsApp</span>' +
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>' +
      "</a>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  };
})();
