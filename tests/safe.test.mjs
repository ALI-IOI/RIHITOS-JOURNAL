// Text that reaches the page: plain text is escaped, links only open web, mail or relative addresses, and the
// formatted texts (TEXT, notes) keep their simple tags and nothing else. Console edits, Start your journey, a
// backup file and a synced Gist all end up in these strings, so none of them may run script.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = f => fs.readFileSync(new URL(f, root), "utf8");
const ctx = vm.createContext({});
vm.runInContext(read("js/safe.js"), ctx, { filename: "js/safe.js" });
const call = (fn, s) => vm.runInContext(`${fn}(${JSON.stringify(s)})`, ctx);
const esc = s => call("esc", s), safeUrl = s => call("safeUrl", s), safeHtml = s => call("safeHtml", s);

test("esc: markup characters become text", () => {
  assert.equal(esc(`<img src=x onerror="alert(1)">&`), "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;&amp;");
});

test("safeUrl: web, mail and relative links pass; script and data URLs don't", () => {
  for (const u of ["https://docs.ros.org/en/jazzy/", "http://example.com/a?b=1&c=2", "mailto:me@example.com", "#sec-how", "/x", "./y"])
    assert.equal(safeUrl(u), esc(u), u);
  for (const u of ["javascript:alert(1)", " JavaScript:alert(1)", "java\tscript:alert(1)", "java\nscript:alert(1)", "\u0001javascript:alert(1)", "data:text/html,<script>alert(1)</script>", "vbscript:x"])
    assert.equal(safeUrl(u), "#", JSON.stringify(u));
  assert.equal(safeUrl('https://x.org/"onmouseover="alert(1)'), "https://x.org/&quot;onmouseover=&quot;alert(1)");
  assert.equal(safeUrl(undefined), "");
});

