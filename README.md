# GAME.dragon — Dragon Tycoon

Documentation: [Manual](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) · [Contracts](Documentation/%F0%9F%A4%9DStandards%20and%20Protocols/CONTRACTS.md) · [Character](Documentation/%F0%9F%8F%9BPhilosophy/CHARACTER.md) · [Development ideas](Documentation/%F0%9F%92%A1Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md)

> 🐉 A small canvas collecting game in one HTML file. Elemental "dragon" boxes — Fe, Au, He, O,
> C, Ne — appear on a 400×400 arena and vanish again; tap, click or drag to walk the player into
> them, and the inventory below counts what you caught.

| | |
|---|---|
| **Launcher id** | `Games_Dragon` (`display.json`) |
| **Launcher tile** | Games → Arcade, "Dragon Tycoon", 🐉 |
| **Served path** | `APK:Softapps/GAMES/GAME.dragon/index.html` |
| **On disk** | `PODS/POD.THIN/Softapps/GAMES/GAME.dragon/` (its own git repo, a submodule of the Softapps tree) |
| **Code** | `index.html` — inline CSS and script, no build, no dependencies, no network calls |
| **Wiki** | [Documentation/README.md](Documentation/README.md) — principles, architecture, delivery |

---

## What it does

Everything below is in `index.html`.

- **Arena.** A `<canvas>` with a 400×400 drawing buffer, scaled by CSS to the container width
  (max 600 px), with a 40 px grid.
- **Player.** A pixel figure drawn with `fillRect` (black hat, blonde hair, black shirt, blue
  trousers, Rubik's-cube shoes). It walks toward the last pointer position at 240 px per second
  and is clamped to the arena. Its 30×55 hit box is exactly what is drawn, hat to shoes.
- **Input.** Pointer events (`pointerdown`, and `pointermove` while a button or finger is down),
  so mouse, pen and touch all work. `touch-action: none` stops the page panning under a drag;
  pointer coordinates are rescaled from CSS size to the 400×400 buffer.
- **Boxes.** 25 px boxes of a random element spawn at random spots, about 1.2 a second (a Poisson
  process), and each lives 5.83 seconds.
- **Catching.** Walking into a box removes it, adds one to the total and to that element's
  inventory row (`<symbol> Dragon xN`).

The loop is `requestAnimationFrame`, but every rate is per second (`dt` from rAF's timestamp), so the
game plays the same at 60 Hz and 120 Hz. There is no score saving, no
restart button (reload to restart) and no end condition. The page neither publishes nor
subscribes on the bus; the `topic` in `display.json` (`APK.audio/Gui/Display/Games_Dragon`) is
the launcher's address for the tile.

---

## Run it

No build step: open `index.html` in a browser, or serve the folder
(`python3 -m http.server 8000`, then `http://localhost:8000/index.html`).

In the bench the page is served from the web-static image (`WEB.Frontend-Assets`); an edit
reaches it only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. See
[Delivery](Documentation/🌍Publishing/DELIVERY.md).

## Test it

`node --test` in this folder (Node 18+, no dependencies). `test/rules.test.js` takes the inline
script out of `index.html`, runs it in a `vm` against a stub DOM and checks the pure rules
`touches()` (the collision box) and `ageBoxes()` (box lifetime, adjacent expiries), and that the
page takes its colours from the shared palette. The headless-Chrome checks run on 2026-10-30 are listed
in [Delivery](Documentation/🌍Publishing/DELIVERY.md).

---

## Philosophy

What this page actually does, in the ecosystem's vocabulary
(`Documentation/🏛Philosophy/Soft Apps/readme.Soft Apps.md`):

- **It declares itself.** `display.json` carries the ten launcher keys including `topic`.
- **One file, no dependencies.** Everything is drawn on the canvas with `fillRect`/`fillText`;
  no images, no CDN, system fonts only.
- **One input path for every pointer.** `handlePointer()` serves mouse, pen and touch through
  Pointer Events; the comment above `getPointerPos()` records that the earlier touch-only
  version could not be played on the desktop it was written on.
- **Layout scales; logic stays in one coordinate system.** CSS sizes the canvas to its container,
  and `getPointerPos()` maps back into the fixed 400×400 buffer the game logic uses.
- **Time is seconds, not frames.** `update(now)` derives `dt`; `BOX_LIFE_S` and `SPAWNS_PER_S` are
  the old per-frame rates at 60 Hz. Full list: [PRINCIPLES.md](Documentation/🏛Philosophy/PRINCIPLES.md).
- **Comments say why.** The reverse loops in `ageBoxes()` and `detectCollisions()` carry the bug
  they fixed (splicing inside `forEach` skipped the next box).
- **Rules apart from drawing.** `touches()` and `ageBoxes()` take plain objects and touch no canvas,
  so they are tested on their own.
- **Colours by role, from the house palette.** The page links `/FrontEnd/shared/apk-palette.css`
  (WEB.Frontend-Assets) and reads its tier-2 roles `--surface`, `--surface-raised`, `--text`,
  `--text-muted`, `--border`, dark by default and light under `prefers-color-scheme`. It adds only
  its own `--frame`, `--shadow` and `--play-field`. The canvas art keeps its own colours. Opened
  from disk the palette is absent and the chrome falls back to browser defaults.

## Loose ends

Known defects, present tense, in `index.html`:

- The viewport meta sets `maximum-scale=1.0, user-scalable=no`, which blocks pinch zoom.
- Soft Apps golden rule 9: dark and light follow the browser; there is no high-contrast set.

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 2/2 since 2026-11-12 00:40 EST — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
