# Delivery — Dragon Tycoon

How `GAME.dragon` is built, checked and shipped, and where it lands.

## Build and check

There is no build: `index.html` and `display.json` are served as they sit in the repo. There is no CI workflow; the unit tests are `node --test` in this folder (`test/rules.test.js`). The check used on 2026-10-30 was a scripted headless-Chrome run (Chrome DevTools Protocol) of the page, asserting on the DOM and on page errors:

* driving `player.update(1/hz)` for one second moves the player 240 px at 60 Hz and at 120 Hz; the expected spawn rate is 1.19/s at both; box life 5.83 s; hit box 55 px;
* left running 1.5 s the page has boxes on the floor and no page errors.

## Where it lands

1. **GitHub** — `https://github.com/LikeDotAudio/APK.softapp.GAME.dragon`, pushed by hand or by the monorepo's `.apk.scripts/deploy_all.py` (push every submodule, then bump the pointers in `APK.softapp.GAMES` and APK.audio).
2. **The bench** — the repo is the submodule `PODS/POD.THIN/Softapps/GAMES/GAME.dragon`. The web-static image (stack `WEB.Frontend-Assets`) bakes the whole Softapps tree (`COPY PODS/POD.THIN/Softapps /srv/www/Softapps`), and the launcher opens `APK:Softapps/GAMES/GAME.dragon/index.html` in an iframe (`display.json` → `app`). An edit reaches the running bench only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. Storage-Portal (`DATABASE.server.SQL`) no longer carries Softapps (PLAN-3421.01), so it needs no rebuild.
3. **Anywhere else** — open `index.html` from disk or any static server.

There is no public live URL: no workflow publishes this repo to a site.

## Not automated

* No CI: `node --test` and the headless-Chrome check above are run by hand.
* Pushing, bumping the parent pointers and rebuilding the web-static image are manual steps.

## Delivered from the 2026-10-30 audit

GAME.dragon is a softapp tile in the APK:OS Launch Pad (Games → Arcade), served from the web-static image.

- **Manifest `topic`** — Kept by design: `APK.audio/Gui/Display/Games_Dragon` is the shell's window address (OsApi `server.py` defaults it when absent; the desktop card shows it as the topic chip), not a bus channel the page owes anyone. README already says so; ARCHITECTURE.md now explains it.
- **Pure, tested rules** — `touches(player, box)` and `ageBoxes(list, dt)` lifted out of `detectCollisions()`/`drawBoxes()` in `index.html` (the page stays one file); `test/rules.test.js` (`node --test`, 6 cases) runs the page's inline script in a `vm` with a stub DOM and checks overlap/edge cases, the 55 px hit box, adjacent expiries and the 5.83 s life. 6/6 pass.
- **Colours from the shared theme tokens** — `index.html` links `/FrontEnd/shared/apk-palette.css` (WEB.Frontend-Assets, foundation W09) and every page rule reads its tier-2 roles (`--surface`, `--surface-raised`, `--text`, `--text-muted`, `--border`); the local `:root` keeps only the game's own `--frame`, `--shadow`, `--play-field`. The page follows light/dark with the rest of the OS. Asserted by `test/rules.test.js` (palette linked, no literal colour in a rule, no shared role redefined). Live after `up-stack.sh WEB.Frontend-Assets` (palette and page are both in that image).

## Delivered 2026-11-11 – 2026-11-12

From this repository's own commits (the commit message is the record):

- vendor: apk-contracts web bundle refreshed from contracts/generated/web (report.ts: LogLine + ProblemRecord, System/Problems family) (`908aeb0`)
- vendor/apk-softapp: re-vendored — every problem card is reported through the SDK (ROAD-3695 step 2) (`15101b3`)
- vendor: apk-contracts web bundle refreshed from contracts/generated/web (five report codes, ROAD-3695; unit-gate, ROAD-3684) (`61c6993`)
- re-vendor apk-contracts web bundle: contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`0c5b5d1`)
- wiki: lanes, README and smoke result refreshed (wiki.py + smoke.py) (`08b5e8b`)
- docs(smoke): pass — results in the wiki (`bac6787`)
- vendor: apk-contracts re-vendored (contracts gained the youtube_audio problem codes, root f013ba68a) (`d97fa5d`)
- vendor/apk-contracts: refresh to contracts/generated/web after ROAD-3759 (contracts split; CHAT_TOPIC origin note) (`d307916`)
- vendor: apk-softapp / apk-table re-joined from their parts (one GENERATED banner line; ROAD-3762) (`24af296`)

## Releases
- **Released `2.0.0`, tag `v2.0.0`** (2026-11-01, ROAD-3452, the owner's V2) — no SDK pin; every manifest says 2.0.0; GitHub release `v2.0.0`.
