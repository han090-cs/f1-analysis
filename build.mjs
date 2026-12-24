// Build the standalone single-file index.html for GitHub Pages.
// Bundles src/main.tsx (React app) + Tailwind CSS and inlines both.
import tailwind from "bun-plugin-tailwind";

const result = await Bun.build({
  entrypoints: ["./src/main.tsx"],
  minify: true,
  target: "browser",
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
    <meta name="description" content="F1 Analysis — Formula 1 race data analysis with ML race predictions, a driveable car on real circuits, track map replay, synthesized engine sound, iconic moments and season statistics. Free Jolpica/Ergast data, English and Myanmar." />
    <link rel="icon" href="data:," />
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
