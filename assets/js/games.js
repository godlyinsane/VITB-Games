/* VITB Games — Curated Campus Catalogue (123 entries) */
window.VITB_WHATSAPP = "919876543210";

window.VITB_COVER_PALETTE = [
  { bg: "#D8CFC2", fg: "#121210" },
  { bg: "#CBB0A1", fg: "#121210" },
  { bg: "#BFC5B7", fg: "#121210" },
  { bg: "#B8BCC0", fg: "#121210" },
  { bg: "#D9C9A8", fg: "#121210" },
  { bg: "#322E29", fg: "#F3F0E8" },
  { bg: "#2C342B", fg: "#F3F0E8" },
  { bg: "#352E32", fg: "#F3F0E8" },
  { bg: "#463B30", fg: "#F3F0E8" },
  { bg: "#242628", fg: "#F3F0E8" }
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
  return "https://wa.me/" + window.VITB_WHATSAPP + "?text=" + encodeURIComponent("Hi, I'd like to order " + title);
};

// [id, title, category, genre[], year, desc, bundleCount?, includes[]?]
window.VITB_GAMES = [
  /* PS EXCLUSIVES (17) */
  ["ps-01", "EA Sports UFC 2", "ps-exclusives", ["Fighting", "Sports"], 2016, "Knockout-focused MMA with deep career and custom fighters."],
  ["ps-02", "EA Sports UFC 3", "ps-exclusives", ["Fighting", "Sports"], 2018, "Fluid striking and G.O.A.T. career mode inside the Octagon."],
  ["ps-03", "EA Sports UFC 4", "ps-exclusives", ["Fighting", "Sports"], 2020, "Backyard brawls, Kumite arenas, and streamlined grappling."],
  ["ps-04", "Undisputed", "ps-exclusives", ["Fighting", "Sports"], 2024, "Authentic pro boxing sim with 70+ licensed fighters."],
  ["ps-05", "God of War (2005)", "ps-exclusives", ["Action", "Adventure"], 2005, "Kratos’s original vengeance quest across ancient Greece."],
  ["ps-06", "God of War II", "ps-exclusives", ["Action", "Adventure"], 2007, "Titanic boss battles and brutal Blades of Athena combat."],
  ["ps-07", "God of War: Chains of Olympus", "ps-exclusives", ["Action", "Adventure"], 2008, "Prequel chapter set during Kratos’s years serving the gods."],
  ["ps-08", "God of War III", "ps-exclusives", ["Action", "Adventure"], 2010, "The explosive siege of Mount Olympus and Zeus."],
  ["ps-09", "God of War: Ghost of Sparta", "ps-exclusives", ["Action", "Adventure"], 2010, "Uncovers Kratos’s past and his search for Deimos."],
  ["ps-10", "God of War: Ascension", "ps-exclusives", ["Action", "Adventure"], 2013, "Origin story breaking the Furies’ blood oath."],
  ["ps-11", "God of War (2018)", "ps-exclusives", ["Action", "Adventure"], 2018, "Norse reinvention following Kratos and Atreus across Midgard."],
  ["ps-12", "God of War Ragnarök", "ps-exclusives", ["Action", "Adventure"], 2024, "Fimbulwinter’s end and the battle across all Nine Realms."],
  ["ps-13", "Uncharted: Drake's Fortune", "ps-exclusives", ["Action", "Adventure"], 2007, "Nathan Drake’s first treasure hunt for El Dorado."],
  ["ps-14", "Uncharted 2: Among Thieves", "ps-exclusives", ["Action", "Adventure"], 2009, "Train-wreck set pieces and the hunt for Shambhala."],
  ["ps-15", "Uncharted 3: Drake's Deception", "ps-exclusives", ["Action", "Adventure"], 2011, "Desert survival and the lost city of Ubar."],
  ["ps-16", "Uncharted: The Nathan Drake Collection", "ps-exclusives", ["Action", "Adventure"], 2015, "All three classic Nathan Drake adventures in one pack.", 3, ["Uncharted: Drake's Fortune", "Uncharted 2: Among Thieves", "Uncharted 3: Drake's Deception"]],
  ["ps-17", "Bloodborne", "ps-exclusives", ["Action", "RPG"], 2015, "Gothic trick-weapon combat through cursed Yharnam."],

  /* LATEST (25) */
  ["l-01", "Forza Horizon 6", "latest", ["Racing", "Open World"], 2026, "Next-gen open-world Horizon Festival racing."],
  ["l-02", "Assassin's Creed IV: Black Flag – Resynced", "latest", ["Action", "Open World"], 2026, "Modernized Caribbean piracy, naval battles, and stealth."],
  ["l-03", "007 First Light", "latest", ["Action", "Stealth"], 2026, "James Bond origin story with espionage and gadgets."],
  ["l-04", "Resident Evil: Requiem", "latest", ["Horror", "Action"], 2026, "Dual-perspective survival horror with Grace and Leon."],
  ["l-05", "Pragmata", "latest", ["Action", "Adventure"], 2026, "Sci-fi lunar action-adventure from Capcom."],
  ["l-06", "Crimson Desert", "latest", ["Action", "RPG"], 2026, "Cinematic open-world mercenary epic across Pywel."],
  ["l-07", "WWE 2K26", "latest", ["Sports", "Fighting"], 2026, "Updated WWE roster, Showcase, and Universe modes."],
  ["l-08", "Assassin's Creed: Shadows", "latest", ["Action", "Open World"], 2025, "Feudal Japan stealth and samurai combat as Naoe and Yasuke."],
  ["l-09", "Black Myth: Wukong", "latest", ["Action", "RPG"], 2024, "Mythological boss-rush action rooted in Journey to the West."],
  ["l-10", "Borderlands 4", "latest", ["Shooter", "RPG"], 2025, "Co-op looter-shooter mayhem on a brand-new planet."],
  ["l-11", "EA Sports F1 25", "latest", ["Racing", "Sports"], 2025, "Official 2025 Formula 1 grid, career, and handling."],
  ["l-12", "EA Sports FC 26", "latest", ["Sports"], 2025, "2025–26 football season with Career and Kick-Off modes."],
  ["l-13", "Mortal Kombat 1", "latest", ["Fighting", "Action"], 2023, "Reborn MK universe featuring Kameo fighter assists."],
  ["l-14", "Stellar Blade", "latest", ["Action", "Adventure"], 2025, "Fast parry-driven sci-fi action on ruined Earth."],
  ["l-15", "Anno 117: Pax Romana", "latest", ["Strategy", "Simulation"], 2025, "Build and govern provinces across the Roman Empire."],
  ["l-16", "Prince of Persia: The Lost Crown", "latest", ["Metroidvania", "Action"], 2024, "Acrobatic 2.5D Metroidvania with time-bending powers."],
  ["l-17", "Madden NFL 26", "latest", ["Sports"], 2025, "Gridiron franchise and Superstar mode for 2025."],
  ["l-18", "Atomfall", "latest", ["Survival", "Action"], 2025, "British countryside survival mystery in a quarantine zone."],
  ["l-19", "Atomic Heart", "latest", ["Shooter", "Action"], 2023, "Retro-futuristic Soviet facility FPS with glove abilities."],
  ["l-20", "Football Manager 26", "latest", ["Sports", "Simulation"], 2025, "Deep tactical football management on a new engine."],
  ["l-21", "Jurassic Park Evolution 2", "latest", ["Simulation", "Strategy"], 2021, "Design dinosaur parks and manage Chaos Theory scenarios."],
  ["l-22", "Jurassic Park Evolution 3", "latest", ["Simulation", "Strategy"], 2025, "Expanded prehistoric park builder with new species."],
  ["l-23", "Phantom Blade Zero", "latest", ["Action", "RPG"], 2026, "High-speed kung-fu punk action-RPG."],
  ["l-24", "Metal Gear Solid Master Collection Vol. 2", "latest", ["Stealth", "Action"], 2026, "Classic stealth-action entries remastered for modern PCs."],
  ["l-25", "EA Sports FC 27", "latest", ["Sports"], 2026, "Latest 2026–27 football rosters, tactics, and Career."],

  /* POPULAR (32) */
  ["p-01", "Dark Souls", "popular", ["Action", "RPG"], 2018, "The punishing dark-fantasy classic that defined a genre."],
  ["p-02", "Hogwarts Legacy", "popular", ["RPG", "Open World"], 2023, "Explore 1800s Hogwarts, cast spells, and brew potions."],
  ["p-03", "Baldur's Gate 3", "popular", ["RPG", "Strategy"], 2023, "Deep D&D turn-based RPG with branching story choices."],
  ["p-04", "Watch Dogs", "popular", ["Open World", "Action"], 2014, "Hack Chicago’s ctOS grid as vigilante Aiden Pearce."],
  ["p-05", "Watch Dogs 2", "popular", ["Open World", "Action"], 2016, "Sunny San Francisco hacking sandbox with DedSec."],
  ["p-06", "Watch Dogs: Legion", "popular", ["Open World", "Action"], 2020, "Recruit and play as anyone across near-future London."],
  ["p-07", "Ghost of Tsushima", "popular", ["Action", "Adventure"], 2024, "Samurai stealth and swordplay on 13th-century Tsushima."],
  ["p-08", "Sekiro: Shadows Die Twice", "popular", ["Action", "RPG"], 2019, "Precision katana parrying in Sengoku-era Japan."],
  ["p-09", "Horizon Forbidden West", "popular", ["Action", "Open World"], 2024, "Aloy’s journey west battling colossal machines."],
  ["p-10", "Horizon Zero Dawn", "popular", ["Action", "Open World"], 2020, "Hunt robotic wildlife in a lush post-apocalyptic world."],
  ["p-11", "God of War", "popular", ["Action", "Adventure"], 2022, "Leviathan Axe combat and father-son Norse odyssey."],
  ["p-12", "God of War Ragnarök", "popular", ["Action", "Adventure"], 2024, "Epic conclusion to the Norse saga with Valhalla DLC."],
  ["p-13", "Red Dead Redemption", "popular", ["Open World", "Action"], 2024, "John Marston’s frontier hunt plus Undead Nightmare."],
  ["p-14", "Red Dead Redemption 2", "popular", ["Open World", "Adventure"], 2019, "Arthur Morgan’s sprawling 1899 outlaw epic."],
  ["p-15", "Kingdom Come: Deliverance", "popular", ["RPG", "Open World"], 2018, "Grounded medieval Bohemia RPG with realistic swordplay."],
  ["p-16", "Kingdom Come: Deliverance 2", "popular", ["RPG", "Open World"], 2025, "Henry’s larger, sharper medieval sequel."],
  ["p-17", "Hollow Knight", "popular", ["Metroidvania", "Action"], 2017, "Hand-drawn underground kingdom full of bosses and secrets."],
  ["p-18", "Hollow Knight: Silksong", "popular", ["Metroidvania", "Action"], 2025, "Hornet’s acrobatic ascent through a haunted kingdom."],
  ["p-19", "The Last of Us Part I", "popular", ["Action", "Adventure"], 2023, "Joel and Ellie’s gritty cross-country survival story."],
  ["p-20", "The Last of Us Part II", "popular", ["Action", "Adventure"], 2025, "Ellie and Abby’s intense Seattle revenge chapter."],
  ["p-21", "Cyberpunk 2077", "popular", ["RPG", "Open World"], 2020, "First-person merc RPG across neon-lit Night City."],
  ["p-22", "The Witcher 3: Wild Hunt", "popular", ["RPG", "Open World"], 2015, "Geralt’s monster-hunting epic with both expansions."],
  ["p-23", "Forza Horizon 5", "popular", ["Racing", "Open World"], 2021, "Hundreds of cars tearing across Mexico’s biomes."],
  ["p-24", "Forza Horizon 4", "popular", ["Racing", "Open World"], 2021, "Dynamic four-season open-world racing in Britain."],
  ["p-25", "Jurassic World Evolution", "popular", ["Simulation", "Strategy"], 2018, "Build and run Isla Nublar’s dinosaur theme park."],
  ["p-26", "Metal Gear Solid V: The Phantom Pain", "popular", ["Stealth", "Action"], 2015, "Open-world tactical espionage in Afghanistan and Africa."],
  ["p-27", "Metal Gear Solid Master Collection Vol. 1", "popular", ["Stealth", "Action"], 2023, "MGS 1, 2, and 3 bundled for modern PCs."],
  ["p-28", "Halo: The Master Chief Collection", "popular", ["Shooter", "Action"], 2019, "Six classic Halo campaigns from Reach through Halo 4."],
  ["p-29", "Halo Infinite", "popular", ["Shooter", "Open World"], 2021, "Grappleshot sandbox campaign on Zeta Halo."],
  ["p-30", "Tomb Raider", "popular", ["Action", "Adventure"], 2013, "Lara Croft’s gritty survival origin on Yamatai."],
  ["p-31", "Rise of the Tomb Raider", "popular", ["Action", "Adventure"], 2016, "Siberian tombs, crafting, and Trinity conspiracies."],
  ["p-32", "Shadow of the Tomb Raider", "popular", ["Action", "Adventure"], 2018, "Jungle stealth and Mayan apocalypse finale."],
  ["p-33", "Bully", "popular", ["Action", "Adventure"], 2008, "Rockstar’s cult boarding-school mischief classic."],

  /* CASUAL & INDIE (14) */
  ["i-01", "5D Chess", "indie", ["Strategy", "Puzzle"], 2020, "Chess with multiverse time travel and parallel boards."],
  ["i-02", "Blasphemous", "indie", ["Metroidvania", "Action"], 2019, "Brutal pixel-art Metroidvania soaked in dark folklore."],
  ["i-03", "Dead Cells", "indie", ["Roguelike", "Metroidvania"], 2018, "Fast roguevania combat with dozens of weapon builds."],
  ["i-04", "Human Resource Machine", "indie", ["Puzzle", "Programming"], 2015, "Solve office puzzles using visual assembly logic."],
  ["i-05", "Mario Collection", "indie", ["Platformer", "Casual"], 2020, "Timeless Mario platforming classics in one pack."],
  ["i-06", "Megabonk", "indie", ["Roguelike", "Action"], 2025, "Chaotic 3D horde-survival roguelike."],
  ["i-07", "MHRD", "indie", ["Puzzle", "Programming"], 2017, "Design a working CPU from basic logic gates."],
  ["i-08", "Phasmophobia", "indie", ["Horror", "Co-op"], 2020, "4-player ghost-hunting investigation with EMF & spirit boxes."],
  ["i-09", "Screeps: World", "indie", ["Strategy", "Programming"], 2016, "Program your own JavaScript AI to run an RTS colony."],
  ["i-10", "Shenzhen I/O", "indie", ["Puzzle", "Programming"], 2016, "Build circuits and write compact assembly code."],
  ["i-11", "TIS-100", "indie", ["Puzzle", "Programming"], 2015, "Debug corrupted nodes in a minimalist 1980s computer."],
  ["i-12", "Blasphemous 2", "indie", ["Metroidvania", "Action"], 2023, "Three distinct weapons and deeper Metroidvania exploration."],
  ["i-13", "Hollow Knight", "indie", ["Metroidvania", "Action"], 2017, "Hand-drawn underground kingdom full of bosses and secrets."],
  ["i-14", "Hollow Knight: Silksong", "indie", ["Metroidvania", "Action"], 2025, "Hornet’s acrobatic ascent through a haunted kingdom."],

  /* BUNDLES (33) */
  ["b-01", "Grand Theft Auto Series", "bundles", ["Open World", "Action"], 2023, "Five iconic GTA crime sandboxes from Liberty City to Los Santos.", 5, ["GTA III", "Vice City", "San Andreas", "GTA IV", "GTA V"]],
  ["b-02", "Spider-Man Trilogy", "bundles", ["Action", "Open World"], 2025, "Web-swinging trilogy starring Peter Parker and Miles Morales.", 3, ["Spider-Man Remastered", "Miles Morales", "Spider-Man 2"]],
  ["b-03", "COD Modern Warfare Trilogy", "bundles", ["Shooter", "Action"], 2023, "Complete Modern Warfare campaign trilogy.", 3, ["Modern Warfare", "Modern Warfare 2", "Modern Warfare 3"]],
  ["b-04", "Assassin's Creed Mega Bundle (13 titles)", "bundles", ["Action", "Open World"], 2025, "Thirteen AC eras from Altair and Ezio to Valhalla.", 13, ["AC I through Mirage", "Origins", "Odyssey", "Valhalla"]],
  ["b-05", "Red Dead Redemption Duology", "bundles", ["Open World", "Adventure"], 2024, "Both Western masterpieces in chronological order.", 2, ["Red Dead Redemption", "Red Dead Redemption 2"]],
  ["b-06", "God of War Complete Bundle (7)", "bundles", ["Action", "Adventure"], 2024, "Every Greek and Norse God of War chapter together.", 7, ["Greek Saga (5 titles)", "God of War (2018)", "Ragnarök"]],
  ["b-07", "Elden Ring Trilogy", "bundles", ["Action", "RPG"], 2025, "The Lands Between base game, Erdtree, and Nightreign.", 3, ["Elden Ring", "Shadow of the Erdtree", "Nightreign"]],
  ["b-08", "Fallout Bundle", "bundles", ["RPG", "Open World"], 2024, "Post-nuclear wasteland RPGs across four eras.", 4, ["Fallout 3", "New Vegas", "Fallout 4", "Fallout Classic"]],
  ["b-09", "Final Fantasy Mega Bundle (15+)", "bundles", ["RPG", "Adventure"], 2025, "Pixel Remasters through FF VII Rebirth and FF XVI.", 15, ["Pixel Remasters", "FF VII Remake & Rebirth", "FF XV", "FF XVI"]],
  ["b-10", "Need for Speed Mega Bundle (15+)", "bundles", ["Racing"], 2024, "Arcade street-racing classics from Underground to Unbound.", 15, ["Underground 1 & 2", "Most Wanted", "Heat", "Unbound"]],
  ["b-11", "The Last of Us Duology", "bundles", ["Action", "Adventure"], 2025, "Part I and Part II together for the complete story.", 2, ["The Last of Us Part I", "The Last of Us Part II"]],
  ["b-12", "Batman Arkham Series", "bundles", ["Action", "Stealth"], 2015, "All four Arkham chapters across Gotham City.", 4, ["Arkham Asylum", "Arkham City", "Arkham Origins", "Arkham Knight"]],
  ["b-13", "Horizon Duology", "bundles", ["Action", "Open World"], 2024, "Aloy’s full machine-hunting saga.", 2, ["Horizon Zero Dawn", "Horizon Forbidden West"]],
  ["b-14", "DOOM Bundle", "bundles", ["Shooter", "Action"], 2025, "Rip and tear through four eras of DOOM.", 4, ["DOOM (2016)", "DOOM Eternal", "The Dark Ages", "Classic DOOM"]],
  ["b-15", "Devil May Cry Bundle", "bundles", ["Action"], 2020, "Stylish demon-slaying action from DMC 1 to 5.", 5, ["DMC HD Collection (1–3)", "DMC 4 SE", "DMC 5"]],
  ["b-16", "Persona Bundle", "bundles", ["RPG"], 2024, "Three acclaimed Atlus JRPGs with 300+ hours of story.", 3, ["Persona 3 Reload", "Persona 4 Golden", "Persona 5 Royal"]],
  ["b-17", "Kingdom Come Deliverance Duology", "bundles", ["RPG", "Open World"], 2025, "Henry’s full medieval Bohemia journey.", 2, ["Kingdom Come: Deliverance", "Kingdom Come: Deliverance 2"]],
  ["b-18", "Demon Slayer Duology", "bundles", ["Fighting", "Action"], 2025, "Both Hinokami Chronicles anime arena fighters.", 2, ["The Hinokami Chronicles", "The Hinokami Chronicles 2"]],
  ["b-19", "Hitman Bundle", "bundles", ["Stealth", "Action"], 2023, "Agent 47’s top stealth sandboxes in one pack.", 3, ["Hitman Blood Money", "Absolution", "World of Assassination"]],
  ["b-20", "Hollow Knight Duology", "bundles", ["Metroidvania", "Action"], 2025, "Hollow Knight and Silksong paired together.", 2, ["Hollow Knight", "Hollow Knight: Silksong"]],
  ["b-21", "Toby Fox Games (Undertale + Deltarune)", "bundles", ["RPG", "Indie"], 2025, "Both beloved narrative RPGs by Toby Fox.", 2, ["Undertale", "Deltarune"]],
  ["b-22", "The Witcher Trilogy", "bundles", ["RPG", "Open World"], 2015, "Geralt of Rivia’s complete monster-hunting trilogy.", 3, ["The Witcher", "The Witcher 2", "The Witcher 3 Complete"]],
  ["b-23", "Resident Evil Collection", "bundles", ["Horror", "Action"], 2026, "Modern RE remakes alongside Village and Requiem.", 5, ["RE2 Remake", "RE3 Remake", "RE4 Remake", "RE Village", "RE Requiem"]],
  ["b-24", "Dark Souls Trilogy", "bundles", ["Action", "RPG"], 2018, "All three Dark Souls chapters with DLCs.", 3, ["Dark Souls Remastered", "Dark Souls II", "Dark Souls III"]],
  ["b-25", "Blasphemous Duology", "bundles", ["Metroidvania", "Action"], 2023, "The Penitent One’s complete pixel-art saga.", 2, ["Blasphemous", "Blasphemous 2"]],
  ["b-26", "Metal Gear Solid Collection", "bundles", ["Stealth", "Action"], 2026, "Master Collections Vol. 1 & 2 plus MGSV.", 3, ["Master Collection Vol. 1", "Master Collection Vol. 2", "MGSV: The Phantom Pain"]],
  ["b-27", "Jurassic Evolution Trilogy", "bundles", ["Simulation", "Strategy"], 2025, "All three prehistoric park-building sims.", 3, ["Jurassic World Evolution", "Evolution 2", "Evolution 3"]],
  ["b-28", "Forza Horizon Duology", "bundles", ["Racing", "Open World"], 2026, "Horizon 5 and Horizon 6 bundled for racing fans.", 2, ["Forza Horizon 5", "Forza Horizon 6"]],
  ["b-29", "Halo Complete Bundle", "bundles", ["Shooter", "Action"], 2021, "Every mainline Halo campaign from Reach to Infinite.", 7, ["Halo MCC (Reach, CE, 2, 3, ODST, 4)", "Halo Infinite"]],
  ["b-30", "Tomb Raider Survivor Trilogy", "bundles", ["Action", "Adventure"], 2018, "Lara Croft’s complete modern reboot trilogy.", 3, ["Tomb Raider", "Rise of the Tomb Raider", "Shadow of the Tomb Raider"]],
  ["b-31", "Watch Dogs Trilogy", "bundles", ["Open World", "Action"], 2020, "Chicago, San Francisco, and London hacking sandboxes.", 3, ["Watch Dogs", "Watch Dogs 2", "Watch Dogs: Legion"]],
  ["b-32", "UFC Bundle", "bundles", ["Fighting", "Sports"], 2020, "UFC 2, 3, and 4 packed for hostel fight nights.", 3, ["EA Sports UFC 2", "EA Sports UFC 3", "EA Sports UFC 4"]],
  ["b-33", "Uncharted: The Nathan Drake Collection", "bundles", ["Action", "Adventure"], 2015, "All three classic Nathan Drake adventures in one pack.", 3, ["Uncharted: Drake's Fortune", "Uncharted 2: Among Thieves", "Uncharted 3: Drake's Deception"]],
  ["b-34", "God of War: Greek Collection", "bundles", ["Action", "Adventure"], 2010, "Classic Greek-era Kratos saga packed for PC.", 5, ["God of War (2005)", "God of War II", "Chains of Olympus", "God of War III", "Ghost of Sparta"]]
].map((g) => ({
  id: g[0], title: g[1], category: g[2], genre: g[3], year: g[4], status: "ready", desc: g[5],
  ...(g[6] ? { bundleCount: g[6], includes: g[7] } : {})
}));
