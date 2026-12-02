import { writeFileSync } from "node:fs";
import { color, font, motion, radius, shadow, space, text } from "../src/tokens.ts";

const vars = (prefix: string, group: Record<string, string>) =>
  Object.entries(group).map(([k, v]) => `  --${prefix}-${k}: ${v};`).join("\n");

const light = vars("color", color.light);
const dark = vars("color", color.dark);

const css = `/* Generated from src/tokens.ts. Do not edit. */
:root {
  color-scheme: light;
${light}
${vars("font", font)}
${vars("text", text)}
${vars("space", space)}
${vars("radius", radius)}
${vars("shadow", shadow)}
${vars("motion", motion)}
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
  color-scheme: dark;
${dark}
  }
}
:root[data-theme="dark"] {
  color-scheme: dark;
${dark}
}
`;
writeFileSync(new URL("../src/styles/tokens.css", import.meta.url), css);
