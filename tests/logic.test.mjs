// The sums and formats behind the extra pages (js/more/logic.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
const ctx = vm.createContext({ TextEncoder, console });
vm.runInContext(read("js/more/logic.js"), ctx);
const JL = vm.runInContext("JL", ctx), own = o => JSON.parse(JSON.stringify(o));

test("CSV: headers, semicolons, quotes, comments, gaps and files that aren't logs", () => {
  const a = JL.parseCsv('time,"roll, deg"\n0,1.5\n10,-2\nstopped,now\n20,\n');
  assert.deepEqual(own(a.names), ["time", "roll, deg"]); assert.equal(a.rows, 3); assert.equal(a.skipped, 1); assert.deepEqual([...a.cols[1]], [1.5, -2, NaN]);
  const b = JL.parseCsv("# from A6\n1;2\n3;4\n"); assert.deepEqual(own(b.names), ["column 1", "column 2"]); assert.equal(b.rows, 2);
  assert.throws(() => JL.parseCsv(""), /empty/); assert.throws(() => JL.parseCsv("just words\nmore words"), /number/);
});

test("serial lines: named, plain, and text", () => {
  assert.deepEqual(own(JL.serialLine("temp:21.5,hum:-3e1")), [["temp", 21.5], ["hum", -30]]);
  assert.deepEqual(own(JL.serialLine("1 2\t3")), [["value 1", 1], ["value 2", 2], ["value 3", 3]]);
  assert.deepEqual(own(JL.serialLine("Press the button.")), []);
});

test("step response: matches the textbook answer for a second-order system", () => {
  const z = .5, w = 4, t = [], y = []; // damping .5, natural frequency 4 rad/s, a step from 0 to 100 at t = 1
  for (let i = 0; i <= 6000; i++) { const s = i / 1000, k = s - 1, wd = w * Math.sqrt(1 - z * z); t.push(s); y.push(k < 0 ? 0 : 100 * (1 - Math.exp(-z * w * k) * (Math.cos(wd * k) + z / Math.sqrt(1 - z * z) * Math.sin(wd * k)))); }
  const r = JL.stepResponse(t, y, { at: 1, target: 100 });
  assert.ok(Math.abs(r.overshoot - 100 * Math.exp(-Math.PI * z / Math.sqrt(1 - z * z))) < .05, `overshoot ${r.overshoot}`);
  assert.ok(Math.abs(r.peakAt - 1 - Math.PI / (w * Math.sqrt(1 - z * z))) < .002); assert.ok(Math.abs(r.rise - 1.64 / w) < .01, `rise ${r.rise}`); assert.ok(r.settle > 1.8 && r.settle < 2.2, `settle ${r.settle}`);
  const down = JL.stepResponse([0, 1, 2, 3, 4, 5, 6], [10, 10, 6, 2, 0, 0, 0], { at: 1, target: 0 }); assert.equal(down.overshoot, 0); assert.ok(down.rise > 0);
  assert.throws(() => JL.stepResponse([0, 1, 2, 3, 4, 5], [1, 1, 1, 1, 1, 1], { target: 1 }), /no step/);
});

test("calendar file: whole days, escaped text, short lines", () => {
  const f = JL.ics([{ id: "x1", date: "2028-12-31", title: "Exam; one, two " + "é".repeat(60) }, { id: "x2", date: "soon", title: "no" }], "J", new Date("2026-12-22T10:00:00Z"));
  assert.match(f, /DTSTART;VALUE=DATE:20281231\r\nDTEND;VALUE=DATE:20290101/); assert.match(f, /SUMMARY:Exam\\; one\\, two/); assert.equal(f.match(/BEGIN:VEVENT/g).length, 1);
  assert.ok(f.split("\r\n").every(l => Buffer.byteLength(l) <= 75)); assert.match(f, /DTSTAMP:20261222T100000Z/);
});

test("ISO weeks at the edges of a year", () => {
  assert.equal(JL.weekId("2026-12-22"), "2026-W52"); assert.equal(JL.weekId("2027-01-03"), "2026-W53"); assert.equal(JL.weekId("2027-01-04"), "2027-W01");
});

