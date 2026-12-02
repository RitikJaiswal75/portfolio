import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { fillMeta, home, system } from "./scripts/meta.mjs";

// The build leaves the placeholders for prerender.mjs; the dev server has to fill them itself.
const devMeta: Plugin = {
  name: "dev-meta",
  apply: "serve",
  transformIndexHtml: (html, ctx) => (ctx.server ? fillMeta(html, ctx.originalUrl?.startsWith("/system") ? system : home) : html),
};

export default defineConfig({
  plugins: [react(), devMeta],
  ssr: { noExternal: ["@ritik/ui"] },
});
