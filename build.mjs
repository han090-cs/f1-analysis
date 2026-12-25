// Build the standalone static site for GitHub Pages / Vercel.
// Code-split: a small index.html shell + hashed chunks in assets/.
// Heavy tabs (ML prediction/simulator, Three.js drive, telemetry,
// analysis, game, profiles, weekend) are lazy chunks loaded on demand,
// so first load is only the track-map + race shell.
// Relative publicPath is mandatory: GitHub Pages serves this repo under
// the /f1-analysis/ subpath. The entry chunk itself lives in assets/, so
// chunk imports resolve relative to it ("./chunk-*.js" -> assets/chunk-*.js).
// publicPath "./assets/" here would double the folder (assets/assets/*.js,
// verified 404 in a real browser), so "./" is the correct relative value.
import { rm } from "node:fs/promises";
import tailwind from "bun-plugin-tailwind";

// Clean stale hashed chunks so committed assets/ never accumulates.
await rm("./assets", { recursive: true, force: true });

const result = await Bun.build({
  entrypoints: ["./src/main.tsx"],
  outdir: "./assets",
  splitting: true,
  minify: true,
  target: "browser",
  format: "esm",
  publicPath: "./",
  naming: "[name]-[hash].[ext]",
  define: { "process.env.NODE_ENV": '"production"' },
  loader: { ".glb": "file" },
  plugins: [tailwind],
});
if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

let entryJs = "";
let entryCss = "";
const chunks = [];
for (const out of result.outputs) {
  const name = out.path.split("/").pop() ?? out.path;
  chunks.push({ name, bytes: out.size, kind: out.kind });
  if (out.kind === "entry-point" && name.endsWith(".js")) entryJs = name;
  if (name.endsWith(".css")) entryCss = name;
}
if (!entryJs) {
  console.error("No entry JS chunk produced", chunks);
  process.exit(1);
}

const title = "F1 Analysis — Race Data, ML Predictions, Telemetry & Track Replay";
const description =
  "Free Formula 1 analysis: track-map race replay, OpenF1 telemetry compare, ML race predictions with honest backtests, championship what-if, sprint results, circuit weather and a 2D/3D drive game. English and Myanmar, no account or API key.";
const canonical = "https://han090-cs.github.io/f1-analysis/";

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="color-scheme" content="dark" />
    <meta name="theme-color" content="#121110" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <link rel="manifest" href="manifest.webmanifest" />
    <link rel="icon" href="icon-192.png" />
    <link rel="apple-touch-icon" href="icon-192.png" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${canonical}og.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="F1 Analysis — dark timing-screen design with a circuit outline" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${canonical}og.png" />
    ${entryCss ? `<link rel="stylesheet" href="./assets/${entryCss}" />` : ""}
  </head>
  <body>
    <div data-app-root></div>
    <noscript>
      <p style="font-family:system-ui,sans-serif;padding:2rem;color:#ede9df;background:#121110">
        F1 Analysis needs JavaScript: it fetches free Jolpica/OpenF1 race data in your browser
        (no account, no API key) and draws the track map, telemetry and ML predictions locally.
        Please enable JavaScript to use it.
      </p>
    </noscript>
    <script type="module" src="./assets/${entryJs}"></script>
  </body>
</html>
`;
await Bun.write("./index.html", html);

// Stamp the service-worker cache name with the entry hash so every release
// purges the previous cache (stale-shell root cause, 2026-12-25).
try {
  const sw = await Bun.file("./sw.js").text();
  const stamped = sw.replace(/const CACHE = "f1-analysis-[^"]+";/, `const CACHE = "f1-analysis-${entryJs.replace(/\.js$/, "")}";`);
  if (stamped !== sw) await Bun.write("./sw.js", stamped);
} catch { /* sw.js optional */ }

chunks.sort((a, b) => b.bytes - a.bytes);
let total = 0;
for (const c of chunks) {
  total += c.bytes;
  console.log(`${c.kind.padEnd(12)} ${String(c.bytes).padStart(9)}  assets/${c.name}`);
}
const entry = chunks.find((c) => c.name === entryJs);
const css = chunks.find((c) => c.name === entryCss);
console.log(
  `index.html bytes: ${Buffer.byteLength(html)}  first-load JS: ${entry?.bytes ?? 0}  first-load CSS: ${css?.bytes ?? 0}  total chunks: ${total} (${chunks.length} files)`,
);
