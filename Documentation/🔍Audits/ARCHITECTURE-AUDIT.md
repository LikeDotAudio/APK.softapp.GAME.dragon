# 🔍 Architecture audit — GAME.dragon (2026-10-30)

Audited against the APK.audio multi-repo architecture standard: coupling, boundaries, duplication, contracts.
← [Audits](INDEX.md) · Improvements: [🛣Roadmap/IMPROVEMENTS.md](../%F0%9F%9B%A3Roadmap/IMPROVEMENTS.md)

## Bounded context
"Dragon Tycoon", a canvas collecting game: one 344-line `index.html` (inline CSS and script, no dependencies, no network) and a `display.json` launcher entry (Games → Arcade). Whole repo read.

## Context map
| Talks to | How (topic / endpoint / file / import) | Relationship |
|---|---|---|
| WEB.Frontend-Assets | `<link href="/FrontEnd/shared/apk-palette.css">` | Conformist (shared palette) |
| WEB.OsApi walker | [`display.json`](../../display.json) (`app` `APK:Softapps/GAMES/GAME.dragon/index.html`) | Conformist |
| MQTT bus | none — `topic` `APK.audio/Gui/Display/Games_Dragon` is the shell's window address, not a channel | — |

## Scorecard
| Category | Score (0–3) | Finding |
|---|---|---|
| Coupling & Cohesion | 3 | Fully self-contained; no relative paths, no fetches, no storage. |
| Boundary Integrity | 3 | No third-party code, no external API. |
| Duplication Control | 3 | Page colours come from the shared Frontend-Assets palette; only game-specific roles are local. |
| Testing & Contracts | 3 | `node --test` runs the collision and lifetime rules out of the page's own script. |
| Change management | 2 | No version beyond git (house norm); manifest `topic` is the window address by design. |
Score key: 3 meets the standard · 2 minor gaps · 1 significant gaps · 0 absent / violated.

## Findings
1. **Good — zero coupling.** The README's claim "no build, no dependencies, no network calls" holds: `index.html` has one inline `<script>` and no `fetch`, `import` or storage.
2. **Good — fixed logic bugs are commented.** The reverse loops at `index.html:212` and `:239` carry the reason (removing box *i* skipped box *i+1*).
