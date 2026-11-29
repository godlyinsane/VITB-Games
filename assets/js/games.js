/* VITB Games — Curated Campus Catalogue (121 entries: 17 PS Exclusives, 25 Latest, 32 Popular, 14 Indie, 33 Bundles) */
window.VITB_WHATSAPP = "919876543210";

window.VITB_COVER_PALETTE = [
  { bg: "#D8CFC2", fg: "#121210" }, // Warm Clay
  { bg: "#CBB0A1", fg: "#121210" }, // Muted Terracotta
  { bg: "#BFC5B7", fg: "#121210" }, // Sage Stone
  { bg: "#B8BCC0", fg: "#121210" }, // Warm Slate
  { bg: "#D9C9A8", fg: "#121210" }, // Ochre Sand
  { bg: "#322E29", fg: "#F3F0E8" }, // Espresso Taupe
  { bg: "#2C342B", fg: "#F3F0E8" }, // Deep Olive
  { bg: "#352E32", fg: "#F3F0E8" }, // Charcoal Plum
  { bg: "#463B30", fg: "#F3F0E8" }, // Warm Bronze
  { bg: "#242628", fg: "#F3F0E8" }  // Ink Slate
];

window.VITB_HASH_COVER = function (title) {
  let h = 2166136261;
  for (let i = 0; i < title.length; i++) {
    h ^= title.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return window.VITB_COVER_PALETTE[(h >>> 0) % window.VITB_COVER_PALETTE.length];
};

window.VITB_WA_URL = function (title) {
  const msg = "Hi, I'd like to order " + title;
  return "https://wa.me/" + window.VITB_WHATSAPP + "?text=" + encodeURIComponent(msg);
};

window.VITB_GAMES = [
  /* ---------------- PS EXCLUSIVES (12) ---------------- */
  { id: "ps-01", title: "EA Sports UFC 2", category: "ps-exclusives", genre: ["Fighting", "Sports"], year: 2016, status: "ready" },
  { id: "ps-02", title: "EA Sports UFC 3", category: "ps-exclusives", genre: ["Fighting", "Sports"], year: 2018, status: "ready" },
  { id: "ps-03", title: "EA Sports UFC 4", category: "ps-exclusives", genre: ["Fighting", "Sports"], year: 2020, status: "ready" },
  { id: "ps-04", title: "Undisputed", category: "ps-exclusives", genre: ["Fighting", "Sports"], year: 2024, status: "ready" },
  { id: "ps-05", title: "God of War (2005)", category: "ps-exclusives", genre: ["Action", "Adventure"], year: 2005, status: "ready" },
  { id: "ps-06", title: "God of War II", category: "ps-exclusives", genre: ["Action", "Adventure"], year: 2007, status: "ready" },
  { id: "ps-07", title: "God of War: Chains of Olympus", category: "ps-exclusives", genre: ["Action", "Adventure"], year: 2008, status: "ready" },
  { id: "ps-08", title: "God of War III", category: "ps-exclusives", genre: ["Action", "Adventure"], year: 2010, status: "ready" },
  { id: "ps-09", title: "God of War: Ghost of Sparta", category: "ps-exclusives", genre: ["Action", "Adventure"], year: 2010, status: "ready" },
  { id: "ps-10", title: "God of War: Ascension", category: "ps-exclusives", genre: ["Action", "Adventure"], year: 2013, status: "ready" },
  { id: "ps-11", title: "God of War (2018)", category: "ps-exclusives", genre: ["Action", "Adventure"], year: 2018, status: "ready" },
  { id: "ps-12", title: "God of War Ragnarök", category: "ps-exclusives", genre: ["Action", "Adventure"], year: 2024, status: "ready" },
  { id: "ps-13", title: "Uncharted: Drake's Fortune", category: "ps-exclusives", genre: ["Action", "Adventure"], year: 2007, status: "ready" },
  { id: "ps-14", title: "Uncharted 2: Among Thieves", category: "ps-exclusives", genre: ["Action", "Adventure"], year: 2009, status: "ready" },
  { id: "ps-15", title: "Uncharted 3: Drake's Deception", category: "ps-exclusives", genre: ["Action", "Adventure"], year: 2011, status: "ready" },
  { id: "ps-16", title: "Uncharted: The Nathan Drake Collection", category: "ps-exclusives", genre: ["Action", "Adventure"], year: 2015, status: "ready", bundleCount: 3, includes: ["Uncharted: Drake's Fortune", "Uncharted 2: Among Thieves", "Uncharted 3: Drake's Deception"] },
  { id: "ps-17", title: "Bloodborne", category: "ps-exclusives", genre: ["Action", "RPG"], year: 2015, status: "ready" },

  /* ---------------- LATEST (25) ---------------- */
  { id: "l-01", title: "Forza Horizon 6", category: "latest", genre: ["Racing", "Open World"], year: 2026, status: "ready" },
  { id: "l-02", title: "Assassin's Creed IV: Black Flag – Resynced", category: "latest", genre: ["Action", "Open World"], year: 2026, status: "ready" },
  { id: "l-03", title: "007 First Light", category: "latest", genre: ["Action", "Stealth"], year: 2026, status: "ready" },
  { id: "l-04", title: "Resident Evil: Requiem", category: "latest", genre: ["Horror", "Action"], year: 2026, status: "ready" },
  { id: "l-05", title: "Pragmata", category: "latest", genre: ["Action", "Adventure"], year: 2026, status: "ready" },
  { id: "l-06", title: "Crimson Desert", category: "latest", genre: ["Action", "RPG"], year: 2026, status: "ready" },
  { id: "l-07", title: "WWE 2K26", category: "latest", genre: ["Sports", "Fighting"], year: 2026, status: "ready" },
  { id: "l-08", title: "Assassin's Creed: Shadows", category: "latest", genre: ["Action", "Open World"], year: 2025, status: "ready" },
  { id: "l-09", title: "Black Myth: Wukong", category: "latest", genre: ["Action", "RPG"], year: 2024, status: "ready" },
  { id: "l-10", title: "Borderlands 4", category: "latest", genre: ["Shooter", "RPG"], year: 2025, status: "ready" },
  { id: "l-11", title: "EA Sports F1 25", category: "latest", genre: ["Racing", "Sports"], year: 2025, status: "ready" },
  { id: "l-12", title: "EA Sports FC 26", category: "latest", genre: ["Sports"], year: 2025, status: "ready" },
  { id: "l-13", title: "Mortal Kombat 1", category: "latest", genre: ["Fighting", "Action"], year: 2023, status: "ready" },
  { id: "l-14", title: "Stellar Blade", category: "latest", genre: ["Action", "Adventure"], year: 2025, status: "ready" },
  { id: "l-15", title: "Anno 117: Pax Romana", category: "latest", genre: ["Strategy", "Simulation"], year: 2025, status: "ready" },
  { id: "l-16", title: "Prince of Persia: The Lost Crown", category: "latest", genre: ["Metroidvania", "Action"], year: 2024, status: "ready" },
  { id: "l-17", title: "Madden NFL 26", category: "latest", genre: ["Sports"], year: 2025, status: "ready" },
  { id: "l-18", title: "Atomfall", category: "latest", genre: ["Survival", "Action"], year: 2025, status: "ready" },
  { id: "l-19", title: "Atomic Heart", category: "latest", genre: ["Shooter", "Action"], year: 2023, status: "ready" },
  { id: "l-20", title: "Football Manager 26", category: "latest", genre: ["Sports", "Simulation"], year: 2025, status: "ready" },
  { id: "l-21", title: "Jurassic Park Evolution 2", category: "latest", genre: ["Simulation", "Strategy"], year: 2021, status: "ready" },
  { id: "l-22", title: "Jurassic Park Evolution 3", category: "latest", genre: ["Simulation", "Strategy"], year: 2025, status: "ready" },
  { id: "l-23", title: "Phantom Blade Zero", category: "latest", genre: ["Action", "RPG"], year: 2026, status: "ready" },
  { id: "l-24", title: "Metal Gear Solid Master Collection Vol. 2", category: "latest", genre: ["Stealth", "Action"], year: 2026, status: "ready" },
  { id: "l-25", title: "EA Sports FC 27", category: "latest", genre: ["Sports"], year: 2026, status: "ready" },

  /* ---------------- POPULAR (23) ---------------- */
  { id: "p-01", title: "Dark Souls", category: "popular", genre: ["Action", "RPG"], year: 2018, status: "ready" },
  { id: "p-02", title: "Hogwarts Legacy", category: "popular", genre: ["RPG", "Open World"], year: 2023, status: "ready" },
  { id: "p-03", title: "Baldur's Gate 3", category: "popular", genre: ["RPG", "Strategy"], year: 2023, status: "ready" },
  { id: "p-04", title: "Watch Dogs", category: "popular", genre: ["Open World", "Action"], year: 2014, status: "ready" },
  { id: "p-05", title: "Watch Dogs 2", category: "popular", genre: ["Open World", "Action"], year: 2016, status: "ready" },
  { id: "p-06", title: "Watch Dogs: Legion", category: "popular", genre: ["Open World", "Action"], year: 2020, status: "ready" },
  { id: "p-07", title: "Ghost of Tsushima", category: "popular", genre: ["Action", "Adventure"], year: 2024, status: "ready" },
  { id: "p-08", title: "Sekiro: Shadows Die Twice", category: "popular", genre: ["Action", "RPG"], year: 2019, status: "ready" },
  { id: "p-09", title: "Horizon Forbidden West", category: "popular", genre: ["Action", "Open World"], year: 2024, status: "ready" },
  { id: "p-10", title: "Horizon Zero Dawn", category: "popular", genre: ["Action", "Open World"], year: 2020, status: "ready" },
  { id: "p-11", title: "God of War", category: "popular", genre: ["Action", "Adventure"], year: 2022, status: "ready" },
  { id: "p-12", title: "God of War Ragnarök", category: "popular", genre: ["Action", "Adventure"], year: 2024, status: "ready" },
  { id: "p-13", title: "Red Dead Redemption", category: "popular", genre: ["Open World", "Action"], year: 2024, status: "ready" },
  { id: "p-14", title: "Red Dead Redemption 2", category: "popular", genre: ["Open World", "Adventure"], year: 2019, status: "ready" },
  { id: "p-15", title: "Kingdom Come: Deliverance", category: "popular", genre: ["RPG", "Open World"], year: 2018, status: "ready" },
  { id: "p-16", title: "Kingdom Come: Deliverance 2", category: "popular", genre: ["RPG", "Open World"], year: 2025, status: "ready" },
  { id: "p-17", title: "Hollow Knight", category: "popular", genre: ["Metroidvania", "Action"], year: 2017, status: "ready" },
  { id: "p-18", title: "Hollow Knight: Silksong", category: "popular", genre: ["Metroidvania", "Action"], year: 2025, status: "ready" },
  { id: "p-19", title: "The Last of Us Part I", category: "popular", genre: ["Action", "Adventure"], year: 2023, status: "ready" },
  { id: "p-20", title: "The Last of Us Part II", category: "popular", genre: ["Action", "Adventure"], year: 2025, status: "ready" },
  { id: "p-21", title: "Cyberpunk 2077", category: "popular", genre: ["RPG", "Open World"], year: 2020, status: "ready" },
  { id: "p-22", title: "The Witcher 3: Wild Hunt", category: "popular", genre: ["RPG", "Open World"], year: 2015, status: "ready" },
  { id: "p-23", title: "Forza Horizon 5", category: "popular", genre: ["Racing", "Open World"], year: 2021, status: "ready" },
  { id: "p-24", title: "Forza Horizon 4", category: "popular", genre: ["Racing", "Open World"], year: 2021, status: "ready" },
  { id: "p-25", title: "Jurassic World Evolution", category: "popular", genre: ["Simulation", "Strategy"], year: 2018, status: "ready" },
  { id: "p-26", title: "Metal Gear Solid V: The Phantom Pain", category: "popular", genre: ["Stealth", "Action"], year: 2015, status: "ready" },
  { id: "p-27", title: "Metal Gear Solid Master Collection Vol. 1", category: "popular", genre: ["Stealth", "Action"], year: 2023, status: "ready" },
  { id: "p-28", title: "Halo: The Master Chief Collection", category: "popular", genre: ["Shooter", "Action"], year: 2019, status: "ready" },
  { id: "p-29", title: "Halo Infinite", category: "popular", genre: ["Shooter", "Open World"], year: 2021, status: "ready" },
  { id: "p-30", title: "Tomb Raider", category: "popular", genre: ["Action", "Adventure"], year: 2013, status: "ready" },
  { id: "p-31", title: "Rise of the Tomb Raider", category: "popular", genre: ["Action", "Adventure"], year: 2016, status: "ready" },
  { id: "p-32", title: "Shadow of the Tomb Raider", category: "popular", genre: ["Action", "Adventure"], year: 2018, status: "ready" },

  /* ---------------- CASUAL & INDIE (13) ---------------- */
  { id: "i-01", title: "5D Chess", category: "indie", genre: ["Strategy", "Puzzle"], year: 2020, status: "ready" },
  { id: "i-02", title: "Blasphemous", category: "indie", genre: ["Metroidvania", "Action"], year: 2019, status: "ready" },
  { id: "i-03", title: "Bully", category: "indie", genre: ["Action", "Adventure"], year: 2008, status: "ready" },
  { id: "i-04", title: "Dead Cells", category: "indie", genre: ["Roguelike", "Metroidvania"], year: 2018, status: "ready" },
  { id: "i-05", title: "God of War: Greek Collection", category: "indie", genre: ["Action", "Adventure"], year: 2010, status: "ready" },
  { id: "i-06", title: "Human Resource Machine", category: "indie", genre: ["Puzzle", "Programming"], year: 2015, status: "ready" },
  { id: "i-07", title: "Mario Collection", category: "indie", genre: ["Platformer", "Casual"], year: 2020, status: "ready" },
  { id: "i-08", title: "Megabonk", category: "indie", genre: ["Roguelike", "Action"], year: 2025, status: "ready" },
  { id: "i-09", title: "MHRD", category: "indie", genre: ["Puzzle", "Programming"], year: 2017, status: "ready" },
  { id: "i-10", title: "Phasmophobia", category: "indie", genre: ["Horror", "Co-op"], year: 2020, status: "ready" },
  { id: "i-11", title: "Screeps: World", category: "indie", genre: ["Strategy", "Programming"], year: 2016, status: "ready" },
  { id: "i-12", title: "Shenzhen I/O", category: "indie", genre: ["Puzzle", "Programming"], year: 2016, status: "ready" },
  { id: "i-13", title: "TIS-100", category: "indie", genre: ["Puzzle", "Programming"], year: 2015, status: "ready" },
  { id: "i-14", title: "Blasphemous 2", category: "indie", genre: ["Metroidvania", "Action"], year: 2023, status: "ready" },

  /* ---------------- BUNDLES (21) ---------------- */
  { id: "b-01", title: "Grand Theft Auto Series", category: "bundles", genre: ["Open World", "Action"], year: 2023, status: "ready", bundleCount: 5, includes: ["GTA III", "Vice City", "San Andreas", "GTA IV", "GTA V"] },
  { id: "b-02", title: "Spider-Man Trilogy", category: "bundles", genre: ["Action", "Open World"], year: 2025, status: "ready", bundleCount: 3, includes: ["Spider-Man Remastered", "Miles Morales", "Spider-Man 2"] },
  { id: "b-03", title: "COD Modern Warfare Trilogy", category: "bundles", genre: ["Shooter", "Action"], year: 2023, status: "ready", bundleCount: 3, includes: ["Modern Warfare", "Modern Warfare 2", "Modern Warfare 3"] },
  { id: "b-04", title: "Assassin's Creed Mega Bundle (13 titles)", category: "bundles", genre: ["Action", "Open World"], year: 2025, status: "ready", bundleCount: 13, includes: ["AC I through Mirage", "Origins", "Odyssey", "Valhalla"] },
  { id: "b-05", title: "Red Dead Redemption Duology", category: "bundles", genre: ["Open World", "Adventure"], year: 2024, status: "ready", bundleCount: 2, includes: ["Red Dead Redemption", "Red Dead Redemption 2"] },
  { id: "b-06", title: "God of War Complete Bundle (7)", category: "bundles", genre: ["Action", "Adventure"], year: 2024, status: "ready", bundleCount: 7, includes: ["Greek Saga (5 titles)", "God of War (2018)", "Ragnarök"] },
  { id: "b-07", title: "Elden Ring Trilogy", category: "bundles", genre: ["Action", "RPG"], year: 2025, status: "ready", bundleCount: 3, includes: ["Elden Ring", "Shadow of the Erdtree", "Nightreign"] },
  { id: "b-08", title: "Fallout Bundle", category: "bundles", genre: ["RPG", "Open World"], year: 2024, status: "ready", bundleCount: 4, includes: ["Fallout 3", "New Vegas", "Fallout 4", "Fallout Classic"] },
  { id: "b-09", title: "Final Fantasy Mega Bundle (15+)", category: "bundles", genre: ["RPG", "Adventure"], year: 2025, status: "ready", bundleCount: 15, includes: ["Pixel Remasters", "FF VII Remake & Rebirth", "FF XV", "FF XVI"] },
  { id: "b-10", title: "Need for Speed Mega Bundle (15+)", category: "bundles", genre: ["Racing"], year: 2024, status: "ready", bundleCount: 15, includes: ["Underground 1 & 2", "Most Wanted", "Heat", "Unbound"] },
  { id: "b-11", title: "The Last of Us Duology", category: "bundles", genre: ["Action", "Adventure"], year: 2025, status: "ready", bundleCount: 2, includes: ["The Last of Us Part I", "The Last of Us Part II"] },
  { id: "b-12", title: "Batman Arkham Series", category: "bundles", genre: ["Action", "Stealth"], year: 2015, status: "ready", bundleCount: 4, includes: ["Arkham Asylum", "Arkham City", "Arkham Origins", "Arkham Knight"] },
  { id: "b-13", title: "Horizon Duology", category: "bundles", genre: ["Action", "Open World"], year: 2024, status: "ready", bundleCount: 2, includes: ["Horizon Zero Dawn", "Horizon Forbidden West"] },
  { id: "b-14", title: "DOOM Bundle", category: "bundles", genre: ["Shooter", "Action"], year: 2025, status: "ready", bundleCount: 4, includes: ["DOOM (2016)", "DOOM Eternal", "The Dark Ages", "Classic DOOM"] },
  { id: "b-15", title: "Devil May Cry Bundle", category: "bundles", genre: ["Action"], year: 2020, status: "ready", bundleCount: 5, includes: ["DMC HD Collection (1–3)", "DMC 4 SE", "DMC 5"] },
  { id: "b-16", title: "Persona Bundle", category: "bundles", genre: ["RPG"], year: 2024, status: "ready", bundleCount: 3, includes: ["Persona 3 Reload", "Persona 4 Golden", "Persona 5 Royal"] },
  { id: "b-17", title: "Kingdom Come Deliverance Duology", category: "bundles", genre: ["RPG", "Open World"], year: 2025, status: "ready", bundleCount: 2, includes: ["Kingdom Come: Deliverance", "Kingdom Come: Deliverance 2"] },
  { id: "b-18", title: "Demon Slayer Duology", category: "bundles", genre: ["Fighting", "Action"], year: 2025, status: "ready", bundleCount: 2, includes: ["The Hinokami Chronicles", "The Hinokami Chronicles 2"] },
  { id: "b-19", title: "Hitman Bundle", category: "bundles", genre: ["Stealth", "Action"], year: 2023, status: "ready", bundleCount: 3, includes: ["Hitman Blood Money", "Absolution", "World of Assassination"] },
  { id: "b-20", title: "Hollow Knight Duology", category: "bundles", genre: ["Metroidvania", "Action"], year: 2025, status: "ready", bundleCount: 2, includes: ["Hollow Knight", "Hollow Knight: Silksong"] },
  { id: "b-21", title: "Toby Fox Games (Undertale + Deltarune)", category: "bundles", genre: ["RPG", "Indie"], year: 2025, status: "ready", bundleCount: 2, includes: ["Undertale", "Deltarune"] },
  { id: "b-22", title: "The Witcher Trilogy", category: "bundles", genre: ["RPG", "Open World"], year: 2015, status: "ready", bundleCount: 3, includes: ["The Witcher", "The Witcher 2", "The Witcher 3 Complete"] },
  { id: "b-23", title: "Resident Evil Collection", category: "bundles", genre: ["Horror", "Action"], year: 2026, status: "ready", bundleCount: 5, includes: ["RE2 Remake", "RE3 Remake", "RE4 Remake", "RE Village", "RE Requiem"] },
  { id: "b-24", title: "Dark Souls Trilogy", category: "bundles", genre: ["Action", "RPG"], year: 2018, status: "ready", bundleCount: 3, includes: ["Dark Souls Remastered", "Dark Souls II", "Dark Souls III"] },
  { id: "b-25", title: "Blasphemous Duology", category: "bundles", genre: ["Metroidvania", "Action"], year: 2023, status: "ready", bundleCount: 2, includes: ["Blasphemous", "Blasphemous 2"] },
  { id: "b-26", title: "Metal Gear Solid Collection", category: "bundles", genre: ["Stealth", "Action"], year: 2026, status: "ready", bundleCount: 3, includes: ["Master Collection Vol. 1", "Master Collection Vol. 2", "MGSV: The Phantom Pain"] },
  { id: "b-27", title: "Jurassic Evolution Trilogy", category: "bundles", genre: ["Simulation", "Strategy"], year: 2025, status: "ready", bundleCount: 3, includes: ["Jurassic World Evolution", "Evolution 2", "Evolution 3"] },
  { id: "b-28", title: "Forza Horizon Duology", category: "bundles", genre: ["Racing", "Open World"], year: 2026, status: "ready", bundleCount: 2, includes: ["Forza Horizon 5", "Forza Horizon 6"] },
  { id: "b-29", title: "Halo Complete Bundle", category: "bundles", genre: ["Shooter", "Action"], year: 2021, status: "ready", bundleCount: 7, includes: ["Halo MCC (Reach, CE, 2, 3, ODST, 4)", "Halo Infinite"] },
  { id: "b-30", title: "Tomb Raider Survivor Trilogy", category: "bundles", genre: ["Action", "Adventure"], year: 2018, status: "ready", bundleCount: 3, includes: ["Tomb Raider", "Rise of the Tomb Raider", "Shadow of the Tomb Raider"] },
  { id: "b-31", title: "Watch Dogs Trilogy", category: "bundles", genre: ["Open World", "Action"], year: 2020, status: "ready", bundleCount: 3, includes: ["Watch Dogs", "Watch Dogs 2", "Watch Dogs: Legion"] },
  { id: "b-32", title: "UFC Bundle", category: "bundles", genre: ["Fighting", "Sports"], year: 2020, status: "ready", bundleCount: 3, includes: ["EA Sports UFC 2", "EA Sports UFC 3", "EA Sports UFC 4"] },
  { id: "b-33", title: "Uncharted: The Nathan Drake Collection", category: "bundles", genre: ["Action", "Adventure"], year: 2015, status: "ready", bundleCount: 3, includes: ["Uncharted: Drake's Fortune", "Uncharted 2: Among Thieves", "Uncharted 3: Drake's Deception"] }
];
