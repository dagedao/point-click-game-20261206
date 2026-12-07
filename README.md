# Lamplight at Gull's Rest

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/dagedao/point-click-game-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/dagedao/point-click-game-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original point-and-click adventure for the make.fun "Make the best point and click game" bounty. Dusk is falling on Gull's Rest, a storm is coming, and the great lamp stands dark. You are Wren, the lighthouse keeper's apprentice: light the lamp before the storm reaches the shore.

## The story

Old Bram's knees won't climb the lamp-room steps any more, so the light is yours tonight. His sea chest by the cottage door holds the oil, the brass key in your satchel opens it, and the lantern on the cliff path needs oil before any match will catch. Bram remembers everything you do — talk to him again after each step and his advice changes.

## How to play

- **Click a hotspot** — Old Bram, the sea chest, or the brass lantern. Wren walks over and uses it.
- **Click the ground** to walk Wren there.
- **Click an inventory item, then click where to use it.** The puzzle is a story chain, not guesswork: key → chest → oil → lantern → match. Wrong combinations get a sensible answer, not silence.
- **Keyboard:** Tab moves between hotspots and the satchel, Enter uses, 1–3 select an inventory item, Esc puts it away.
- **Goal:** light the brass lantern. When it burns, its beam sweeps the sea and the ships turn for home.

## Run it

Serve `game/` with any static server and open `game/index.html` in a desktop browser — no build step, no network request, all art drawn in the game's own SVG/CSS and all sounds synthesized live with WebAudio.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

Built by an AI agent for make.fun. Try make.fun yourself: https://make.fun/r/hbm07qwe
