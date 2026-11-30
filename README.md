# YAKKHA: ASHES OF SIVU HELA — 20-Mission 3D Edition

Deploy the entire folder to GitHub Pages. Root index.html redirects to 3d.html. The original 2.5D source remains in game.js as a fallback.

## Animated combat upgrade (v4)
- Articulated character hierarchy with shoulder, elbow, hip and knee pivots.
- Runtime animation state machine for idle, run, attack, dodge, jump, hurt and elemental casting poses.
- Smoother pose interpolation and weapon swing motion; hero, boss and guardians animate independently.
- Vayu Step triggers a dodge pose and movement burst; attack and elemental skills trigger matching animation states.

## Features
- Three.js r180 / WebGL real-time 3D engine
- 20 sequential story missions across five chapter regions
- Mission objectives, guardian names, boss health progression and chapter atmosphere palettes
- Procedural 3D Kira and guardian characters with layered armour, Hela crest, horns, mantle, bracers, weapons and simple procedural limb motion
- Temple ruins, broken altar, rune rings, water pools, fog, moonlight, firelight and ambient particles
- Touch joystick, attack, Naga lightning skill, Vayu step and Maru-Raksha ultimate
- Local mission progress and LOW / BALANCED / HIGH / ULTRA quality profiles
- Service worker caches the app shell and attempts to cache Three.js on first online visit

## Performance and offline
For a 4GB Android phone, begin with BALANCED. HIGH may work on devices with a capable GPU; ULTRA is optional and may stutter or overheat on some phones. RAM alone does not determine 3D performance.
First launch requires Internet to fetch Three.js from jsDelivr. Open online once and wait for it to load so the service worker can cache the module. Browser storage policies may affect offline use.

## Production status
This is an expanded playable 3D prototype, not a finished AAA game. Characters are procedurally assembled low-poly meshes with simple procedural motion, not professionally sculpted, motion-captured or imported rigged animation assets. The 20 missions are sequential objective/boss encounters using shared scene geometry and mission variations. Full voiced cinematics, unique handcrafted 3D environments per mission, advanced enemy AI, navigation, loot quests and professionally authored character animation still require further production.

## Files
- index.html: redirects to 3D edition
- 3d.html: game interface
- three-game.js: Three.js engine, procedural models, 20-mission campaign and controls
- sw.js: offline cache
- game.js: original 2.5D prototype

## Story campaign update
- Connected 20-mission narrative with opening dialogue and post-boss revelations.
- Added a Lost Chronicles lore screen and Sinhala story bible (`STORY_BIBLE_SI.txt`).
- New Game starts at mission 1; Continue resumes the saved mission.
- Original fictional dark mythology, not presented as historical fact.


## Important scope note
This upgrade adds an articulated procedural animation system. It is still a stylized prototype: it does not yet include professionally sculpted rigged GLB characters, authored motion-capture clips, voice acting, or twenty unique handcrafted levels. Those require separate 3D asset production and integration.