test("hours: totals by activity and phase", () => {
  const r = JL.hoursTotals({ "2026-10-05": { s: { 1: 0, 2: 0, 3: 1 } }, "2026-12-05": { s: { 1: 1 } }, junk: { s: { 1: 1 } } }, 30, [["Build"], ["Study"]], [{ name: "Arduino", start: "2026-10-04", end: "2026-11-30" }]);
  assert.deepEqual(own(r), { all: 2, days: 2, by: [["Build", 1], ["Study", 1]], ph: [["Arduino", 1.5], ["Between phases", .5]] });
});

test("weather: nothing set gives no answer, a missing figure is not a go", () => {
  const h = { wind: 4, gust: 9, rain: 0, chance: 10 };
  assert.equal(JL.judge(h, {}).go, null); assert.equal(JL.judge(h, { wind: 5 }).go, true); assert.equal(JL.judge(h, { wind: 5, gust: 8 }).go, false);
  assert.match(JL.judge(h, { gust: 8 }).why[0], /gusts 9 m\/s, limit 8/); assert.equal(JL.judge({ wind: null }, { wind: 5 }).go, null); assert.equal(JL.judge(h, { rain: 0 }).go, true);
});

test("weather: gusts, rain and chance belong to the hour before a time", () => {
  const h = own(JL.hours({ time: [0, 3600, 7200], wind_speed_10m: [2, 6, 3], wind_gusts_10m: [1, 15, 4], precipitation: [9, 0, 2], precipitation_probability: [90, 10, null], is_day: [1, 1, 0] }));
  assert.deepEqual(h, [{ t: 0, wind: 6, gust: 15, rain: 0, chance: 10, sun: 1 }, { t: 3600, wind: 6, gust: 4, rain: 2, chance: null, sun: 1 }]);
});
test("serial lines with spaces round the sign keep their names", () => {
  for (const [line, want] of [["pitch: 4.2", [["pitch", 4.2]]], ["pitch: 4.2, roll: 1.0", [["pitch", 4.2], ["roll", 1]]], ["pitch = 4.2", [["pitch", 4.2]]], ["Temp: 25.3 C", [["Temp", 25.3]]]]) assert.deepEqual(own(JL.serialLine(line)), want, line);
});
test("battery: the last entry of a day counts, and a top-up is not a capacity test", () => {
  const e = (id, mv, x) => ({ id, day: "2026-12-01", kind: "cycle", mv, ...x });
  const r = JL.battery({ cells: 3, mah: 1300 }, [e("bz2", 11400), e("bz1", 12600, { mah: 900 })], { cap: 80 });
  assert.ok(Math.abs(r.cellV - 3.8) < 1e-9); assert.equal(r.left, null); assert.equal(r.retire, false);
});
test("DOI: broken escapes, brackets and old forms", () => {
  assert.equal(JL.doi("10.1000/%E0%A4"), "10.1000/%E0%A4"); assert.equal(JL.doi("10.1002/foo(bar)"), "10.1002/foo(bar)"); assert.equal(JL.doi("(see 10.1002/foo)"), "10.1002/foo");
  const sici = "10.1002/(SICI)1097-0258(19980815/30)17:15/16<1661::AID-SIM968>3.0.CO;2-2"; assert.equal(JL.doi(sici), sici);
});
test("battery: cycles, resistance growth, capacity and damage", () => {
  const log = [{ day: "2027-02-01", kind: "check", mohm: 10 }, { day: "2027-03-01", kind: "cycle" }, { day: "2027-05-01", kind: "cycle", mohm: 21, mv: 11400 }, { day: "2027-05-02", kind: "check", mah: 1700 }];
  const r = JL.battery({ cells: 3, mah: 2200 }, log, { cycles: 0, ohm: 2, cap: 80 });
  assert.equal(r.cycles, 2); assert.ok(Math.abs(r.cellV - 3.8) < 1e-9); assert.ok(r.retire); assert.equal(r.why.length, 2);
  assert.equal(JL.battery({ cells: 3, mah: 2200 }, log.slice(0, 2), { ohm: 2, cap: 80 }).retire, false); assert.ok(JL.battery({ damaged: true }, [], {}).retire);
});

