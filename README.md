# F1 Analysis

Formula 1 race data analysis in a single page — lap charts, gap and position
traces, pit-stop and tyre-degradation analysis, a track-map race replay with
synthesized engine sound, iconic moments, and season-wide statistics.
English first, with a Myanmar language toggle in the app.

**Live:** https://han090-cs.github.io/f1-analysis/

## Features

- **Race view** — lap-time chart (clean/raw), gap to leader computed from
  cumulative lap times, position chart, stint bars, pit-stop analysis,
  fastest-lap table, grid-to-finish gain/loss, head-to-head driver compare,
  favourite-driver pin, chart PNG export
- **Track map replay** — real circuit outlines with one labelled dot per
  driver, play/pause/restart, 0.25x–8x speeds including slow motion, lap
  scrubber, timing tower, camera follow, and synthesized engine sound
  (Web Audio, off by default)
- **Analysis tab** — median clean-lap pace, consistency (SD/IQR, box plot),
  stint degradation slopes with R², fuel-corrected pace estimate,
  undercut/overcut gap swing, pit strategy classification, qualifying
  gap-to-pole, grid-vs-finish correlation, closest battles, and a
  transparent app-defined driver rating
- **Iconic moments** — eight famous races with stories, key numbers, and
  in-app replay links
- **Season view** — standings, points progression, calendar, wins/podiums/
  poles/DNF reliability table, teammate head-to-head scorecards, constructor
  qualifying pace ranking
- Season selector 1950–2026 and race selector; Myanmar/English toggle

## Data and honesty notes

- All race data comes from the free [Jolpica/Ergast API](https://api.jolpi.ca/ergast/f1/)
  — no account, no API key. The browser fetches it directly.
- Circuit outlines: [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits)
  GeoJSON (MIT, © Tomislav Bacinger), embedded in `src/circuits-data.ts`.
- Free data has no GPS telemetry: race order and gaps are real lap timing,
  but a car's position within a lap is a constant-speed estimate, and the
  engine sound is synthesized from estimated speed — both labelled in-app.
- Tyre compound is not in the free data and is shown as unknown, never guessed.
- Estimates (degradation, fuel correction, overtakes, safety-car periods,
  driver rating) are labelled with their method in the app.

## Run it

Open `index.html` in a browser, or serve the folder with any static host
(GitHub Pages works as-is). An internet connection is needed for the
Jolpica API and fonts.

The React/TypeScript source is in `src/`; `index.html` is the prebuilt
single-file bundle of that source.

## Licence

MIT — see [LICENSE](LICENSE).
