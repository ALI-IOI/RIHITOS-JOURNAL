// Makes ../vendor/avr.js (global AvrSim: the chip, no page needed) and ../vendor/parts.js (global WokwiParts: the drawn
// parts), plus the licences that have to travel with them.
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";

const made = "/* Built from sim/ (npm run build). ", common = { bundle: true, minify: true, format: "iife", target: "es2022", legalComments: "none" };
await build({ ...common, entryPoints: ["src/chip-entry.js"], globalName: "AvrSim", outfile: "../vendor/avr.js", banner: { js: made + "Includes avr8js 0.21.1, MIT licence, Copyright (c) Uri Shaked; see vendor/sim-LICENSES.txt */" } });
await build({ ...common, entryPoints: ["src/parts-entry.js"], globalName: "WokwiParts", outfile: "../vendor/parts.js", banner: { js: made + "Includes @wokwi/elements 1.9.2 (MIT, Copyright (c) Uri Shaked) and Lit 3.3.3 (BSD-3-Clause, Copyright Google LLC); see vendor/sim-LICENSES.txt */" } });
const lic = (p) => `${p} ${JSON.parse(readFileSync(`node_modules/${p}/package.json`, "utf8")).version}\n${"-".repeat(72)}\n${readFileSync(`node_modules/${p}/LICENSE`, "utf8").replace(/\r/g, "").trim()}\n`;
writeFileSync("../vendor/sim-LICENSES.txt", ["avr8js", "@wokwi/elements", "lit", "lit-html", "lit-element", "@lit/reactive-element"].map(lic).join("\n\n"));
