# F1 Analysis

[![CI](https://github.com/han090-cs/f1-analysis/actions/workflows/ci.yml/badge.svg)](https://github.com/han090-cs/f1-analysis/actions/workflows/ci.yml)

Formula 1 race data analysis in a single page (code-split, lazy-loaded
tabs) — ML race predictions, a
driveable car on real circuit outlines (2D + Three.js 3D chase camera)
with a full arcade Race Weekend and immersive fullscreen driving,
track-map race replay with synthesized engine sound and Myanmar/English
commentary, OpenF1 telemetry, lap/pit/tyre analysis, iconic moments,
season statistics, driver/team profiles, a race-weekend calendar, and a
game layer: async ghost rooms, a per-circuit lap leaderboard, career
mode, a championship Monte Carlo simulator, a fantasy picker and an
era comparison. English first, with a Myanmar language toggle in the app.
Dark broadcast timing-screen design.

**Live demo:** https://f1-analysis-fawn.vercel.app

**GitHub Pages:** https://han090-cs.github.io/f1-analysis/

Everything runs on free data only — no account, no API key, no card.

## Screenshots

| Track map replay | ML prediction |
|---|---|
| ![Track map replay](docs/screenshots/track-map.png) | ![ML prediction](docs/screenshots/ml-prediction.png) |
| **OpenF1 telemetry** | **Drive mode (3D chase, procedural F1 car)** |
| ![OpenF1 telemetry](docs/screenshots/telemetry.png) | ![Drive mode 3D chase](docs/screenshots/drive-3d.png) |

Track-map race replay (2026 Abu Dhabi GP, lap by lap):

![Track-map race replay](docs/screenshots/track-replay.gif)

## Features

- **First-visit guide** — dismissible, remembered on your device, and
  reopenable any time with the Guide button
- **Track map replay** (first/default tab) — real circuit outlines with one labelled dot per
  driver, play/pause/restart, 0.25x–8x speeds including slow motion, lap
  scrubber, timing tower, camera follow, synthesized engine sound
  (Web Audio, off by default), and a Myanmar/English commentary ticker
  with optional Web Speech voice (Myanmar voice depends on the device)
- **Race view** — lap-time chart (clean/raw), gap to leader computed from
  cumulative lap times, position chart, stint bars, pit-stop analysis,
  fastest-lap table, grid-to-finish gain/loss, head-to-head driver
  compare, favourite-driver pin, chart PNG export, sprint result table
  on sprint weekends, CSV export (results / lap times / sprint), and an
  official F1 YouTube highlights link-out per race (search link only —
  no video embedded or copied)
- **Telemetry (OpenF1, 2023+)** — real speed/throttle/brake/gear/RPM
  traces, sector times and real tyre compounds from the free historical
  OpenF1 API, plus a two-driver compare: distance overlay (distance
  integrated from the speed trace), delta trace, exact sector deltas,
  braking zones as % of lap distance, and telemetry CSV export
- **Analysis tab** — median clean-lap pace, consistency (SD/IQR, box
  plot), stint degradation slopes with R², fuel-corrected pace estimate,
  undercut/overcut gap swing, pit strategy classification and pit
  optimizer, qualifying gap-to-pole, grid-vs-finish correlation, closest
  battles, and a transparent app-defined driver rating
- **Prediction tab (ML)** — win %, podium %, predicted finish and DNF
  risk per driver for every 2026 race, plus a grid what-if that re-runs
  the model live in the browser when you change a driver's grid slot.
  Weather (Open-Meteo, training time) and Elo features included.
  Downloadable 1200x630 share-card PNG and prediction CSV export
- **Drive mode** — drive an F1 car around the real circuit outline
  (keyboard WASD/arrows, gamepad, multi-touch pedals plus switchable
  touch steering — ◀▶ buttons or a draggable on-screen steering wheel,
  persisted — or tilt steering with permission + calibration), AI opponents that overtake,
  defend and occasionally spin (AI vs AI too), ghost car with live ghost
  delta, tyre wear, fuel, rain, DRS, lap/sector/best-lap timing,
  follow/full-track/cockpit cameras with a rear-mirror strip (2D) and a
  real mirror render (3D), pause/resume/restart, haptics (kerb/collision
  vibration, toggleable), and a car customizer. Handling model (arcade,
  labelled in-app): ramping brake pressure with brake-balance lock-up,
  front-tyre saturation understeer, rear-slip oversteer, collision
  front-wing damage (cooldown-capped, needs closing speed; pit stop
  repairs), and setup tuning — wing angle, tyre pressure, brake balance.
  Engine sound is synthesized and off by default: gear-shift cut/blip,
  tyre screech from slip, kerb rumble, crowd swell at start/finish,
  collision thud. Driving assists and analysis: an estimated elevation
  profile per circuit (seeded, labelled as estimated — the free outline
  data has no height data; hills really affect speed, with uphill/
  downhill shading in 2D and relief in 3D), a curvature-based racing
  line assist (green = throttle, yellow = lift, red = brake; Full /
  Braking only / Minimal), corner markers with apex speeds, a post-lap
  lap analysis panel (your speed/throttle/brake traces vs your session
  best, corner-by-corner time loss), tyre temperature, and a photo
  mode (pause, orbit/zoom camera, HUD hidden, save PNG)
  (body colour, livery stripe, wing colour/style, driver number, team
  name, saved on your device). Graphics in both 2D and the Three.js 3D
  chase-camera view: a detailed procedural F1 car plus CC0 Kenney trackside GLB models (
  generic recoloured liveries for player/AI/ghost/remote, Kenney trees, bushes,
  rocks, grandstands, pit buildings, barriers, catch fencing, cones,
  tyre stacks, floodlights, start gantry — rejection-sampled so scenery
  never lands on another part of the circuit), procedural
  asphalt/kerbs/runoff/grass fallback until the GLBs load, grid slots,
  sector/distance/DRS boards, compound rings, brake glow, opening DRS
  flap, rain light, tyre smoke, rain spray and skid marks,
  day/sunset/night plus rain, and quality settings with FPS
  auto-scaling (Auto/High/Medium/Low). Phone layout: single-row compact
  HUD in landscape, small toggleable rear mirror (default off on
  phones), minimap capped clear of the pedals, small stacked
  fullscreen/pause/mirror icon buttons, closer chase camera so the car
  stays large in frame
- **Race Weekend (Drive tab)** — full arcade weekend against 19 AI:
  qualifying (set a flying lap; no lap = back of the grid), grid,
  formation lap, 5-light start with jump-start penalty, a 20-car race
  (3/5/10 laps) with live timing tower, pit stops with compound change
  (soft/medium/hard/wet — queued stops trigger at pit entry; AI stops
  too), yellow-flag / safety-car / red-flag periods, track-limits
  warnings and penalties, DRS rules (race only, from lap 2, within
  about 1s of the car ahead, green flag only), podium, full
  classification, career points saved on your device, engineer radio in
  English/Myanmar, Easy/Medium/Hard difficulty, animated pit crew during
  stops (2D overlay + 3D figures), and optional dynamic weather that
  changes mid-race with engineer warnings
- **Fullscreen driving** — immersive fullscreen on phone, tablet and
  desktop (Fullscreen API with landscape lock where supported, plus a
  fixed immersive overlay fallback sized to the visual viewport when the
  API is unavailable/rejected), safe-area padding, no scroll/pinch-zoom,
  edge touch controls that stay inside the viewport in portrait and
  landscape, HUD/timing-tower/minimap/mirror overlays, an
  always-reachable exit button, and a rotate suggestion in portrait
  (portrait stays playable)
- **Game tab** — **live P2P racing**: real-time wheel-to-wheel over a
  direct WebRTC data channel between two browsers (positions sync live,
  free public STUN, no account/server; signalling is manual offer/answer
  code exchange by chat, and strict-NAT pairs without a TURN relay may
  fail — labelled in-app), plus async ghost-race rooms with 6-letter
  room codes, per-circuit lap leaderboard, an 8-round career-mode
  championship against 19 AI benchmark drivers, and **save-code sync**
  (export/import one code carrying leaderboard, rooms, career and custom
  car — no signup, no cloud). See the standalone limit below
- **Simulator tab** — championship Monte Carlo simulator (2,000–20,000 simulated seasons; a 20,000-run at the
  default car factors gave Verstappen the title in about 69.17% of runs), fantasy picker from the ML
  probabilities (exhaustive 5-driver search under a $100m budget,
  captain scores double; the default optimum is ANT + VER + HAD + PIA +
  LIN with captain ANT, expected 68.84 points), and a Senna-vs-
  Verstappen era comparison (rates per entry, because points systems
  differ across eras)
- **Season view** — standings, points progression, calendar,
  wins/podiums/poles/DNF reliability table, teammate head-to-head
  scorecards, constructor qualifying pace ranking, a championship
  what-if calculator (hypothetical race/sprint finishes recompute the
  standings instantly) and standings CSV export
- **Weekend tab** — session times (Myanmar time first), countdown,
  session-aware live-status panel, `.ics` calendar reminders with alarms
  and in-page notifications while the tab is open. Real-time live
  timing is paid (OpenF1 real-time / F1 TV), so it is deliberately not
  faked: historical timing/telemetry becomes free about 30 minutes
  after a session ends, in the Telemetry tab. Complete sprint weekends:
  sprint race results (Jolpica) and sprint-qualifying fastest laps
  (OpenF1 when published; an honest empty state under live-session
  lockdown), sprint CSV export, and circuit weather (Open-Meteo) with a
  RainViewer rain-radar tile, frame time and coverage labels.
  **2027 calendar**: Jolpica has no 2027 data yet (verified 2026-12-25),
  but OpenF1 has published 25 meetings (24 GPs + pre-season testing,
  Bahrain race 2027-03-14 to Abu Dhabi 2027-12-12) — fetched live from
  OpenF1 with session times in Myanmar time and a source label; no dates
  are invented, and the end-of-2026 Elo outlook stays as form guide
- **Explore tab** — driver comparison (career totals, season points/wins,
  Elo, shared teams/overlapping seasons), circuit guide (outline, length,
  season-race laps/winner/fastest lap; official DRS zones, all-time lap
  records and most corner names are not in the free data and are labelled
  unknown, famous corners listed only where widely published), auto race
  recap in English + Myanmar generated from the selected race's data
  (safety-car periods are not in Jolpica and are not claimed), F1 news
  headlines from free BBC Sport / Autosport RSS (headlines + link-out
  only; feeds send no CORS headers, so a dated build-time snapshot is
  shown with a live-fetch attempt first), and a Myanmar + English
  beginner guide (flags, DRS, tyres, points, qualifying, pit stops,
  safety car, penalties)
- **Global search** — driver / team / circuit search in the masthead,
  jumping to the profile or circuit guide
- **Driving coach (Drive tab)** — compact toast advice while driving
  (braking point/corner speed, under/oversteer, off-track, DRS, tyre
  wear/pit window, fuel, damage, lock-up, tyre temperature, gaps, lap
  calls) in English/Myanmar. Coach + engineer radio share one voice
  priority queue (cooldowns, critical calls interrupt, engine sound
  ducks while speaking, volume slider): Myanmar speech when the device
  has a Myanmar voice, otherwise English voice + Myanmar text toast —
  labelled in-app, never garbled Burmese through an English voice
- **Immersion pack (Drive)** — real cockpit camera framed so the
  steering wheel is clearly visible lower-centre on phone landscape
  (live dash canvas with gear/speed/DRS, shift-light row, coloured
  buttons/dials, gloves + forearms that follow the turning wheel,
  mirrors, halo, head roll); customisable driver character (helmet
  colour/stripe/design, suit, gloves — generic, no real-driver
  likeness/logos) seen in cockpit, garage, grid walk and podium;
  helmet/visor view edges with animated rain drops on the visor;
  haptic patterns (kerb double-tap, engine tick near redline, lock-up
  stutter, collision thump; toggleable); spatial sound off by default
  (Web Audio HRTF PannerNode: engine behind you, tyre screech split
  left/right by loaded tyre, wide wind, rival engines placed by
  ahead/side metres so passes sweep past — headphones recommended);
  adjustable natural camera shake (speed/kerb/braking, 0 = off);
  pit-stop tap-timing mini-game (jack, four wheel guns, drop — tap in
  the green to cut the stop toward ~2.1 s, fumbles add time);
  mid-race weather forecast with an engineer tyre-decision prompt
  (box for inters/wets/slicks or stay out, dynamic weather on by
  default); formation-lap tyre warming (cold tyres, weave + brake-drag
  to heat them, temperature at the grid sets start grip; AI weave
  too); slipstream tow + DRS trains (AI hold the tow in DRS zones and
  pull out when close, HUD badge); damage visuals (drooping/flapping
  front wing, nose smoke, sparks); night race floodlights (glow
  halos, light cones, paint/track reflections) and rain rooster-tail
  spray behind player and AI cars with reduced visibility; podium
  celebration (confetti, trophy, driver figures, English/Myanmar);
  pre-race grid walk (swipe past all 20 cars/drivers, tap a car for
  driver/team/tyre/grid/quali info, skippable); and a skippable start
  sequence (driver holding helmet walks to the car, helmet on, climbs
  in, steering wheel attached, engine start — respects
  prefers-reduced-motion and a settings toggle)
- **Profiles** — driver and constructor career totals from Jolpica
- **Iconic moments** — eight famous races with stories, key numbers, and
  in-app replay links
- **PWA** — installable (`manifest.webmanifest` + `sw.js` + icons).
  Service worker: navigations/index.html network-first (a stale cached
  shell pinning old hashed chunks after a redeploy was the 2026-12-25
  "track map doesn't work on Vercel" root cause — fixed, with the cache
  name stamped per build and old caches purged on activate), hashed
  `assets/` chunks cache-first, API network-first with cache fallback,
  so Drive/Game/Simulator and the last saved data work offline.
  `vercel.json` sends no-cache for `index.html`/`sw.js` and immutable
  caching for hashed assets
- Season selector 1950–2026 and race selector; English/Myanmar toggle

## Performance (code-splitting)

The build is code-split: a small `index.html` shell plus hashed chunks
in `assets/`. Heavy tabs load on demand — ML payload (Prediction /
Simulator), Three.js (Drive 3D / Game), Telemetry, Analysis, Profiles
and Weekend — so first load is only the track-map + race shell.

- Before: single-file `index.html` of 1,843,930 bytes, all parsed up front
- After: `index.html` 2,954 bytes + first-load JS 432,243 bytes
  (gzip about 140 KB) + CSS 37,506 bytes; the remaining chunks
  (about 1.5 MB) load only when
  their tab is opened

Chunk URLs are relative, so the same build works at the GitHub Pages
subpath (`/f1-analysis/`), on Vercel, and from any static folder.

## Standalone limit (rooms & leaderboard)

This repo is the standalone static export (GitHub Pages / Vercel). It
calls the free Jolpica and OpenF1 APIs directly from the browser (both
allow CORS) and has **no backend**. Rooms, leaderboard laps, ghost
traces and career progress are therefore stored in this browser's
`localStorage` only: a room code created here opens on this
device/browser and does **not** sync to a friend's device. The app
labels this in the Game tab. Cross-device async rooms need a server
(the Muse Space version has one); real-time wheel-to-wheel racing
would need a paid always-on server and is not faked anywhere.

## ML model

Real models trained offline on free Jolpica results + qualifying data,
2014–2026 (5,611 driver-race rows, 275 races), exported to run in the
browser — no server, no API key.

- Win and podium: logistic regression + gradient-boosting ensemble
- DNF risk: logistic regression + gradient boosting
- Finishing position: ridge regression
- 30 pre-race features only (grid, qualifying gap to pole, teammate
  qualifying delta, driver and team form, circuit history, season
  points, experience, …) — nothing from the race itself leaks in
- The shipped model is trained on 2014–2025, so every 2026 prediction in
  the app is out-of-sample

Honest backtest (train 2014–2023, test 2024–2026, 71 races):

- Winner top-1 pick: model **53.5%** vs pole-sitter baseline **59.2%** —
  for picking one winner, simply picking pole beats the model. The
  model's value is the full probability distribution for every driver,
  and it is well calibrated (predicted 13.8% → actual 13.4%; predicted
  49.6% → actual 50.0%)
- Podium precision@3: 67.1%, the same as the grid top-3 baseline
- Finishing-position MAE: model **3.15** places vs grid-order baseline
  **3.27**
- On 2026 alone (23 races, out-of-sample): model top-1 **69.6%** vs
  pole 65.2%

Limitations: free data has no live weather or telemetry for prediction,
and safety cars and DNFs are largely unpredictable. Probabilities are
model estimates, not certainties. Monte Carlo car factors and fantasy
prices are illustrative formulas on top of the ML/Elo inputs, labelled
as such in the app.

## Data and honesty notes

- Race data: free [Jolpica/Ergast API](https://api.jolpi.ca/ergast/f1/),
  fetched directly from the browser — no account, no API key
- Telemetry: free historical [OpenF1 API](https://api.openf1.org/v1/)
  (2023+; real-time is paid there and is skipped, free-only). OpenF1 is
  unofficial and not affiliated with Formula 1
- Race/season data is Jolpica/Ergast, CC BY-NC-SA 4.0
- Circuit weather: [Open-Meteo](https://open-meteo.com/) (CC BY 4.0);
  rain radar tiles: [RainViewer](https://www.rainviewer.com/) —
  coverage varies by region and the frame time is shown in the app
- Highlights link out to a search on the official Formula 1 YouTube
  channel; no video is embedded or copied
- This is an unofficial fan project, not affiliated with Formula 1,
  the FIA or any team
- Circuit outlines: [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits)
  (MIT, © Tomislav Bacinger)
- Intra-lap car position and speed on the track map are constant-speed
  estimates from lap timing, labelled as such in the app — not GPS
  telemetry. Engine sound is synthesized (from real RPM in the
  Telemetry tab, from an estimate elsewhere), not recorded audio. Tyre
  compound in the Jolpica views is not in the free data and is shown as
  unknown rather than guessed (real compounds appear in Telemetry).
- The 3D Drive car is an original detailed procedural Three.js build
  (lofted bodywork, halo, wings, wide slicks) with generic liveries —
  no team liveries or logos. Trackside models (trees, barriers, fences,
  cones, tyres, floodlights) are open-source [Kenney](https://kenney.nl)
  assets — Racing Kit 2.0 and Nature Kit 2.1, **CC0 1.0** — bundled as
  GLB files in `src/models/`, lazy-loaded with the 3D chunk. Pit
  buildings, grandstands and the start gantry are procedural.
- Drive mode and Race Weekend are arcade simulations on the real
  circuit shape, not real car physics or telemetry. DRS zones in Drive
  mode are approximated; Race Weekend qualifying/race pace, flags, pit
  times and penalties are simulated, not real F1 data. Career AI
  benchmark laps are arcade targets derived from circuit length, not
  real F1 times.

## Android

`releases/F1-Analysis-v1.0-debug.apk` (16,959 bytes) is a minimal
WebView shell that opens the live GitHub Pages site full-screen, with a
bundled offline page when there is no connection. It is a debug build
and has **not been tested on a real phone** yet. `android/` holds its
source; `capacitor.config.ts` + [ANDROID.md](ANDROID.md) describe the
fully bundled offline Capacitor path.

## Run it

Serve the folder over HTTP — **opening `index.html` as a `file://` URL
no longer works**, because the code-split chunks are ES modules and
browsers block module loading from `file://`:

```sh
bun install
bun run build        # rebuilds index.html + assets/ chunks from src/
bunx serve .         # or: python3 -m http.server
# then open http://localhost:3000 (serve) or http://localhost:8000
```

`bun run typecheck` runs the TypeScript check. CI (GitHub Actions,
free tier, no secrets) runs install with the frozen lockfile,
typecheck, build, a committed-build drift check
(`git diff --exit-code index.html assets/`) and a size report on every
push and pull request to `main` — so commit the rebuilt `index.html`
and `assets/` together with any `src/` change.

## Deploy on Vercel

The repo is Vercel-ready — no environment variables, no extra setup:

1. In Vercel, **Add New → Project** and import `han090-cs/f1-analysis`
2. Leave every setting at its default and click **Deploy**

`vercel.json` already declares the framework (none/static), the Bun
version, `bun install` and `bun run build`, so the import deploys as-is.
The same build also powers the GitHub Pages site above.

## Licence

MIT — see [LICENSE](LICENSE). Circuit outline data keeps its own MIT
licence and attribution above; Kenney 3D models are CC0 1.0; the car is an original procedural build.
