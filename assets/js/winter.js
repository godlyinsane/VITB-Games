(function () {
  "use strict";
  const START = Date.parse("2026-12-25T00:00:00+05:30");
  const END = Date.parse("2027-01-02T00:00:00+05:30");
  const q = new URLSearchParams(location.search);
  const forcePre = q.get("winter") === "pre";
  const preview = !forcePre && (q.get("winter") === "1" || location.hostname === "localhost" || location.hostname === "127.0.0.1");
  const forceOff = q.get("winter") === "0";
  const now = Date.now();
  const inWindow = now >= START && now < END;
  const active = !forceOff && (preview || inWindow);
  const isHome = location.pathname === "/" || location.pathname === "/index.html";
  const preSale = !forceOff && !active && (forcePre || (now < START && isHome));

  window.VITB_WINTER = active;
  window.VITB_SALE = function (txt) {
    return active ? String(txt).replace(/₹(\d+)/g, (_, n) => '<s class="price-old">₹' + n + '</s> <span class="price-sale">₹' + Math.round(n * 0.85) + "</span>") : txt;
  };

  if (!preview && !forceOff) {
    if (now < START && START - now < 86400000 * 7) {
      setTimeout(() => location.reload(), START - now + 200);
    } else if (now >= START && now < END && END - now < 86400000 * 9) {
      setTimeout(() => location.reload(), END - now + 200);
    }
  }

  const pad = (n) => String(n).padStart(2, "0");

  // Pre-sale teaser ribbon on live main page before Dec 25 12:00 AM IST
  if (preSale) {
    const header = document.querySelector(".site-header");
    if (header) {
      const bar = document.createElement("div");
      bar.className = "winter-banner";
      bar.innerHTML =
        '<div class="container winter-banner-inner">' +
        '<div class="winter-banner-main">' +
        '<span class="winter-badge">CHRISTMAS &amp; NEW YEAR SALE</span>' +
        "<span><strong>15% OFF Everything</strong> · Up to <strong>50% OFF</strong> selected titles on demand</span>" +
        "</div>" +
        '<span class="winter-banner-timer"></span>' +
        "</div>";
      header.insertAdjacentElement("afterend", bar);
      const timerEl = bar.querySelector(".winter-banner-timer");
      const updatePre = () => {
        const diff = Math.max(0, START - Date.now());
        if (diff === 0 && !forcePre) { location.reload(); return; }
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        timerEl.textContent = `Winter sale starts in: ${d > 0 ? d + "d " : ""}${pad(h)}h ${pad(m)}m ${pad(s)}s`;
      };
      updatePre();
      setInterval(updatePre, 1000);
    }
    return;
  }

  if (!active) return;

  document.documentElement.classList.add("theme-winter");

  const ICO_TREE =
    '<svg class="winter-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<polygon points="12,2 6,10 9.5,10 4.5,17 19.5,17 14.5,10 18,10" fill="#2ecc71"/>' +
    '<rect x="10.5" y="17" width="3" height="4" rx="0.6" fill="#a66b38"/>' +
    '<circle cx="12" cy="2.3" r="1.2" fill="#ffd86b"/>' +
    "</svg>";

  const ICO_BELL =
    '<svg class="winter-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="M12 3a6 6 0 0 0-6 6c0 4.2-1.8 6-2.5 6.8h17C19.8 15 18 13.2 18 9a6 6 0 0 0-6-6Z" fill="#f5c451"/>' +
    '<circle cx="12" cy="18.2" r="2" fill="#d98a1e"/>' +
    "</svg>";

  // 1. Bigger festive Christmas & Winter Sale banner below sticky header (clean text, live time-left countdown)
  const header = document.querySelector(".site-header");
  if (header) {
    const bar = document.createElement("div");
    bar.className = "winter-banner";
    bar.innerHTML =
      '<div class="container winter-banner-inner">' +
      '<div class="winter-banner-main">' +
      '<span class="winter-badge">CHRISTMAS &amp; NEW YEAR SALE</span>' +
      "<span><strong>15% OFF Everything</strong> · Up to <strong>50% OFF</strong> selected titles on demand</span>" +
      "</div>" +
      '<span class="winter-banner-timer"></span>' +
      "</div>";
    header.insertAdjacentElement("afterend", bar);
    const timerEl = bar.querySelector(".winter-banner-timer");
    const updateTimer = () => {
      const diff = Math.max(0, END - Date.now());
      if (diff === 0 && !preview) { location.reload(); return; }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      timerEl.textContent = `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s left · Ends Jan 2, 12:00 AM`;
    };
    updateTimer();
    setInterval(updateTimer, 1000);
  }

  // 2. Hanging Christmas Bells & Trees SVG Assets in the Website Corners
  const corners = [
    {
      cls: "winter-corner winter-corner--tl",
      svg:
        '<svg viewBox="0 0 180 170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M0 0 C55 26 115 24 172 6" stroke="#1e6b3a" stroke-width="14" stroke-linecap="round"/>' +
        '<path d="M12 8 Q55 34 95 26 T166 10" stroke="#2f9e53" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="48" cy="24" r="5" fill="#e8441c"/><circle cx="118" cy="22" r="5" fill="#f5c451"/><circle cx="146" cy="14" r="4.5" fill="#e8441c"/>' +
        '<line x1="56" y1="24" x2="52" y2="54" stroke="#f5c451" stroke-width="2.5"/>' +
        '<g transform="translate(52,56) rotate(-14)">' +
        '<path d="M0 0 C-18 4 -24 22 -28 42 L-34 50 L34 50 L28 42 C24 22 18 4 0 0Z" fill="url(#gBell1)"/>' +
        '<ellipse cx="0" cy="50" rx="34" ry="6" fill="#d9921e"/>' +
        '<circle cx="0" cy="56" r="7" fill="#ffe184"/>' +
        "</g>" +
        '<line x1="102" y1="24" x2="108" y2="48" stroke="#f5c451" stroke-width="2.5"/>' +
        '<g transform="translate(108,50) rotate(16)">' +
        '<path d="M0 0 C-15 3 -20 18 -23 35 L-28 42 L28 42 L23 35 C20 18 15 3 0 0Z" fill="url(#gBell1)"/>' +
        '<ellipse cx="0" cy="42" rx="28" ry="5" fill="#d9921e"/>' +
        '<circle cx="0" cy="47" r="6" fill="#ffe184"/>' +
        "</g>" +
        '<path d="M78 24 C60 12 48 24 66 34 C50 40 62 52 78 36 C94 52 106 40 90 34 C108 24 96 12 78 24Z" fill="#e03131"/>' +
        '<circle cx="78" cy="30" r="6.5" fill="#ff6b6b"/>' +
        '<defs><linearGradient id="gBell1" x1="-30" y1="0" x2="30" y2="50" gradientUnits="userSpaceOnUse"><stop stop-color="#ffe78c"/><stop offset="0.55" stop-color="#f2b632"/><stop offset="1" stop-color="#b8740e"/></linearGradient></defs>' +
        "</svg>"
    },
    {
      cls: "winter-corner winter-corner--tr",
      svg:
        '<svg viewBox="0 0 170 165" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M170 0 C115 26 55 24 6 8" stroke="#1e6b3a" stroke-width="14" stroke-linecap="round"/>' +
        '<path d="M158 8 Q115 34 75 26 T10 12" stroke="#2f9e53" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="122" cy="24" r="5" fill="#e8441c"/><circle cx="52" cy="22" r="5" fill="#f5c451"/><circle cx="28" cy="15" r="4.5" fill="#96dcff"/>' +
        '<line x1="112" y1="24" x2="116" y2="56" stroke="#f5c451" stroke-width="2.5"/>' +
        '<g transform="translate(116,58) rotate(12)">' +
        '<path d="M0 0 C-18 4 -24 22 -28 42 L-34 50 L34 50 L28 42 C24 22 18 4 0 0Z" fill="url(#gBell2)"/>' +
        '<ellipse cx="0" cy="50" rx="34" ry="6" fill="#d9921e"/>' +
        '<circle cx="0" cy="56" r="7" fill="#ffe184"/>' +
        "</g>" +
        '<line x1="64" y1="24" x2="62" y2="62" stroke="#96dcff" stroke-width="2"/>' +
        '<circle cx="62" cy="80" r="18" fill="url(#gBauble)"/>' +
        '<rect x="57" y="59" width="10" height="6" rx="1.5" fill="#f5c451"/>' +
        '<path d="M112 24 C96 14 86 24 102 33 C88 38 98 48 112 35 C126 48 136 38 122 33 C138 24 128 14 112 24Z" fill="#e03131"/>' +
        '<circle cx="112" cy="29" r="5.5" fill="#ff6b6b"/>' +
        '<defs><linearGradient id="gBell2" x1="-30" y1="0" x2="30" y2="50" gradientUnits="userSpaceOnUse"><stop stop-color="#ffe78c"/><stop offset="0.55" stop-color="#f2b632"/><stop offset="1" stop-color="#b8740e"/></linearGradient>' +
        '<radialGradient id="gBauble" cx="0.35" cy="0.3" r="0.7"><stop stop-color="#ff8a7a"/><stop offset="0.6" stop-color="#d63031"/><stop offset="1" stop-color="#7a1212"/></radialGradient></defs>' +
        "</svg>"
    },
    {
      cls: "winter-corner winter-corner--br",
      svg:
        '<svg viewBox="0 0 150 185" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="67" y="152" width="16" height="28" rx="3" fill="#7c4a21"/>' +
        '<polygon points="75,44 26,112 124,112" fill="#175932"/>' +
        '<polygon points="75,78 16,154 134,154" fill="#1b6b3b"/>' +
        '<polygon points="75,18 36,78 114,78" fill="#238248"/>' +
        '<path d="M52 62 Q75 72 98 58 M40 96 Q75 110 112 94 M28 134 Q75 150 124 132" stroke="#f5c451" stroke-width="2.6" stroke-dasharray="3 4" stroke-linecap="round"/>' +
        '<polygon points="75,4 79,14 90,14 81,20 84,30 75,24 66,30 69,20 60,14 71,14" fill="#ffe17d"/>' +
        '<circle cx="64" cy="54" r="4.5" fill="#e8441c"/><circle cx="88" cy="64" r="4" fill="#96dcff"/>' +
        '<circle cx="52" cy="96" r="5" fill="#f5c451"/><circle cx="96" cy="98" r="4.8" fill="#e8441c"/>' +
        '<circle cx="42" cy="136" r="5.2" fill="#96dcff"/><circle cx="76" cy="128" r="5" fill="#e8441c"/><circle cx="108" cy="138" r="5" fill="#f5c451"/>' +
        "</svg>"
    },
    {
      cls: "winter-corner winter-corner--bl",
      svg:
        '<svg viewBox="0 0 130 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="57" y="132" width="14" height="24" rx="2.5" fill="#7c4a21"/>' +
        '<polygon points="64,38 22,98 106,98" fill="#175932"/>' +
        '<polygon points="64,68 14,134 114,134" fill="#1b6b3b"/>' +
        '<polygon points="64,16 32,68 96,68" fill="#238248"/>' +
        '<polygon points="64,4 67.5,12.5 76.5,12.5 69.5,17.5 72,26 64,21 56,26 58.5,17.5 51.5,12.5 60.5,12.5" fill="#ffe17d"/>' +
        '<circle cx="54" cy="50" r="4" fill="#e8441c"/><circle cx="74" cy="56" r="3.8" fill="#96dcff"/>' +
        '<circle cx="44" cy="86" r="4.5" fill="#f5c451"/><circle cx="84" cy="90" r="4.2" fill="#e8441c"/>' +
        '<circle cx="36" cy="120" r="4.6" fill="#96dcff"/><circle cx="66" cy="114" r="4.5" fill="#e8441c"/><circle cx="92" cy="122" r="4.5" fill="#f5c451"/>' +
        "</svg>"
    }
  ];
  corners.forEach((c) => {
    const wrap = document.createElement("div");
    wrap.className = c.cls;
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML = c.svg;
    document.body.appendChild(wrap);
  });

  // 3. Clean festive text accents on Shelf Headers and Footer (no icons/emotes on top bars)
  const pageHeader = document.querySelector("main > section:first-child .eyebrow");
  if (pageHeader && !pageHeader.closest(".hero")) {
    const tag = document.createElement("span");
    tag.className = "winter-shelf-pill";
    tag.textContent = "15% OFF Winter Sale · Up to 50% OFF on demand";
    pageHeader.insertAdjacentElement("afterend", tag);
  }

  const footerInner = document.querySelector(".footer-inner p");
  if (footerInner) {
    footerInner.innerHTML = "Happy Holidays from VITB Games · Winter Sale ends Jan 2, 12:00 AM";
  }

  // 4. Apply strikethrough original + 15% off prices on Homepage & Pricing page
  document.querySelectorAll(".bento-tile .card-meta, .ladder-row").forEach((row) => {
    const last = row.lastElementChild;
    if (!last || last.querySelector(".price-old")) return;
    const m = last.textContent.match(/₹(\d+)/);
    if (!m) return;
    const orig = Number(m[1]);
    const sale = Math.round(orig * 0.85);
    const prefix = last.textContent.slice(0, m.index);
    const suffix = last.textContent.slice(m.index + m[0].length);
    last.innerHTML =
      prefix +
      '<s class="price-old">₹' + orig + '</s> <span class="price-sale">₹' + sale + "</span>" +
      suffix;
    if (last.hasAttribute("data-count-to")) last.removeAttribute("data-count-to");
  });

  document.querySelectorAll(".hub-grid .bento-tile .bento-numeral").forEach((el) => {
    const m = el.textContent.match(/₹(\d+)/);
    if (!m) return;
    const orig = Number(m[1]);
    const sale = Math.round(orig * 0.85);
    el.innerHTML = '<s class="price-old" style="font-size:0.5em;vertical-align:middle;">₹' + orig + '</s> ₹' + sale;
  });

  const pricingSub = document.querySelector("main .section .stack-lg > div:first-child p:last-child");
  if (pricingSub && location.pathname.includes("/pricing")) {
    const note = document.createElement("p");
    note.className = "winter-demand-note";
    note.innerHTML = ICO_TREE + " Christmas &amp; Winter Sale active: 15% off all tiers automatically + " + ICO_BELL + " up to 50% off selected titles on demand via WhatsApp.";
    pricingSub.insertAdjacentElement("afterend", note);
  }

  // 5. Lightweight snowfall canvas
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cvs = document.createElement("canvas");
  cvs.className = "winter-snow";
  cvs.setAttribute("aria-hidden", "true");
  document.body.appendChild(cvs);
  const ctx = cvs.getContext("2d");
  let w = (cvs.width = window.innerWidth);
  let h = (cvs.height = window.innerHeight);
  window.addEventListener("resize", () => {
    w = cvs.width = window.innerWidth;
    h = cvs.height = window.innerHeight;
  }, { passive: true });
  const flakes = Array.from({ length: 58 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2.8 + 1.6,
    vy: Math.random() * 0.75 + 0.35,
    vx: Math.random() * 0.5 - 0.25,
    a: Math.random() * 0.35 + 0.55
  }));
  (function tick() {
    ctx.clearRect(0, 0, w, h);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    ctx.lineWidth = isLight ? 0.8 : 0.45;
    ctx.strokeStyle = isLight ? "rgba(15, 25, 38, 0.42)" : "rgba(8, 14, 22, 0.35)";
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.y * 0.014) * 0.28;
      if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
      if (f.x > w + 6) f.x = -6;
      if (f.x < -6) f.x = w + 6;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.283);
      ctx.fillStyle = isLight ? `rgba(255,255,255,${Math.min(0.96, f.a + 0.18)})` : `rgba(248,252,255,${f.a})`;
      ctx.fill();
      ctx.stroke();
    }
    requestAnimationFrame(tick);
  })();
})();
