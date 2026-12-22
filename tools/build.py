#!/usr/bin/env python3
"""Bundle the journal into ONE self-contained HTML file, and write the news feed.

  python tools/build.py              -> dist/journal.html (everything inside, works offline)
  python tools/build.py --no-3d      -> without the live 3D screen; its still picture stays (smaller file)

Both also write the version in sw.js (commit it with every change to a served file) and feed.xml (RSS): the builds that have a "published" date in data/builds/ and the weekly logs in data/public.js.
Run it again and commit feed.xml after changing either. The same input always gives the same file.

Run it from the repository root. Needs only Python 3.
"""
import base64, datetime, json, pathlib, re, sys
from email.utils import format_datetime
from xml.sax.saxutils import escape
ROOT = pathlib.Path(__file__).resolve().parent.parent
no3d = "--no-3d" in sys.argv
MIME = {".woff2": "font/woff2", ".webp": "image/webp", ".avif": "image/avif", ".svg": "image/svg+xml"}
def data(p): return f"data:{MIME[p.suffix]};base64," + base64.b64encode(p.read_bytes()).decode()
html = (ROOT / "index.html").read_text(encoding="utf-8")

# ---------- feed.xml ----------
SITE = re.search(r'<link rel="canonical" href="([^"]+)"', html).group(1)
def stored(path, call):
    """The JSON between the brackets of a data file such as JOURNAL_BUILD({...});"""
    m = re.search(rf"^{call}\((\{{.*\}})\);\s*$", path.read_text(encoding="utf-8"), re.S | re.M)
    if not m: raise SystemExit(f"{path}: expected {call}({{...}}); with strict JSON inside")
    try: return json.loads(m.group(1))
    except json.JSONDecodeError as e: raise SystemExit(f"{path}: the part between the brackets isn't valid JSON: {e}")
def names():
    return json.loads(re.search(r"BUILD_FILES=(\[[^\]]*\])", (ROOT / "data/builds/list.js").read_text(encoding="utf-8")).group(1))
def when(day): return format_datetime(datetime.datetime.combine(datetime.date.fromisoformat(day), datetime.time(12), datetime.timezone.utc))
def feed():
    titles = dict(re.findall(r'^\s*I\("([A-Z]{1,2}\d{1,2})","((?:[^"\\]|\\.)*)"', (ROOT / "data/journal.js").read_text(encoding="utf-8"), re.M))
    news = []
    for n in names():
        b = stored(ROOT / f"data/builds/{n}.js", "JOURNAL_BUILD")
        if b.get("published"): news.append((b["published"], f"{b['id']}: {titles.get(b['id'], 'build')}", f"#build-{b['id']}", b.get("result") or b.get("goal") or ""))
    for w in stored(ROOT / "data/public.js", "JOURNAL_PUBLIC").get("weeks", []):
        news.append((w["from"], f"Week {w['week']}", f"#week-{w['week']}", " ".join(f"{k}: {w[f]}" for k, f in (("Moved", "moved"), ("Stuck", "stuck"), ("Next", "next")) if w.get(f))))
    news.sort(key=lambda n: (n[0], n[1]), reverse=True)
    items = "".join(f"<item><title>{escape(t)}</title><link>{escape(SITE + u)}</link><guid>{escape(SITE + u)}</guid><pubDate>{when(d)}</pubDate><description>{escape(x)}</description></item>\n" for d, t, u, x in news[:50])
    return f'''<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Rihito's Journal</title><link>{SITE}</link><description>Finished build pages and weekly logs.</description><language>en</language>
<atom:link href="{SITE}feed.xml" rel="self" type="application/rss+xml"/>
{items}</channel></rss>
'''
new, target = feed(), ROOT / "feed.xml"
if not target.exists() or target.read_text(encoding="utf-8") != new:
    target.write_text(new, encoding="utf-8", newline="\n"); print("wrote", target)

# ---------- sw.js: a new copy for every release ----------
import hashlib
sw = ROOT / "sw.js"; mark = hashlib.sha256()
for f in sorted((p for pat in ("index.html", "css/*.css", "ds/*.css", "js/**/*.js", "data/**/*.js", "vendor/*.js") for p in ROOT.glob(pat)), key=lambda p: p.relative_to(ROOT).as_posix()):
    mark.update(f.relative_to(ROOT).as_posix().encode() + b"\0" + f.read_bytes().replace(b"\r\n", b"\n"))
old = sw.read_text(encoding="utf-8"); now = re.sub(r'CACHE=NAME\+"[^"]*"', f'CACHE=NAME+"{mark.hexdigest()[:12]}"', old, count=1)
if now != old: sw.write_text(now, encoding="utf-8", newline="\n"); print("wrote", sw)

# ---------- the single file ----------
def css(m):
    f = ROOT / m.group(1); text = f.read_text(encoding="utf-8")
    # the fonts and pictures go inside too, so the single file looks the same offline
    text = re.sub(r'url\("((?!data:)[^"]+\.(?:woff2|webp|avif|svg))"\)', lambda u: f'url("{data((f.parent / u.group(1)).resolve())}")', text)
    return "<style>\n" + text + "\n</style>"
def js(m):
    src = m.group(1)
    code = (ROOT / src).read_text(encoding="utf-8").replace("</script", "<\\/script")
    return "<script>\n" + code + "\n</script>"

# the live 3D screen loads on idle in the site (js/app.js); the single file carries it from the start
if not no3d:
    html = html.replace('<script defer src="data/journal.js">', '<script defer src="vendor/scene.js"></script>\n<script defer src="data/journal.js">', 1)
html = html.replace('href="assets/icon.svg"', f'href="{data(ROOT / "assets/icon.svg")}"')
# the extra pages load on demand in the site; the single file has no other files to load, so it carries them all
extra = [ROOT / f for f in ("vendor/avr.js", "vendor/parts.js", "data/builds/list.js")]
extra += [f for n in names() for f in (ROOT / f"data/builds/{n}.js", ROOT / f"data/builds/{n}.program.js") if f.exists()]
extra += [ROOT / "data/public.js", ROOT / "js/more/logic.js", ROOT / "js/more/kit.js"]
extra += [f for f in sorted((ROOT / "js/more").glob("*.js")) if f not in extra]
html = html.replace('<script defer src="data/journal.js">', '<script>window.J_INLINE = true;</script>\n<script defer src="data/journal.js">', 1)
html = html.replace("</body>", "".join(f'<script defer src="{f.relative_to(ROOT).as_posix()}"></script>\n' for f in extra) + "</body>", 1)
html = html.replace('<link rel="stylesheet" href="css/journey.css">', '<link rel="stylesheet" href="css/journey.css">\n<link rel="stylesheet" href="css/more.css">', 1)
html = re.sub(r'<link rel="(?:manifest|alternate)"[^>]*>\n', "", html)   # files a single page doesn't have
# the single file's scripts are inline, which the site's Content-Security-Policy would block
html = re.sub(r'<!-- scripts and pictures only from this site.*?-->\n<meta http-equiv="Content-Security-Policy"[^>]*>\n', "", html, flags=re.S)
html = re.sub(r'<link rel="preload" href="fonts/[^"]+"[^>]*>\n', "", html)
html = re.sub(r'<link rel="stylesheet" href="((?:css|ds)/[^"]+)">', css, html)
html = re.sub(r'<script (?:defer )?src="((?:js|data|vendor)/[^"]+)"></script>', js, html)
out = ROOT / "dist"; out.mkdir(exist_ok=True)
(out / "journal.html").write_text(html, encoding="utf-8")
print("wrote", out / "journal.html", f"{len(html)//1024} KB")
