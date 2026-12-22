// The example programs on the build pages, run on the simulated Uno: the compiled .hex files, not a copy of their logic.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
const ctx = vm.createContext({ performance, programs: {}, JOURNAL_PROGRAM: p => { ctx.programs[p.id] = p; } });
for (const f of ["vendor/avr.js", "data/builds/a1.program.js", "data/builds/a2.program.js", "data/builds/a3.program.js"]) vm.runInContext(read(f), ctx);
const sim = vm.runInContext("AvrSim", ctx), hex = id => ctx.programs[id].hex;

test("the page shows the source its program was compiled from", () => {
  for (const id of ["a1", "a2", "a3"]) {
    const p = ctx.programs[id.toUpperCase()], lf = s => s.replace(/\r/g, "");
    assert.equal(p.source, lf(read(`sim/sketches/${id}/${id}.ino`))); assert.equal(p.hex, lf(read(`sim/sketches/${id}/${id}.hex`)));
  }
});

test("A1: a bouncing press counts once and moves the light one place", () => {
  let out = ""; const uno = sim.createUno(hex("A1"), { onSerial: c => { out += c; } });
  uno.drive(2, true); uno.run(50); assert.equal(uno.pin(2), "pullup"); assert.equal(uno.pin(11), "high");
  for (const [level, ms] of [[0, 1], [1, 1], [0, 2], [1, 1], [0, 60]]) { uno.drive(2, level); uno.run(ms); }
  uno.run(40);
  assert.match(out, /press 1, changes seen on the pin: 5/); assert.ok(!/press 2/.test(out));
  assert.deepEqual([11, 10, 9, 8].map(p => uno.pin(p)), ["low", "high", "low", "low"]);
});

test("A2: the shift register shows the count the program prints", () => {
  let out = ""; const hi = p => () => uno.pin(p) === "high";
  const chip = sim.shift595({ data: hi(11), clock: hi(12), latch: hi(8) });
  const uno = sim.createUno(hex("A2"), { onSerial: c => { out += c; }, onChange: () => chip.update() });
  uno.run(400 * 5 + 100); assert.equal(chip.out, 5); assert.match(out, /5 = 00000101/);
});

test("A3: every good chip passes its own test, fails another's, and a dead gate is found", () => {
  const run = (type, ask, dead = -1) => {
    let out = "", busy = false;
    const pinOf = [0, 7, 6, 5, 4, 3, 2, 0, 13, 12, 11, 10, 9, 8];
    const settle = () => { if (busy) return; busy = true; for (const [p, v] of sim.gateOutputs(type, q => uno.pin(pinOf[q]) === "high", dead)) uno.drive(pinOf[p], v); busy = false; };
    const uno = sim.createUno(hex("A3"), { onSerial: c => { out += c; }, onChange: () => uno && settle() });
    uno.run(30); uno.say(ask + "\n"); uno.run(900); return out;
  };
  for (const t of Object.keys(sim.LOGIC)) assert.match(run(t, t.slice(4)), new RegExp(t + ": PASS"), t);
  assert.match(run("74HC08", "32"), /74HC32: FAIL/);
  const bad = run("74HC00", "00", 1); assert.match(bad, /gate 2, pin 6: wanted 1, got 0/); assert.match(bad, /74HC00: FAIL/);
  assert.match(run("74HC00", "99"), /don't know that type/);
});

test("a file that isn't a program for the Uno is refused with a reason", () => {
  assert.throws(() => sim.parseHex("hello"), /Intel HEX/);
  assert.throws(() => sim.parseHex(":0100000000FE\n"), /checksum/);
  assert.throws(() => sim.parseHex(":00000001FF"), /no program/);
});
