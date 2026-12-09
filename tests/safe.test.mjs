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
