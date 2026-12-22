// What the first load carries: the 3D scene (about 800 KB) comes on idle, and not at all under reduced motion or Save-Data.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { spawnSync } from "node:child_process";

const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");

test("the 3D scene isn't in the page's first load; the app fetches it when idle, unless motion is reduced or data saved", () => {
  assert.ok(!read("index.html").includes("vendor/scene.js"));
  const app = read("js/app.js");
  assert.match(app, /if\(REDUCE\|\|\(navigator\.connection&&navigator\.connection\.saveData\)\) return api;/);
  assert.match(app, /s\.src="vendor\/scene\.js"/);
  assert.match(app, /requestIdleCallback/);
});

test("the single-file build runs and carries the 3D scene, the fonts and the still pictures, without the CSP its inline scripts would break", () => {
  const py = process.platform === "win32" ? "python" : "python3";
  const r = spawnSync(py, ["tools/build.py"], { cwd: new URL("../", import.meta.url), encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  const out = read("dist/journal.html");
  assert.ok(out.includes("FlightScene="), "three.js inline");
  assert.ok(out.includes("data:font/woff2;base64,"), "fonts inline");
  assert.ok(out.includes("data:image/webp;base64,"), "still pictures inline");
  assert.ok(!out.includes("Content-Security-Policy"));
  assert.ok(!/<script[^>]* src="(?:js|data|vendor)\//.test(out) && !/<link rel="stylesheet" href="(?:css|ds)\//.test(out) && !/url\("(?!data:)[^"]+\.(?:woff2|webp|avif|svg)"\)/.test(out), "nothing left to fetch");
});

test("every page has a bay on the home screen's list or a line in the menu, and every bay opens a page that exists", () => {
  const html = read("index.html"), app = read("js/app.js"), data = read("data/journal.js");
  const views = [...html.matchAll(/id="view-([a-z]+)"/g)].map(m => m[1]);
  const groups = /const NAVG=(\[.*\]);/.exec(app)[1], listed = [...groups.matchAll(/"([a-z]+)"/g)].map(m => m[1]);
  assert.deepEqual([...listed, "home"].sort(), [...views].sort());
  for (const [, k] of data.slice(data.indexOf("const BAYS=[")).matchAll(/^ \{k:"([a-z]+)",n:/gm)) assert.ok(views.includes(k), k);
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

test("the offline copy lists every script and style the site loads, and touches only this site", () => {
  const sw = read("sw.js"), html = read("index.html"), app = read("js/app.js");
  const need = [...html.matchAll(/<(?:script[^>]* src|link rel="stylesheet" href)="([^":]+)"/g)].map(m => m[1]).concat([...app.match(/const MORE=\{.*?\};/)[0].matchAll(/"([\w/]+\.js)"/g)].map(m => m[1]), "css/more.css");
  for (const f of need) { assert.ok(sw.includes(`"${f}"`), f); assert.ok(fs.existsSync(new URL("../" + f, import.meta.url)), f); }
  for (const m of sw.matchAll(/"((?:css|js|data|vendor|fonts|assets|ds)\/[^"]+)"/g)) assert.ok(fs.existsSync(new URL("../" + m[1], import.meta.url)), m[1]);
  assert.deepEqual(JSON.parse(/\.\.\.(\[[^\]]*\])\.flatMap/.exec(sw)[1]), JSON.parse(/BUILD_FILES=(\[[^\]]*\])/.exec(read("data/builds/list.js"))[1]), "a new build goes in both lists");
  assert.match(sw, /u\.origin!==self\.location\.origin/);
  const m = JSON.parse(read("manifest.webmanifest")); assert.equal(m.start_url, "./"); assert.ok(fs.existsSync(new URL("../" + m.icons[0].src, import.meta.url)));
});

test("feed.xml is what tools/build.py makes from the published builds and logs", () => {
  const before = read("feed.xml"), py = process.platform === "win32" ? "python" : "python3";
  assert.equal(spawnSync(py, ["tools/build.py", "--no-3d"], { cwd: new URL("../", import.meta.url) }).status, 0); assert.equal(read("feed.xml"), before, "run python tools/build.py and commit feed.xml");
});

test("the QR panel stacks on a phone: its narrow rule is as strong as the two-column one it replaces", () => {
  const rules = [...read("css/more.css").matchAll(/([^{}\n]*\.p-share[^{}]*)\{grid-template-columns|([^{}\n]*\.p-share[^{}]*)\{display:grid/g)].map(m => (m[1] || m[2]).trim());
  assert.deepEqual(rules, [".p-share:not([hidden])", ".p-share:not([hidden])"]);
});
