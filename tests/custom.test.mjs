// Console edits (localStorage, also what a backup or a synced Gist restores) are applied by js/custom.js.
// Ids and phase keys end up in markup and selectors, so a crafted document can't bring in odd ones.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
const M = '"><i class="pwn"></i>';

function apply(custom) {
  const store = { "j-custom": JSON.stringify(custom) };
  const ctx = vm.createContext({ console, window: {}, document: { title: "", getElementById: () => null },
    localStorage: { getItem: k => store[k] ?? null },
    PROFILE: { key: "j", end: "2029-09-01" }, TEXT: {}, COUNTDOWNS: [], HARD: [], DAILY: {}, LX: [], LINKS: {},
    PHASES: [{ k: "p1", code: "PH 1", name: "One" }], PLAN: [{ id: "how", h: "How" }],
    APPLY: { countries: [], timeline: [] }, ITEMS: [{ id: "A1", phase: "p1", title: "First" }], RES: [] });
  ctx.window = ctx;
  vm.runInContext(read("js/custom.js"), ctx);
  return JSON.parse(JSON.stringify(vm.runInContext("({ITEMS,PHASES,PLAN,APPLY})", ctx)));
}

test("custom items, phases, plan and timeline can't bring in ids or phase keys with markup", () => {
  const r = apply({
    items: { ["Z9" + M]: { title: "Bad id", phase: "p1" }, Z8: { title: "Bad phase", phase: "p1" + M }, Z7: { title: "Fine", phase: "p1" }, A1: { id: "A1" + M, phase: "p9" } },
    phases: { p1: { k: "p1" + M, name: "Renamed" } },
    plan: { how: { id: "how" + M, h: "How it works" } },
    apply: { timeline: [["Jan", "Step", "A1" + M, "p1", 1], ["Feb", "Good", "A1", "p1", 0]] },
  });
  assert.deepEqual(r.ITEMS.map(i => [i.id, i.phase]), [["A1", "p1"], ["Z7", "p1"]]);
  assert.deepEqual(r.PHASES.map(p => [p.k, p.name]), [["p1", "Renamed"]]);
  assert.deepEqual(r.PLAN.map(p => [p.id, p.h]), [["how", "How it works"]]);
  assert.deepEqual(r.APPLY.timeline.map(t => t[1]), ["Good"]);
});

test("templates escape ids and phase keys", () => {
  const app = read("js/app.js");
  const raw = [...app.matchAll(/\$\{(i\.id|i\.phase|p\.k|s\.id|s\.phase|id|ph|c\.ph|g\.ph|dm\.k|PH\[i\.phase\]\.code)\}/g)].map(m => m[0]);
  assert.deepEqual(raw, []);
});
