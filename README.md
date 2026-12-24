# F1 Analysis

Formula 1 race data analysis in a single page — ML race predictions, a
driveable car on real circuit outlines, track-map race replay with
synthesized engine sound, lap/pit/tyre analysis, iconic moments, and
season-wide statistics. English first, with a Myanmar language toggle in
the app.

**Live:** https://han090-cs.github.io/f1-analysis/

## Features

- **Track map replay** (first tab) — real circuit outlines with one
  labelled dot per driver, play/pause/restart, 0.25x–8x speeds including
  slow motion, lap scrubber, timing tower, camera follow, and
  synthesized engine sound (Web Audio, off by default)
- **Race view** — lap-time chart (clean/raw), gap to leader computed from
  cumulative lap times, position chart, stint bars, pit-stop analysis,
  fastest-lap table, grid-to-finish gain/loss, head-to-head driver
  compare, favourite-driver pin, chart PNG export
- **Analysis tab** — median clean-lap pace, consistency (SD/IQR, box
  plot), stint degradation slopes with R², fuel-corrected pace estimate,
  undercut/overcut gap swing, pit strategy classification, qualifying
  gap-to-pole, grid-vs-finish correlation, closest battles, and a
  transparent app-defined driver rating
- **Prediction tab (ML)** — win %, podium %, predicted finish and DNF
  risk per driver for every 2026 race, plus a grid what-if that re-runs
  the model live in the browser when you change a driver's grid slot
- **Drive mode** — drive a top-down F1 car around the real circuit
  outline (keyboard WASD/arrows or on-screen touch pedals and steering),
  lap/sector/best-lap timing, camera follow, engine sound tied to RPM,
  and a car customizer: body colour, livery stripe, wing colour/style,
  driver number and team name, saved on your device
- **Iconic moments** — eight famous races with stories, key numbers, and
  in-app replay links
- **Season view** — standings, points progression, calendar,
  wins/podiums/poles/DNF reliability table, teammate head-to-head
  scorecards, constructor qualifying pace ranking
- Season selector 1950–2026 and race selector; English/Myanmar toggle;
  dark F1 timing-tower design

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
  and it is well calibrated (predicted 13.8% → actual 13.4%;
  predicted 49.6% → actual 50.0%)
- Podium precision@3: 67.1%, the same as the grid top-3 baseline
- Finishing-position MAE: model **3.15** places vs grid-order baseline
  **3.27**
- On 2026 alone (23 races, out-of-sample): model top-1 **69.6%** vs
  pole 65.2%

Limitations: free data has no weather, tyre compound or telemetry, and
safety cars and DNFs are largely unpredictable. Probabilities are model
estimates, not certainties.

## Data and honesty notes

- Race data: free [Jolpica/Ergast API](https://api.jolpi.ca/ergast/f1/),
  fetched directly from the browser — no account, no API key
- Circuit outlines: [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits)
  (MIT, © Tomislav Bacinger)
- Intra-lap car position and speed on the track map are constant-speed
  estimates from lap timing, labelled as such in the app — not GPS
  telemetry. Engine sound is synthesized from estimated speed/RPM, not
  recorded audio. Tyre compound is not in the free data and is shown as
  unknown rather than guessed.
- Drive mode is an arcade simulation on the real circuit shape, not real
  car physics or telemetry.

## Run it

Open `index.html` in a browser, or serve the folder:

```sh
bun install
bun run build   # rebuilds the single-file index.html from src/
```

## Deploy on Vercel

The repo is Vercel-ready — no environment variables, no extra setup:

1. In Vercel, **Add New → Project** and import `han090-cs/f1-analysis`
2. Leave every setting at its default and click **Deploy**

`vercel.json` already declares the framework (none/static), the Bun
version, `bun install` and `bun run build`, so the import deploys as-is.
The same build also powers the GitHub Pages site above.

## Licence

MIT — see [LICENSE](LICENSE). Circuit outline data keeps its own MIT
licence and attribution above.
