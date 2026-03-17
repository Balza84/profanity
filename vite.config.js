import { defineConfig } from "vite";

export default defineConfig({
  base: "/allprofanity/",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    open: true,
  },
});