test("safeHtml: simple formatting stays, everything else is text", () => {
  assert.equal(safeHtml('<span>Robot</span><span class="o">Path</span>'), '<span>Robot</span><span class="o">Path</span>');
  assert.equal(safeHtml("<b>Want people?</b> A<br>B <i>x</i> <em>y</em>"), "<b>Want people?</b> A<br>B <i>x</i> <em>y</em>");
  assert.equal(safeHtml("Tom &amp; Jerry &lt;3"), "Tom &amp; Jerry &lt;3");
  assert.equal(safeHtml('<a href="https://x.org/?a=1&b=2" target="_blank" rel="noopener">x</a>'), '<a href="https://x.org/?a=1&amp;b=2" target="_blank" rel="noopener">x</a>');
  assert.equal(safeHtml('<img src=x onerror="alert(1)">'), "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
  assert.equal(safeHtml("<script>alert(1)</script>"), "&lt;script&gt;alert(1)&lt;/script&gt;");
  assert.equal(safeHtml('<b onclick="alert(1)">x</b>'), "<b>x</b>");
  assert.equal(safeHtml('<span class="a&quot; onclick=&quot;x">a</span>'), '<span class="a">a</span>');
  assert.equal(safeHtml('<a href="javascript:alert(1)">x</a>'), '<a href="#">x</a>');
  assert.equal(safeHtml('<a href="jav&#x61;script:alert(1)">x</a>'), '<a href="#">x</a>');
});

test("every href and every formatted text in the app goes through the helpers", () => {
  const app = read("js/app.js");
  const raw = [...app.matchAll(/href="\$\{(?!safeUrl\()[^}]*\}"/g)].map(m => m[0]);
  assert.deepEqual(raw, [], "links built without safeUrl");
  for (const sink of ["${TEXT.communityNote}", "${TEXT.credNote}", "el.innerHTML=v;", "${s.body}", "${p.code}", "${PH[i.phase].code}", '<span class="d">${w}</span>'])
    assert.ok(!app.includes(sink), sink + " is put in the page unfiltered");
  assert.ok(!/<h3>\$\{c\.n\}<\/h3>|<span class="role">\$\{c\.role\}<\/span>/.test(app), "APPLY name and role unescaped");
});

test("the page loads the helpers before the app", () => {
  const html = read("index.html");
  assert.ok(html.indexOf('src="js/safe.js"') > -1 && html.indexOf('src="js/safe.js"') < html.indexOf('src="js/app.js"'));
});

test("text set with textContent isn't escaped (it would show &amp; and &quot;)", () => {
  const app = read("js/app.js");
  const bad = [...app.matchAll(/textContent=[^;]*\besc\(/g)].map(m => m[0].slice(0, 80));
  assert.deepEqual(bad, []);
});

test("a backup or a synced copy is rebuilt field by field: nothing unexpected gets in", () => {
  const clean = o => JSON.parse(vm.runInContext(`JSON.stringify(cleanBundle(JSON.parse(${JSON.stringify(JSON.stringify(o))})))`, ctx));
  assert.deepEqual(clean(null), { v: 1 }); assert.deepEqual(clean([1]), { v: 1 });
  const far = Date.now() * 10, r = clean({ evil: 1, progress: { 'A1"><img src=x>': { status: 2 }, A2: { status: "9\" onclick=x", review: 1, notes: { a: 1 }, u: far, x: "no" } }, daily: { "not-a-day": {}, "2026-10-04": { s: { 40: "1", x: 2 }, u: 1 } },
    pins: { p1: { t: "<b>", url: "javascript:alert(1)", due: "soon" } }, more: { crash: { c1: { what: "x", u: 5, deep: { a: [1, "b"] } } }, "Bad Kind": {} } });
  assert.deepEqual(Object.keys(r).sort(), ["daily", "more", "pins", "progress", "v"]);
  assert.deepEqual(Object.keys(r.progress), ["A2"]); assert.equal(r.progress.A2.status, 0); assert.equal(r.progress.A2.notes, ""); assert.ok(r.progress.A2.u < far); assert.ok(!("x" in r.progress.A2));
  assert.deepEqual(r.daily, { "2026-10-04": { s: { 40: 1 }, u: 1 } }); assert.equal(r.pins.p1.due, ""); assert.deepEqual(Object.keys(r.more), ["crash"]); assert.deepEqual(r.more.crash.c1.deep.a, [1, "b"]);
  assert.equal(({}).polluted, undefined); clean(JSON.parse('{"more":{"crash":{"__proto__":{"polluted":1}}},"progress":{"__proto__":{"polluted":1}}}')); assert.equal(vm.runInContext("({}).polluted", ctx), undefined);
  assert.deepEqual(clean(r), r, "cleaning twice changes nothing, so two devices write the same file");
});

test("the page policy names each host, SECURITY.md explains each one, and no code asks for another", () => {
  const csp = /http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(read("index.html"))[1], doc = read("SECURITY.md"), part = n => (new RegExp(`(?:^|; )${n} ([^;]+)`).exec(csp) || [])[1] || "";
  for (const n of ["img-src", "connect-src", "font-src", "script-src", "default-src"]) assert.ok(!/(^| )(https?:|\*|'unsafe-eval')( |$)/.test(part(n)), n + " is open to any address");
  assert.ok(!part("script-src").includes("unsafe-inline"));
  for (const h of new Set(csp.match(/https:\/\/[^\s;]+/g))) assert.ok(doc.includes(h.replace(/(gsi\/).+/, "$1")), h + " isn't explained in SECURITY.md");
  for (const f of fs.readdirSync(new URL("js/more/", root))) for (const [, u] of read("js/more/" + f).matchAll(/["'`](https:\/\/[\w.-]*api[\w.-]*)\//g)) assert.ok(csp.includes(u), `${f}: ${u}`);
  for (const f of fs.readdirSync(new URL("js/more/", root))) assert.ok(!/innerHTML|insertAdjacentHTML|\beval\(|new Function/.test(read("js/more/" + f)), f);
});

test("workflow actions are pinned to a commit and may only read", () => {
  const y = read(".github/workflows/test.yml");
  for (const [, ref] of y.matchAll(/uses: [\w/-]+@(\S+)/g)) assert.match(ref, /^[0-9a-f]{40}$/);
  assert.match(y, /permissions:\n  contents: read\n/);
});
