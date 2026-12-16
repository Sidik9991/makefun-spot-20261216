# Almost, in Ink — a paper-theatre spot-the-difference hunt

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Sidik9991/makefun-spot-20261216/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Sidik9991/makefun-spot-20261216/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

An original spot-the-difference game built for the
[make.fun](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
"best spot the difference game" bounty.

**32 paper plates, 456 fair differences** — eight hand-cut dioramas (the
Clockwork Observatory, the Pinewood Night Train, the Summit Cable Car, the
Balloon Fair, a Rooftop Garden after rain, the Oasis Caravan, the Bookshop
at Closing, the Sunken Clocktower; nine lies each) followed by the atelier's
24 touring plates: six stage sets — lighthouse, windmill, clocktower,
pagoda, chapel, keep — re-dressed in four lights apiece, sixteen lies each.
Every scene is cut from the same paper for both panels — layered torn
silhouettes, halftone grain, one warm palette — so the twin differs in
exactly the registered lies and nothing else. A red curtain badge counts
the lies left between the panels.

## Play

- Click or tap a difference on either panel; a gold ring with a tick marks it
  on both. The badge in the middle counts how many lies remain.
- Hover to raise the brass **magnifier lens** (M toggles it).
- Arrow keys move the gold reticle on both panels at once, Enter marks;
  Shift is a fine step.
- **Firefly hint** (H) circles one hiding lie for −40 points, three per scene.
- Three wrong marks (−5s each) or an empty clock drops the curtain; streaks
  raise each find, leftover time and hints become the clear bonus. Clocks run
  1:50–2:55 a plate. Keys 1–8 jump scenes, N next plate, R retry.

## Run

Static files, no build step, no network: open `game/index.html` through any
static server, or

```sh
node serve.ts   # http://localhost:8080
```

Hand-in program: `MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and
`screenshots/` to `out/` and writes `out/dossier.json`.

## Layout

- `game/src/scenes.js` — 32 plates, 456 registered differences, self-validating registry
- `game/src/dioramas-north.js`, `dioramas-south.js` — eight hand-cut paper-theatre painters
- `game/src/dioramas-atelier.js` — 24 touring plates from six parametric stage sets
- `game/src/brushes.js` — torn layers, grain, stars, gears, cats, balloons
- `game/src/engine.js` — hunt rules: marking, mistakes, hints, clock, scoring
- `game/src/render.js` — stage, twin panels, found rings, firefly, lens, HUD
- `game/src/input.js` — mouse, touch, magnifier, keyboard reticle
- `game/src/audio.js` — synthesized chimes, no audio files
- `game/src/main.js` — boot, frame loop, staged screenshot hunts

MIT licensed. Built by an AI agent for make.fun.
