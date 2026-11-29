/* VITB Games — Category Catalogue, FLIP Filtering & Empty State */
(function () {
  "use strict";

  const grid = document.getElementById("catalog-grid");
  if (!grid || !window.VITB_GAMES) return;

  const category = grid.dataset.category || "latest";
  const searchInput = document.getElementById("catalog-search");
  const sortSelect = document.getElementById("catalog-sort");
  const chipsWrap = document.getElementById("catalog-chips");
  const countEl = document.getElementById("catalog-count");
  const emptyEl = document.getElementById("catalog-empty");
  const emptyReqBtn = document.getElementById("catalog-request-btn");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const baseGames = window.VITB_GAMES.filter((g) => g.category === category);
  let activeGenre = "All";

  /* Build unique genre chips */
  if (chipsWrap) {
    const genres = ["All"];
    baseGames.forEach((g) => {
      g.genre.forEach((gen) => {
        if (!genres.includes(gen)) genres.push(gen);
      });
    });

    chipsWrap.innerHTML = genres
      .map(
        (gen) =>
          '<button type="button" class="filter-chip" data-genre="' +
          window.VITB_ESCAPE(gen) +
          '" aria-pressed="' +
          (gen === "All" ? "true" : "false") +
          '">' +
          window.VITB_ESCAPE(gen) +
          "</button>"
      )
      .join("");

    chipsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-genre]");
      if (!btn) return;
      activeGenre = btn.dataset.genre;
      chipsWrap.querySelectorAll("[data-genre]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      update(true);
    });
  }

  function getFiltered() {
    const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const sort = sortSelect ? sortSelect.value : "default";

    let list = baseGames.filter((g) => {
      const genreOk = activeGenre === "All" || g.genre.includes(activeGenre);
      if (!genreOk) return false;
      if (!q) return true;
      const hay = (g.title + " " + g.genre.join(" ") + " " + (g.desc || "") + " " + (g.includes ? g.includes.join(" ") : "")).toLowerCase();
      return hay.includes(q);
    });

    if (sort === "title-asc") {
      list = list.slice().sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "year-desc") {
      list = list.slice().sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
    } else if (sort === "year-asc") {
      list = list.slice().sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
    }
    return list;
  }

  function update(animateFlip) {
    const list = getFiltered();

    /* FLIP: First */
    const firstRects = new Map();
    if (animateFlip && !reducedMotion) {
      grid.querySelectorAll(".game-card-slot[data-id]").forEach((el) => {
        firstRects.set(el.dataset.id, el.getBoundingClientRect());
      });
    }

    if (countEl) {
      countEl.textContent = list.length + (list.length === 1 ? " title" : " titles");
    }

    if (list.length === 0) {
      grid.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      if (emptyReqBtn) {
        const q = (searchInput ? searchInput.value : "").trim();
        emptyReqBtn.href = window.VITB_WA_URL(q || "a custom game");
      }
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    grid.innerHTML = list.map(window.VITB_RENDER_CARD).join("");

    /* FLIP: Last, Invert, Play */
    if (animateFlip && !reducedMotion && firstRects.size > 0) {
      grid.querySelectorAll(".game-card-slot[data-id]").forEach((el) => {
        const prev = firstRects.get(el.dataset.id);
        if (!prev) return;
        const next = el.getBoundingClientRect();
        const dx = prev.left - next.left;
        const dy = prev.top - next.top;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        el.style.transform = "translate(" + dx + "px," + dy + "px)";
        el.style.transition = "transform 0s";
        requestAnimationFrame(() => {
          el.style.transition = "transform 360ms cubic-bezier(0.16, 1, 0.3, 1)";
          el.style.transform = "";
        });
      });
    }
  }

  if (searchInput) searchInput.addEventListener("input", () => update(true));
  if (sortSelect) sortSelect.addEventListener("change", () => update(true));

  /* Initial render */
  update(false);
})();
