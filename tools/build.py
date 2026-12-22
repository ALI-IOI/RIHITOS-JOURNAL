#!/usr/bin/env python3
"""Bundle the journal into ONE self-contained HTML file.

  python tools/build.py              -> dist/journal.html (everything inside, works offline)
  python tools/build.py --no-3d      -> without the live 3D screen; its still picture stays (smaller file)

Run it from the repository root. Needs only Python 3.
"""
import base64, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
no3d = "--no-3d" in sys.argv
MIME = {".woff2": "font/woff2", ".webp": "image/webp", ".avif": "image/avif", ".svg": "image/svg+xml"}
def data(p): return f"data:{MIME[p.suffix]};base64," + base64.b64encode(p.read_bytes()).decode()
html = (ROOT / "index.html").read_text(encoding="utf-8")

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
# the single file's scripts are inline, which the site's Content-Security-Policy would block
html = re.sub(r'<!-- scripts only from this site.*?-->\n<meta http-equiv="Content-Security-Policy"[^>]*>\n', "", html, flags=re.S)
html = re.sub(r'<link rel="preload" href="fonts/[^"]+"[^>]*>\n', "", html)
html = re.sub(r'<link rel="stylesheet" href="((?:css|ds)/[^"]+)">', css, html)
html = re.sub(r'<script (?:defer )?src="((?:js|data|vendor)/[^"]+)"></script>', js, html)
out = ROOT / "dist"; out.mkdir(exist_ok=True)
(out / "journal.html").write_text(html, encoding="utf-8")
print("wrote", out / "journal.html", f"{len(html)//1024} KB")
