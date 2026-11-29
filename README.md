# VITB Games

Campus-only PC game catalogue and WhatsApp ordering site for VIT Bhopal students, built with plain HTML, CSS, and vanilla JavaScript.

## Adding a Game

1. Open [`assets/js/games.js`](assets/js/games.js).
2. Add a new object to `window.VITB_GAMES` under the matching category (`"latest"`, `"popular"`, `"indie"`, or `"bundles"`):

```js
{
  id: "l-23",
  title: "Game Title",
  category: "latest", // "latest" | "popular" | "indie" | "bundles"
  genre: ["Action", "RPG"],
  year: 2025,
  status: "ready"
}
```

For bundles, also include `bundleCount` and `includes`:

```js
{
  id: "b-22",
  title: "Bundle Name",
  category: "bundles",
  genre: ["Action"],
  year: 2025,
  status: "ready",
  bundleCount: 3,
  includes: ["Game A", "Game B", "Game C"]
}
```

## Updating the WhatsApp Number

Update `window.VITB_WHATSAPP` at the top of `assets/js/games.js` (country code + number, no `+` or spaces).

## Deployment

Deploy directly to Vercel as a static site (`vercel.json` configures clean URLs, trailing slashes, and immutable font caching).
