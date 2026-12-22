// Builds src/flight.js, three.js and drone.glb into one plain script, ../vendor/scene.js (global: FlightScene).
// A plain script with the model inside also works when index.html is opened straight from a folder.
import { defineConfig } from "vite";
export default defineConfig({
  assetsInclude: ["**/*.glb"],
  build: {
    outDir: "../vendor", emptyOutDir: false, target: "es2022",
    lib: { entry: "src/flight.js", formats: ["iife"], name: "FlightScene", fileName: () => "scene.js" },
    rolldownOptions: { output: { minify: true, postBanner: "/* Built from scene/ (npm run build). Includes three.js 0.188.0, @license MIT, Copyright 2010-2026 Three.js Authors */" } },
  },
});
