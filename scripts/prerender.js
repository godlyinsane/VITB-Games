/**
 * Build-time static prerenderer for VITB Games category shelves.
 * Populates #catalog-grid in each /games/<category>/index.html with crawlable
 * HTML cards matching catalog.js default sort order, while preserving all
 * client-side filtering, search, sorting, and modal behaviour.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const gamesSrc = fs.readFileSync(path.join(root, "assets/js/games.js"), "utf8");
const appSrc = fs.readFileSync(path.join(root, "assets/js/app.js"), "utf8");

const sandbox = {
  window: {
    matchMedia: () => ({ matches: false }),
    location: { pathname: "/", hostname: "vitbgames.vercel.app" },
    VITB_WINTER: false
  },
  document: {
    documentElement: {},
    querySelectorAll: () => [],
    querySelector: () => null,
    getElementById: () => null,
    addEventListener: () => {}
  },
  localStorage: { getItem: () => null, setItem: () => {} },
  location: { pathname: "/", hostname: "vitbgames.vercel.app" },
  navigator: {},
  requestAnimationFrame: () => {},
  setTimeout: () => {}
};
sandbox.window.window = sandbox.window;
sandbox.window.document = sandbox.document;
vm.createContext(sandbox);
vm.runInContext(gamesSrc, sandbox);
vm.runInContext(appSrc, sandbox);

const games = sandbox.window.VITB_GAMES;
const renderCard = sandbox.window.VITB_RENDER_CARD;

const categories = [
  "ps-exclusives",
  "latest",
  "popular",
  "indie",
  "bundles"
];

for (const cat of categories) {
  const filePath = path.join(root, "games", cat, "index.html");
  let html = fs.readFileSync(filePath, "utf8");

  let list = games.filter((g) => g.category === cat);
  const sortMatch = html.match(/<select[^>]*id="catalog-sort"[\s\S]*?<option[^>]*value="([^"]+)"[^>]*selected/);
  const defaultSort = sortMatch ? sortMatch[1] : "default";
  if (defaultSort === "year-desc") {
    list = list.slice().sort((a, b) =>
      (b.id === "p-77" || b.id === "l-26") - (a.id === "p-77" || a.id === "l-26") ||
      b.year - a.year ||
      a.title.localeCompare(b.title)
    );
  }

  const rendered = list
    .map((game, idx) => {
      let card = renderCard(game);
      if (idx === 0) {
        card = card.replace('loading="lazy"', 'loading="eager" fetchpriority="high"');
      } else if (idx < 4) {
        card = card.replace('loading="lazy"', 'loading="eager"');
      }
      return card;
    })
    .join("");

  const gridRe = /(<div class="games-grid[^"]*" id="catalog-grid" data-category="[^"]+">)[\s\S]*?(<\/div>\s*<div id="catalog-empty")/;
  if (!gridRe.test(html)) {
    throw new Error("Could not locate #catalog-grid in " + filePath);
  }
  html = html.replace(gridRe, `$1\n${rendered}\n        $2`);
  fs.writeFileSync(filePath, html, "utf8");
  console.log(`Prerendered ${list.length} cards -> games/${cat}/index.html (sort: ${defaultSort})`);
}
