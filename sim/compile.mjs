// Compiles sketches/*/*.ino for the Uno with arduino-cli (which has to be on the PATH, with the arduino:avr core) and
// writes, for each, sketches/<id>/<id>.hex and ../data/builds/<id>.program.js: the source and the program together, so
// what the page shows is what it runs. Usage: node compile.mjs [a1 a2 …]
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const here = import.meta.dirname, ids = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(join(here, "sketches"));
for (const id of ids) {
  const dir = join(here, "sketches", id), out = mkdtempSync(join(tmpdir(), "sketch-"));
  try {
    console.log(execFileSync("arduino-cli", ["compile", "--fqbn", "arduino:avr:uno", "--warnings", "all", "--output-dir", out, dir], { encoding: "utf8" }).trim());
    const hex = readFileSync(join(out, `${id}.ino.hex`), "utf8").replace(/\r/g, "").trim() + "\n", source = readFileSync(join(dir, `${id}.ino`), "utf8").replace(/\r/g, "");
    writeFileSync(join(dir, `${id}.hex`), hex);
    writeFileSync(join(here, "..", "data", "builds", `${id}.program.js`), `/* made by sim/compile.mjs from sim/sketches/${id}/${id}.ino; change that and compile again.\n   "hex" holds the compiled sketch with parts of the Arduino AVR core 1.8.8 (LGPL-2.1 or later, vendor/LGPL-2.1.txt) and of avr-libc\n   (vendor/avr-libc-LICENSE.txt). To use another version of either, install it and run sim/compile.mjs. */\nJOURNAL_PROGRAM(${JSON.stringify({ id: id.toUpperCase(), source, hex }, null, 1)});\n`);
  } finally { rmSync(out, { recursive: true, force: true }); }
}
