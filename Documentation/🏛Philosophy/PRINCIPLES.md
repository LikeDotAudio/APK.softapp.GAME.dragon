# Principles — Dragon Tycoon

What `index.html` holds itself to, each pointed at the code that keeps it. Ecosystem laws: the monorepo's `Documentation/🏛Philosophy/Soft Apps/readme.Soft Apps.md` and `goldenrule.md`, cited not copied.

## Kept

* **Time is seconds, not frames.** `update(now)` (`index.html:321`) turns rAF's timestamp into `dt` (capped at 0.1 s); the player moves `speed` 240 px/s, boxes spawn as a 1.2/s Poisson process (`SPAWNS_PER_S`) and live `BOX_LIFE_S` 5.83 s (`index.html:205`). Measured: 240 px in one second at both 60 and 120 Hz.
* **What you see is what you hit.** The sprite is drawn inside its 55 px hit box (`draw()` draws from `y = this.y + 5`; `height: 55`), hat crown and shoes included.
* **One input path for every pointer.** `handlePointer()` (`index.html:300`) serves mouse, pen and touch through Pointer Events; `getPointerPos()` maps CSS pixels back into the fixed 400×400 buffer.
* **Splice backwards.** `ageBoxes()` and `detectCollisions()` loop from the end, so removing a box never skips its neighbour (the comments say which bug that fixed).
* **Rules are pure and tested.** `touches()` and `ageBoxes()` take plain objects; `node --test` (`test/rules.test.js`) runs them out of the page's own script.
* **Colours by role, from the house palette, light and dark.** The page links `/FrontEnd/shared/apk-palette.css` and reads its tier-2 roles; its own `:root` adds only the frame, shadow and play-field (golden rules 3, 9).
* **One file, no dependencies, off the bus** (law 1): drawn with `fillRect`/`fillText`, system fonts, `display.json` only.

## Broken, said plainly

* The viewport meta sets `maximum-scale=1.0, user-scalable=no`, blocking pinch zoom.
* No high-contrast theme. No save, no restart button, no end.
