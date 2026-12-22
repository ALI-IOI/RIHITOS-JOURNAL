// The moving QR code (js/more/qr-live.js): while it lies flat, what is drawn is exactly the code, in ink dark enough to read.
import { test } from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import vm from "node:vm";
const read = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8"), ctx = vm.createContext({ URL, TextEncoder, Intl });
vm.runInContext(read("js/more/logic.js"), ctx); vm.runInContext(read("js/more/qr-live.js"), ctx);
const JL = vm.runInContext("JL", ctx), QL = vm.runInContext("QRLive", ctx);
const light = css => { const c = /#/.test(css) ? css.match(/\w\w/g).map(x => parseInt(x, 16)) : css.match(/\d+/g).map(Number); return c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0); };

test("flat, the picture is the code itself with its margin, and the contrast stays above 6 to 1", () => {
  for (const [url, shape] of [["https://ali-ioi.github.io/RIHITOS-JOURNAL/", "drone"], ["https://github.com/ALI-IOI/RIHITOS-JOURNAL-IOI", "ioi"], ["https://ali-ioi.github.io/", "book"], ["https://ali-ioi.github.io/INFINITE-APPROXIMATION/", "snake"]]) {
    const M = JL.qr(url), n = M.length, s = QL.scene(M, shape), px = 4;
    for (let t = 0; t <= s.flat; t += .1) {
      const grid = Array.from({ length: n + 8 }, () => new Array(n + 8).fill(0)); let plate, first = true;
      s.draw({ set fillStyle(v) { this.f = v; }, get fillStyle() { return this.f; }, fillRect(x, y, w, h) { if (first) { plate = this.f; first = false; return; } assert.deepEqual([w, h, x % px, y % px], [px, px, 0, 0]); grid[y / px][x / px]++; assert.ok((light(plate) + .05) / (light(this.f) + .05) > 6, `${this.f} at ${t}`); } }, 0, 0, (n + 8) * px, t);
      M.forEach((r, y) => r.forEach((on, x) => assert.equal(grid[y + 4][x + 4], on ? 1 : 0))); assert.equal(grid.flat().reduce((a, b) => a + b, 0), M.flat().filter(Boolean).length);
    }
  }
});
test("it ends where it began, stays inside its plate, and is flat for more than half of the time", () => {
  for (const shape of ["drone", "ioi", "book", "snake"]) { const M = JL.qr("https://github.com/ALI-IOI/RIHITOS-JOURNAL-IOI"), s = QL.scene(M, shape); assert.ok(s.flat / s.length > .5);
    const a = s.at(0).cubes, b = s.at(s.length - 1e-6).cubes; a.forEach((c, i) => assert.ok(Math.hypot(c.x - b[i].x, c.y - b[i].y, b[i].z) < .01));
    for (let t = 0; t < s.length; t += .05) for (const c of s.at(t).cubes) assert.ok(Math.hypot(c.x, c.z) < (M.length + 8) * .72 && Number.isFinite(c.y)); }
});
