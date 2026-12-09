// What the first load carries: three.js (about 600 KB) comes on idle, and not at all under reduced motion or Save-Data.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");

test("three.js isn't in the page's first load; the app fetches it when idle, unless motion is reduced or data saved", () => {
  assert.ok(!read("index.html").includes("vendor/three.min.js"));
  const app = read("js/app.js");
  assert.match(app, /if\(REDUCE\|\|\(navigator\.connection&&navigator\.connection\.saveData\)\)\{canvas\.hidden=true; return api;\}/);
  assert.match(app, /s\.src="vendor\/three\.min\.js"/);
  assert.match(app, /requestIdleCallback/);
});

test("the single-file build still carries three.js", () => {
  assert.match(read("tools/build.py"), /vendor\/three\.min\.js/);
});
