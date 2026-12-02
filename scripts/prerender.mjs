// Writes static HTML for every URL, so crawlers and slow connections get real content.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { render, themeScript, jsonLd } from "../dist-ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
const home = {
  title: "Ritik Jaiswal, Senior Software Engineer (Frontend)",
  description: "Ritik Jaiswal is a Senior Software Engineer at Moody’s Analytics who builds frontend systems with React, Vue and TypeScript.",
};
const pages = [
  { path: "/", canonical: "/", ...home },
  // Legacy URLs keep working on any static host.
  ...["/about", "/experience", "/recognitions"].map((path) => ({ path, canonical: "/", ...home })),
  { path: "/system", canonical: "/system/", title: "Design system, Ritik Jaiswal", description: "Tokens and accessible React components behind ritik.cc." },
];

for (const page of pages) {
  const html = template
    .replaceAll("%TITLE%", page.title)
    .replaceAll("%DESCRIPTION%", page.description)
    .replaceAll("%CANONICAL%", `https://ritik.cc${page.canonical}`)
    .replace("<!--theme-->", `<script>${themeScript}</script>`)
    .replace("<!--jsonld-->", `<script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll("<", "\\u003c")}</script>`)
    .replace("<!--app-->", () => render(page.path));
  const dir = `dist${page.path === "/" ? "" : page.path}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
}
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered ${pages.length} pages`);
