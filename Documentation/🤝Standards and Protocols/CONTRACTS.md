# Contracts — Dragon Tycoon

← [Repo README](../../README.md)

| Item | Content | Kept at |
|---|---|---|
| `touches(player, box)` | axis-aligned overlap of the 30 × 55 hit box | `index.html:258` |
| `ageBoxes(list, dt)` | removes boxes whose time ends | `index.html:262` |
| `BOX_LIFE_S`, `SPAWNS_PER_S` | 350/60 s, 1.2 a second | `index.html:226` |
| `describe()` | problem `unsupported_browser` | `index.html:371` |

## Network and storage

No bus topic, no request and no storage. It links `/FrontEnd/shared/apk-palette.css` for colours.

## Launcher manifest

`display.json`: id `Games_Dragon`, group `Games`, sub-group `Arcade`, `kind: web`, `class: artifact`, topic `APK.audio/Gui/Display/Games_Dragon` (the window address; the page publishes nothing on it).
