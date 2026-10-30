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
