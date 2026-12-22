// sw.js has to carry the mark of the files as they are now, or visitors could run old and new files together offline.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const root = path.join(import.meta.dirname, ".."), list = (dir, deep, ext) => fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap(e => e.isDirectory() ? (deep ? list(`${dir}/${e.name}`, deep, ext) : []) : e.name.endsWith(ext) ? [`${dir}/${e.name}`] : []);
test("the offline copy's version matches the served files (run: python tools/build.py)", () => {
  const files = ["index.html", ...list("css", false, ".css"), ...list("ds", false, ".css"), ...list("js", true, ".js"), ...list("data", true, ".js"), ...list("vendor", false, ".js")].sort((a, b) => a < b ? -1 : 1), mark = createHash("sha256");
  for (const f of files) mark.update(f + "\0").update(fs.readFileSync(path.join(root, f), "latin1").replaceAll("\r\n", "\n"), "latin1");
  assert.equal(/CACHE=NAME\+"([^"]*)"/.exec(fs.readFileSync(path.join(root, "sw.js"), "utf8"))[1], mark.digest("hex").slice(0, 12));
});
