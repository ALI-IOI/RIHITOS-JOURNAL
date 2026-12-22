// The Gist must be read before it is written: otherwise a failed first read, followed by an edit, would replace the
// cloud copy with whatever this browser holds. Runs the sync block of js/app.js on its own with a fake GitHub.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const app = fs.readFileSync(new URL("../js/app.js", import.meta.url), "utf8");
const block = app.slice(app.indexOf("/* ---------- private Gist sync ---------- */"), app.indexOf("/* ---------- artifact database hook"));

function world({ remote, failReads = 0, failWrites = 0, slow = 0 }) {
  const calls = [], timers = [], ls = { g: JSON.stringify({ token: "t", id: "abc123456" }) };
  const localStorage = { getItem: k => ls[k] ?? null, setItem: (k, v) => { ls[k] = v; }, removeItem: k => { delete ls[k]; } };
  const fetch = async (url, opt = {}) => {
    const method = opt.method || "GET"; calls.push(method);
    if (method === "GET" && failReads-- > 0) return { ok: false, status: 502 };
    if (method !== "GET") { const body = opt.body; if (slow) await new Promise(r => setTimeout(r, slow)); if (failWrites-- > 0) return { ok: false, status: 502 }; opt = { body }; }
    if (method !== "GET") remote = JSON.parse(JSON.parse(opt.body).files["journal.json"].content);
    return { ok: true, status: 200, json: async () => ({ id: "abc123456", files: { "journal.json": { content: JSON.stringify(remote) } } }) };
  };
  const local = { v: 1, progress: { A2: { status: 1, u: 5 } }, parts: {}, daily: {}, pins: {} };
  const merge = o => { for (const [k, x] of Object.entries(o.progress || {})) if (!local.progress[k] || x.u > local.progress[k].u) local.progress[k] = x; return {}; };
  const api = new Function("GKEY", "localStorage", "fetch", "document", "val", "bundle", "mergeBundle", "PROFILE", "mode", "setSync", "prog", "daily", "parts", "pins", "location", "setTimeout", "clearTimeout", "setInterval",
    block + "\nreturn {markDirty,pullGist,pushGist};")("g", localStorage, fetch, { getElementById: () => null, addEventListener() {}, hidden: false }, () => "", () => local, merge, { title: "J" }, "local", () => {}, local.progress, local.daily, local.parts, local.pins, { reload() {} }, f => { timers.push(f); return timers.length; }, () => {}, () => {});
  return { api, calls, local, remote: () => remote, tick: async () => { while (timers.length) await timers.shift()(); } };
}
const settle = () => new Promise(r => setTimeout(r, 20));
const cloud = () => ({ v: 1, progress: { A1: { status: 2, notes: "months of work", u: 9 } }, parts: {}, daily: {}, pins: {} });

test("an edit after a failed first read doesn't overwrite the cloud copy", async () => {
  const w = world({ remote: cloud(), failReads: 1 }); await settle();
  w.api.markDirty(); await w.tick(); await settle();
  assert.equal(w.remote().progress.A1?.notes, "months of work");
  assert.equal(w.remote().progress.A2?.status, 1, "and once the gist can be read, the edit goes up too");
});
test("while the gist can't be read, nothing at all is written", async () => {
  const w = world({ remote: cloud(), failReads: 99 }); await settle();
  w.api.markDirty(); await w.tick(); await w.api.pushGist(); await settle();
  assert.ok(!w.calls.includes("PATCH")); assert.deepEqual(w.remote(), cloud());
});
test("a file this version doesn't understand is left alone", async () => {
  const newer = { v: 4, tables: { task: [{ id: "A1" }] } }, w = world({ remote: newer }); await settle();
  w.api.markDirty(); await w.tick(); await settle();
  assert.deepEqual(w.remote(), newer);
});
test("a normal sync still merges and pushes", async () => {
  const w = world({ remote: cloud() }); await settle();
  assert.deepEqual(Object.keys(w.remote().progress).sort(), ["A1", "A2"]);
});
test("an edit made while a push is on its way is sent too", async () => {
  const w = world({ remote: cloud(), slow: 30 }); await new Promise(r => setTimeout(r, 80));
  w.local.progress.B1 = { status: 1, u: 20 }; const going = w.api.pushGist(); w.local.progress.B2 = { status: 1, u: 21 }; w.api.markDirty(); await w.tick(); await going; await w.tick(); await new Promise(r => setTimeout(r, 80));
  assert.ok(w.remote().progress.B1 && w.remote().progress.B2);
});
test("a Console edit whose push failed goes up at the next read", async () => {
  const w = world({ remote: cloud() }); await settle(); w.local.custom = { u: 30, profile: { title: "EDITED" } };
  await w.api.pullGist(); await settle(); assert.equal(w.remote().custom?.profile.title, "EDITED");
});
