// What the first load carries: three.js (about 600 KB) comes on idle, and not at all under reduced motion or Save-Data.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { spawnSync } from "node:child_process";

const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");

test("three.js isn't in the page's first load; the app fetches it when idle, unless motion is reduced or data saved", () => {
  assert.ok(!read("index.html").includes("vendor/three.min.js"));
  const app = read("js/app.js");
  assert.match(app, /if\(REDUCE\|\|\(navigator\.connection&&navigator\.connection\.saveData\)\)\{canvas\.hidden=true; return api;\}/);
  assert.match(app, /s\.src="vendor\/three\.min\.js"/);
  assert.match(app, /requestIdleCallback/);
});

test("the single-file build runs and carries three.js and the fonts, without the CSP its inline scripts would break", () => {
  const py = process.platform === "win32" ? "python" : "python3";
  const r = spawnSync(py, ["tools/build.py"], { cwd: new URL("../", import.meta.url), encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  const out = read("dist/journal.html");
  assert.ok(out.includes("Three.js Authors"), "three.js inline");
  assert.ok(out.includes("data:font/woff2;base64,"), "fonts inline");
  assert.ok(!out.includes("Content-Security-Policy"));
  assert.ok(!/<script[^>]* src="(?:js|data|vendor)\//.test(out) && !/<link rel="stylesheet" href="(?:css|ds)\//.test(out), "nothing left to fetch");
});

test("fonts come from this site (ds/), and the page has a Content-Security-Policy", () => {
  const html = read("index.html");
  assert.ok(!/fonts\.googleapis|fonts\.gstatic/.test(html));
  assert.match(html, /<link rel="stylesheet" href="ds\/rihito\.css">/);
  const csp = /<meta http-equiv="Content-Security-Policy" content="([^"]+)">/.exec(html);
  assert.ok(csp, "CSP meta");
  assert.match(csp[1], /script-src 'self' https:\/\/accounts\.google\.com\/gsi\/client;/);
  assert.match(csp[1], /object-src 'none'/);
  assert.ok(!/<script>/.test(html) && !/ on[a-z]+="/.test(html), "no inline script or handler for the CSP to block");
});
