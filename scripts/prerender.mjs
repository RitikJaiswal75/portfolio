// Writes static HTML for every URL, so crawlers and slow connections get real content.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { render, themeScript, jsonLd } from "../dist-ssr/entry-server.js";
import { fillMeta, home } from "./meta.mjs";

// Inline the stylesheet (about 8 kB gzipped) and preload the Latin fonts, so text paints sooner and shifts less.
const fonts = readdirSync("dist/assets")
  .filter((f) => /-latin-(wdth|wght)-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join("");
const template = readFileSync("dist/index.html", "utf8").replace(
  /<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/,
  (_, file) => `${fonts}<style>${readFileSync(`dist/${file}`, "utf8")}</style>`,
);
if (!template.includes("<style>") || !fonts) throw new Error("stylesheet or fonts were not inlined");
// Set GOOGLE_SITE_VERIFICATION in Cloudflare Pages to verify the site in Search Console.
const token = process.env.GOOGLE_SITE_VERIFICATION?.trim();
if (token && !/^[\w-]+$/.test(token)) throw new Error("GOOGLE_SITE_VERIFICATION must be only the content value of Google's meta tag");
const verification = token ? `<meta name="google-site-verification" content="${token}">` : "";
const pages = [
  { path: "/", ...home },
  // Legacy URLs keep working on any static host.
  ...["/about", "/experience", "/recognitions"].map((path) => ({ path, ...home })),
];

for (const page of pages) {
  const html = fillMeta(template, page)
    .replace("<!--theme-->", `${verification}<script>${themeScript}</script>`)
    .replace("<!--jsonld-->", `<script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll("<", "\\u003c")}</script>`)
    .replace("<!--app-->", () => render(page.path));
  const dir = `dist${page.path === "/" ? "" : page.path}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
}
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered ${pages.length} pages`);
