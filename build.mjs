// Build the standalone single-file index.html for GitHub Pages.
// Bundles src/main.tsx (React app) + Tailwind CSS and inlines both.
import tailwind from "bun-plugin-tailwind";

const result = await Bun.build({
  entrypoints: ["./src/main.tsx"],
  minify: true,
  target: "browser",
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [tailwind],
});
if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}
let js = "", css = "";
for (const out of result.outputs) {
  const text = await out.text();
  if (out.path.endsWith(".css")) css += text;
  else js += text;
}
const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="color-scheme" content="dark" />
    <meta name="theme-color" content="#0e0e12" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <link rel="manifest" href="manifest.webmanifest" />
    <link rel="icon" href="icon-192.png" />
    <link rel="apple-touch-icon" href="icon-192.png" />
    <meta name="description" content="F1 Analysis — race data analysis, ML predictions, telemetry, track replay, 2D+3D drive game, career, Monte Carlo simulator, fantasy and era comparison. Free data, English and Myanmar." />
        <title>F1 Analysis</title>
    <style>${css}</style>
  </head>
  <body>
    <div data-app-root></div>
    <script>${js.replaceAll("</script", "<\\/script")}</script>
  </body>
</html>
`;
await Bun.write("./index.html", html);
console.log("index.html bytes:", html.length, "js:", js.length, "css:", css.length);
