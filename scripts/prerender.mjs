// Writes static HTML for every URL, so crawlers and slow connections get real content.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { render, themeScript, jsonLd } from "../dist-ssr/entry-server.js";
import { fillMeta, home, system } from "./meta.mjs";

const template = readFileSync("dist/index.html", "utf8");
const pages = [
  { path: "/", ...home },
  // Legacy URLs keep working on any static host.
  ...["/about", "/experience", "/recognitions"].map((path) => ({ path, ...home })),
  { path: "/system", ...system },
];

for (const page of pages) {
  const html = fillMeta(template, page)
    .replace("<!--theme-->", `<script>${themeScript}</script>`)
    .replace("<!--jsonld-->", `<script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll("<", "\\u003c")}</script>`)
    .replace("<!--app-->", () => render(page.path));
  const dir = `dist${page.path === "/" ? "" : page.path}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
}
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered ${pages.length} pages`);
