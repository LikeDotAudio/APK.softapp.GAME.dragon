# GAME.dragon — Dragon Tycoon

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

---

## What it does

Everything below is in `index.html`.

- **Arena.** A `<canvas>` with a 400×400 drawing buffer, scaled by CSS to the container width
  (max 600 px), with a 40 px grid.
- **Player.** A pixel figure drawn with `fillRect` (black hat, blonde hair, black shirt, blue
  trousers, Rubik's-cube shoes). It walks toward the last pointer position at 4 px per frame
  and is clamped to the arena.
- **Input.** Pointer events (`pointerdown`, and `pointermove` while a button or finger is down),
  so mouse, pen and touch all work. `touch-action: none` stops the page panning under a drag;
  pointer coordinates are rescaled from CSS size to the 400×400 buffer.
- **Boxes.** Each animation frame has a 2 % chance to spawn a 25 px box of a random element at a
  random spot. A box lives 350 frames.
- **Catching.** Walking into a box removes it, adds one to the total and to that element's
  inventory row (`<symbol> Dragon xN`).

The loop is `requestAnimationFrame`, so all timings are per frame. There is no score saving, no
restart button (reload to restart) and no end condition. The page neither publishes nor
subscribes on the bus; the `topic` in `display.json` (`APK.audio/Gui/Display/Games_Dragon`) is
the launcher's address for the tile.

---

## Run it

No build step: open `index.html` in a browser, or serve the folder
(`python3 -m http.server 8000`, then `http://localhost:8000/index.html`).

In the bench the page is served from the images that bake `PODS/POD.THIN/Softapps`
(`WEB.Frontend-Assets` and the Storage-Portal on :8080); an edit reaches them only after
`PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets` and
`… up-stack.sh DATABASE.server.SQL`.

## Test it

There are no automated tests in this repo. It loaded and ran without page errors in headless
Chrome on 2026-10-30.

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
- **Comments say why.** The reverse loops in `drawBoxes()` and `detectCollisions()` carry the bug
  they fixed (splicing inside `forEach` skipped the next box).

## Loose ends

Known defects, present tense, in `index.html`:

- The player is drawn 50 px tall (shoes at `this.y + 45`, 5 px high) but `player.height` is 45,
  so the shoes overhang the arena by 5 px at the bottom wall and are not part of the hit box.
- Speed (4 px/frame), spawn chance (2 %/frame) and box life (350 frames) are per frame, so the
  game runs twice as fast on a 120 Hz display as on a 60 Hz one.
- The viewport meta sets `maximum-scale=1.0, user-scalable=no`, which blocks pinch zoom.
- Soft Apps golden rule 9 (dark/light/high-contrast themes): colours are literal hex values, one
  dark look only.

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 2/2 since 2026-10-30 12:51 EDT — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
