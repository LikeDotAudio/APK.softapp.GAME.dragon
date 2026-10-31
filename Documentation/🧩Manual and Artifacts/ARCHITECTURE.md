# Architecture — Dragon Tycoon

One file, `index.html`: a 400×400 `<canvas>` (CSS-scaled to its container, max 600 px), a score and an inventory list.

## Using it

Tap, click or drag on the arena: the player walks to the pointer. Elemental boxes (Fe, Au, He, O, C, Ne) appear and fade after about six seconds; walk into one to catch it. The inventory counts each element (`<symbol> Dragon xN`). Reload to restart.

## Inside

| Piece | Where | What |
| --- | --- | --- |
| Loop | `update(now)` | `dt` from rAF; clear, grid, maybe spawn, `drawBoxes(dt)`, `player.update(dt)`, `player.draw()`, `detectCollisions()`. |
| Player | `player` object | 30×55 hit box at (`x`, `y`); walks `speed·dt` toward (`targetX`, `targetY`), clamped to the arena. |
| Boxes | `spawnBox()`, `drawBoxes(dt)` | 25 px, random element and place, `timer` in seconds. |
| Catch | `detectCollisions()`, `updateInventory()` | AABB overlap; removes the box, bumps score and the inventory row. |
| Input | `getPointerPos()`, `handlePointer()` | `pointerdown`, and `pointermove` while a button is down; `touch-action: none`. |

## The manifest's `topic`

`display.json` keeps `topic: APK.audio/Gui/Display/Games_Dragon`. In the shell's grammar
`APK.audio/Gui/Display/<id>` is the address of the WINDOW, not something the page publishes:
WEB.OsApi fills it in when a manifest leaves it out (`server.py`, `manifest.get('topic') or
f'APK.audio/Gui/Display/{slug(name)}'`) and the desktop card prints it as its topic chip
(`OS/Desktop/render-icons/render-desktop-icons.js`).

## Rules and tests

`touches()` and `ageBoxes()` are the game's rules with no canvas in them. `node --test` runs
`test/rules.test.js`, which takes the inline `<script>` out of `index.html` and runs it in a `vm`
against a stub DOM.
