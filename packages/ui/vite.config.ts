import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: "src/index.ts", formats: ["es"], fileName: "index", cssFileName: "styles" },
    rollupOptions: { external: [/^react($|\/)/, /^react-dom($|\/)/, /^@radix-ui\//, "class-variance-authority"] },
    sourcemap: true,
  },
});
