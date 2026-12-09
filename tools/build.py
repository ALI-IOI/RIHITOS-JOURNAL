#!/usr/bin/env python3
"""Bundle the journal into ONE self-contained HTML file.

  python tools/build.py              -> dist/journal.html (three.js inlined, works offline)
  python tools/build.py --cdn        -> loads three.js from cdnjs instead (smaller file)

Run it from the repository root. Needs only Python 3.
"""
import base64, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
cdn = "--cdn" in sys.argv
html = (ROOT / "index.html").read_text(encoding="utf-8")

def css(m):
    f = ROOT / m.group(1); text = f.read_text(encoding="utf-8")
    # the design system's fonts go inside too, so the single file looks the same offline
    text = re.sub(r'url\("(fonts/[^"]+\.woff2)"\)',
                  lambda u: 'url("data:font/woff2;base64,' + base64.b64encode((f.parent / u.group(1)).read_bytes()).decode() + '")', text)
    return "<style>\n" + text + "\n</style>"
def js(m):
    src = m.group(1)
    if cdn and src.endswith("three.min.js"):
        return '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'
    code = (ROOT / src).read_text(encoding="utf-8").replace("</script", "<\\/script")
    return "<script>\n" + code + "\n</script>"

# three.js loads on idle in the site (js/app.js); the single file carries it from the start
html = html.replace('<script defer src="data/journal.js">', '<script defer src="vendor/three.min.js"></script>\n<script defer src="data/journal.js">', 1)
# the single file's scripts are inline, which the site's Content-Security-Policy would block
html = re.sub(r'<!-- scripts only from this site.*?-->\n<meta http-equiv="Content-Security-Policy"[^>]*>\n', "", html, flags=re.S)
html = re.sub(r'<link rel="preload" href="ds/fonts/[^"]+"[^>]*>\n', "", html)
html = re.sub(r'<link rel="stylesheet" href="((?:css|ds)/[^"]+)">', css, html)
html = re.sub(r'<script (?:defer )?src="((?:js|data|vendor)/[^"]+)"></script>', js, html)
out = ROOT / "dist"; out.mkdir(exist_ok=True)
(out / "journal.html").write_text(html, encoding="utf-8")
print("wrote", out / "journal.html", f"{len(html)//1024} KB")