test("DOI: from a link or bare, and nothing else", () => {
  assert.equal(JL.doi("https://doi.org/10.1109/TRO.2021.3075644."), "10.1109/TRO.2021.3075644"); assert.equal(JL.doi("doi:10.1000/a%2Fb"), "10.1000/a/b"); assert.equal(JL.doi("../../x"), null); assert.equal(JL.doi("100%"), null);
  assert.equal(JL.plain("A <i>fast</i> &amp; loose\n title"), "A fast & loose title");
});

test("public snapshot: only ticked kinds, only ticked entries, only the named fields", () => {
  const state = { progress: [{ name: "Arduino", done: 1, all: 16, notes: "secret" }], done: [{ id: "A1", title: "T", date: "", notes: "secret" }], hours: { all: 1.04, by: [["Build", 1]], ph: [] },
    more: { weeks: { a: { week: "2026-W52", moved: "m", pub: 1, private: "secret" }, b: { week: "2026-W51", moved: "secret" }, c: { week: "x", pub: 1, del: 1 } }, crash: { z: { what: "secret", pub: 1 } } } };
  const s = own(JL.snapshot(state, { progress: true, weeks: true }, "2026-12-22"));
  assert.deepEqual(s, { v: 1, made: "2026-12-22", progress: [{ name: "Arduino", done: 1, all: 16 }], weeks: [{ week: "2026-W52", moved: "m" }] });
  assert.ok(!JSON.stringify(JL.snapshot(state, { progress: 1, done: 1, hours: 1, weeks: 1 }, "d")).includes("secret"));
  assert.ok(!JL.scriptFile("JOURNAL_PUBLIC", { x: "</script>" }, "n").includes("</script"));
});

test("the learning map only links things the journal has", () => {
  const J = vm.createContext({}); vm.runInContext(read("data/journal.js"), J);
  const d = vm.runInContext("({items:ITEMS,skills:SKILLS,books:BOOKS,buy:BUY0,phases:MAIN})", J), e = own(JL.graph(d)), ids = new Set([...d.items.map(i => i.id), ...d.books.map(b => b.id)]);
  assert.ok(e.length > 25, String(e.length)); assert.ok(e.every(([a, b]) => ids.has(a) && ids.has(b)));
  assert.ok(e.some(([a, b]) => a === "K1" && b === "E8")); assert.ok(e.some(([a, b]) => a === "BK21" && b === "S1"));
});

test("concepts: the sums under the drawings show what the text says", () => {
  const c = vm.createContext({ module: {} }); vm.runInContext(read("js/more/concepts.js"), c); const C = c.module.exports;
  assert.ok(C.bounce(0).count > 5); assert.equal(C.bounce(5).count, 1); assert.equal(C.bounce(80).count, 0);
  const blend = C.fuse(.98).err, gyro = C.fuse(1).err; assert.ok(blend.mix < blend.gyro / 3 && blend.mix < blend.acc / 2); assert.ok(Math.abs(gyro.mix - gyro.gyro) < 1);
  const end = k => 60 - C.pid(...k).y.at(-1); assert.ok(Math.abs(end([10, 0, 6]) - 6) < .5, "a steady load leaves a gap of load / P"); assert.ok(Math.abs(end([20, 12, 8])) < .5);
  assert.equal(own(C.i2c(0x68, true, true)).map(b => b[1]).join(""), "110100010");
});

test("the published file reads back, and nothing is published by default", () => {
  const load = src => { const c = vm.createContext({}); vm.runInContext(src, c); return own(vm.runInContext("PUBLISHED", c)); };
  const now = load(read("data/public.js")); assert.ok(now.v === 1);
  const text = JL.scriptFile("JOURNAL_PUBLIC", { v: 1, weeks: [{ week: "2026-W52", moved: "</script><b>\u2028x" }] }, "made");
  assert.ok(!text.includes("</script")); assert.equal(load("const PUBLISHED={}; const JOURNAL_PUBLIC=o=>Object.assign(PUBLISHED,o);" + text).weeks[0].moved, "</script><b> x");
});
