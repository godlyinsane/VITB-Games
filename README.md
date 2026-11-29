<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=28&pause=1000&color=36BCF7&center=true&vCenter=true&width=640&lines=VITB+Games+v2.0;169+Curated+PC+Titles+%26+Bundles;Fast+SSD+Transfers+%E2%80%A2+Zero+Wi-Fi+Wait" alt="VITB Games Typing Header" />

<br />

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Version](https://img.shields.io/badge/Version-2.0-E8441C?style=for-the-badge)
![Catalogue](https://img.shields.io/badge/Titles-169-8C9A84?style=for-the-badge)

<br />

[About](#about) • [Features](#features) • [Architecture](#architecture) • [Quickstart](#quickstart) • [Configuration](#configuration)

</div>

---

## About

**VITB Games** is a zero-dependency, multi-page PC game catalogue and WhatsApp ordering platform built specifically for students at **VIT Bhopal** dealing with throttled hostel Wi-Fi and expensive retail storefronts. Instead of waiting days on 90 GB+ downloads, students browse **169** tested titles and multi-game bundles, inspect details in an instant modal, and order directly via prefilled WhatsApp links for high-speed campus SSD transfers and in-person activation.

---

## Features

| Feature | Technical Implementation |
| :--- | :--- |
| 🎨 **Editorial Design System** | Layered CSS (`@layer reset, tokens, base, components, utilities`) in `assets/css/main.css` with warm `--bone` (`#F3F0E8`) / `--ink` (`#121210`) tokens, `#E8441C` vermilion accent, and automatic + manual dark mode (`#0E0E0D`) persisted in `localStorage`. |
| 🔤 **Zero-CLS Typography** | Self-hosted variable `.woff2` fonts (`Geist`, `Geist Mono`, `Instrument Serif` italic) preloaded in `<head>` with metric-matched fallback `@font-face` overrides. |
| 🖼️ **Procedural Game Covers** | Deterministic 2:3 typographic covers hashed per title via FNV-1a (`window.VITB_HASH_COVER`) across 10 curated palettes with an inline SVG `feTurbulence` grain filter—zero copyrighted cover art. |
| 🔍 **Global Command Palette** | Fuzzy search across all 169 titles (`/`, `Ctrl+F`, or `Cmd/Ctrl+K`) with keyboard navigation (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`), mobile thumb-reach FAB, and wheel/touch scroll locking. |
| 🪟 **Game Detail Modal** | Clicking any catalogue card or search result opens `#game-modal-card` with expanded descriptions, bundle `Includes:` lists, pricing tier, and a prefilled `wa.me` order CTA. |
| ⚡ **FLIP Animated Filtering** | Category pages (`/games/ps-exclusives/`, `/games/latest/`, `/games/popular/`, `/games/indie/`, `/games/bundles/`) support instant search, genre chips, sorting, and FLIP layout transitions via `assets/js/catalog.js`. |
| 📖 **Scroll & Ladder Motion** | `IntersectionObserver`-driven 4-step sticky story, animated pricing ladder count-ups (`Geist Mono` `tabular-nums`), cross-document `@view-transition`, and full `prefers-reduced-motion` support. |
| 📦 **Strict Size Budget** | Total uncompressed JS stays under `40 KB` (`~40.0 KB` across 4 modules) and CSS under `60 KB` (`~34 KB`), with `content-visibility: auto` on grids for fast loads on weak campus 4G. |

---

## Architecture

```mermaid
flowchart LR
  subgraph Data["Static Data Layer"]
    G["assets/js/games.js<br/>169 Entries (5 Categories)<br/>VITB_HASH_COVER + VITB_WA_URL"]
  end

  subgraph UI["Runtime Modules"]
    A["assets/js/app.js<br/>Theme Toggle + Command Palette<br/>Game Detail Modal + Card Renderer"]
    C["assets/js/catalog.js<br/>Genre Chips + Sort + FLIP Filter"]
    H["assets/js/home.js<br/>Hero Rotator + Sticky Story + Ladder"]
  end

  subgraph Views["Clean-URL Pages (Vercel)"]
    P1["/ (index.html)"]
    P2["/games/ (Hub)"]
    P3["/games/{ps-exclusives,latest,popular,indie,bundles}/"]
    P4["/pricing/ & /about/"]
  end

  G --> A
  G --> C
  G --> H
  A --> P1 & P2 & P3 & P4
  H --> P1 & P4
  C --> P3
  A -->|Prefilled Order| WA["https://wa.me/{number}?text=..."]
```

---

## Quickstart

No `npm install`, build step, or bundler is required—every file runs directly as static assets.

### 1. Clone the repository

```bash
git clone https://github.com/godlyinsane/VITB-Games.git
cd VITB-Games
```

### 2. Run locally (Development)

Serve the root directory with any static HTTP server (Python, Node, or VS Code Live Server):

```bash
# Using Python 3
python -m http.server 4173

# Or using Node.js
npx serve . -l 4173
```

Open `http://localhost:4173/` in your browser.

### 3. Deploy (Production)

Deploy directly to **Vercel**—[`vercel.json`](vercel.json) is preconfigured with `cleanUrls: true`, `trailingSlash: true`, and immutable font cache headers:

```bash
npx vercel --prod
```

---

## Configuration

All runtime configuration lives in [`assets/js/games.js`](assets/js/games.js) and [`vercel.json`](vercel.json) (no `.env` file is needed for static hosting):

| Setting / Key | Location | Default Value | Description |
| :--- | :--- | :--- | :--- |
| `window.VITB_WHATSAPP` | `assets/js/games.js` | `"919876543210"` | Target WhatsApp number (country code + digits, no `+` or spaces) used by `VITB_WA_URL()`. |
| `window.VITB_COVER_PALETTE` | `assets/js/games.js` | `10` warm/ink tones | Deterministic background/foreground pairs hashed from each game title. |
| `localStorage["vitb-theme"]` | `assets/js/app.js` | System `prefers-color-scheme` | Stores manual `"light"` or `"dark"` theme preference. |
| `cleanUrls` / `trailingSlash` | `vercel.json` | `true` / `true` | Serves directory `index.html` pages cleanly without `.html` extensions. |
| `Cache-Control` | `vercel.json` | `public, max-age=31536000, immutable` | Applied to `/assets/fonts/(.*)` for instant repeat loads. |

---

<details>
<summary><b>Click to expand: Full Directory Structure</b></summary>

```text
VITB-Games/
├── index.html                        # Home: hero, trust strip, bento grid, sticky story, pricing ladder
├── 404.html                          # Custom themed 404 fallback page
├── manifest.webmanifest              # PWA web app manifest
├── robots.txt                        # Crawler rules & sitemap pointer
├── sitemap.xml                       # XML sitemap for all 9 routes
├── vercel.json                       # Clean URLs & immutable font caching config
├── README.md
├── about/
│   └── index.html                    # Creator note, v2.0 release card, vector graphics, social links
├── pricing/
│   └── index.html                    # Animated pricing ladder, tier cards, native <details> FAQ
├── games/
│   ├── index.html                    # Games Hub with 5 collection entry panels
│   ├── ps-exclusives/index.html      # PS Exclusives (17 titles)
│   ├── latest/index.html             # Latest Releases (25 titles)
│   ├── popular/index.html            # Popular Classics (74 titles)
│   ├── indie/index.html              # Casual & Indie (14 titles)
│   └── bundles/index.html            # Curated Bundles (39 packs)
└── assets/
    ├── css/
    │   └── main.css                  # Layered design tokens, layout, animations, modal & responsive rules
    ├── fonts/
    │   ├── Geist-Variable.woff2      # UI & display variable font
    │   ├── GeistMono-Variable.woff2  # Tabular data, prices, years & eyebrows
    │   └── InstrumentSerif-Italic.woff2 # Editorial italic headline accent
    ├── icons/
    │   └── favicon.svg               # Vector favicon
    └── js/
        ├── games.js                  # 169 curated entries + cover hash + WhatsApp URL builder
        ├── app.js                    # Theme, command palette, game modal, scroll lock, card renderer
        ├── catalog.js                # Category search, genre chips, sorting, FLIP animations
        └── home.js                   # Hero rotator, bento demo, sticky story observer, ladder count-up
```

</details>

<details>
<summary><b>Click to expand: Adding a Game or Bundle to games.js</b></summary>

Entries in [`assets/js/games.js`](assets/js/games.js) use a compact tuple array mapped to `window.VITB_GAMES`:

```js
// Category codes: "s" = ps-exclusives, "l" = latest, "p" = popular, "i" = indie, "b" = bundles
// Genre constants: A=Action, V=Adventure, R=RPG, O=Open World, S=Shooter, F=Fighting,
// T=Strategy, M=Simulation, P=Sports, H=Horror, E=Stealth, C=Racing, U=Survival,
// N=Metroidvania, K=Roguelike, Z=Puzzle, G=Programming, L=Platformer, D=Indie, I=Casual, Y=Co-op, W=Narrative

// Single game:
["l-26", "New Game Title", "l", [A, R], 2026, "Concise one-line description."]

// Bundle (includes bundleCount and included titles array):
["b-40", "New Trilogy", "b", [A, V], 2026, "Short bundle description.", 3, ["Part 1", "Part 2", "Part 3"]]
```

1. Append the tuple to `window.VITB_GAMES` in `assets/js/games.js`.
2. Update the collection count labels in `index.html`, `games/index.html`, and the matching `games/<category>/index.html` file.
3. Bump the `?v=` query parameter on `/assets/js/games.js` if deployed with aggressive caching.

</details>

<details>
<summary><b>Click to expand: Troubleshooting / Common Issues</b></summary>

- **Catalogue shows old games after editing `games.js`**: Increment the `?v=` cache-busting query string on `<script src="/assets/js/games.js?v=...">` in the HTML files or perform a hard reload (`Ctrl+Shift+R`).
- **Clean URLs don't resolve locally**: Avoid opening `index.html` via `file://`—always run a local HTTP server (`python -m http.server 4173`) so root-relative `/assets/...` and `/games/.../` paths resolve properly.
- **Sticky navbar jumps when opening modals**: Ensure `assets/css/main.css` is loaded cleanly (`scrollbar-gutter: stable` on `html`) and background scroll locking is handled by `lockScroll` in `app.js` rather than `overflow: hidden` on `body`.

</details>

---

## Roadmap

- [x] Self-hosted `Geist`, `Geist Mono`, and `Instrument Serif` fonts with zero layout shift
- [x] Five clean-URL catalogue shelves (`169` total entries across PS Exclusives, Latest, Popular, Indie, and Bundles)
- [x] Global command palette (`/`, `Ctrl+F`, `Cmd/Ctrl+K`) + Game Detail Modal
- [x] FLIP-animated genre filtering, sorting, and `₹150 / game` mega-bundle pricing
- [x] Smooth View Transitions light/dark theme toggle and custom geometric About illustrations
- [ ] Optional JSON-driven dynamic count injection on `index.html` and `games/index.html`
- [ ] System requirement badges (minimum RAM / GPU tier) inside the Game Detail Modal

---

## Contributing & License

Contributions, title requests, and compatibility reports are welcome:

1. Fork the repository and create a feature branch (`git checkout -b feat/new-title`).
2. Add or update entries in `assets/js/games.js` and verify counts and JS size (`< 40 KB`).
3. Open a Pull Request describing your changes.

Built for VIT Bhopal students by **NooblyxMad**.

<div align="center">

[⬆ Back to Top](#)

</div>
