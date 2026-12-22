# Customising your journal

There are two ways to make it yours. Use whichever suits you; they work together.

## 1. The Console page (no code)

Open the **Console** tab in the app.

| Section | What it changes |
|---|---|
| Profile | Your name, the big home title, short code, currency, start/end dates, first day of the week, and every piece of page text |
| Countdowns | The three day-counters on Mission |
| Hard dates | Deadlines on Mission and the home screen |
| Daily tracker | Day start/end, square length, target hours per weekday, activity colours, planned blocks |
| Roadmap items | Edit, add or delete items in any phase (title, due date, description, links) |
| Sync | Private GitHub Gist sync (see `SYNC.md`) |
| Backup | Export/import everything as JSON; reset console edits |
| Raw edits | The JSON the console writes, for bulk changes |

Console edits are stored as a small set of overrides on top of `data/journal.js`, so you can
always reset back to the file.

## 2. Edit `data/journal.js` (full control)

Everything the app shows comes from this one file of plain JavaScript constants:

| Constant | Used by |
|---|---|
| `PROFILE`, `TEXT` | Name, titles and page text |
| `COUNTDOWNS`, `HARD`, `LX` | Gauges, deadlines and the four figures under the home screen |
| `DAILY` | The daily time-block tracker |
| `PHASES`, `ITEMS`, `LINKS` | Roadmap phases, items and their learning links |
| `TRACKS`, `RES` | Learn page |
| `BOOKS`, `SHELVES` | Books page |
| `COVERS` | the drawn covers: how each title starts, then the cloth, foil and text colours. The whole Books page takes them when that book is in front. A book that isn't listed gets the spare cover with its title printed on |
| `PCATS`, `INV0`, `BUY0` | Parts inventory and shopping list (first-run defaults) |
| `CREDS`, `DOMAINS`, `SKILLS`, `COMM` | Credentials, Skills and Community pages |
| `PLAN`, `PORT`, `APPLY`, `BAYS` | Plan, Portfolio and Apply pages, and the list of pages on the home screen |

Rules that keep it working:

- Keep the phase keys `p1 p1b p2 p3 p4 p5 p6 lang cred port skill`; the colours are tied to them.
- Item IDs must be unique. Prefixes such as `A1`, `E3`, `R5`, `K2` become clickable chips on the Parts page.
- Dates are `YYYY-MM-DD` strings.
- Keep `PROFILE.key` the same once you start; it names the browser storage that holds your progress.

## A cover for a new book

A new book works straight away: it gets the spare cover with its title printed on. To draw it one of its own (Blender 5 and
Python with numpy, scipy, Pillow, fonttools and brotli):

1. In `tools/covers/`, add its subject to `subjects.py` and its line (title, author, cloth, foil, layout) to `C` in `engrave.py`.
2. Render, then draw the sheet and the text pictures, naming the subjects in shelf order with the spare, `drone`, last:

   ```
   blender -b --factory-startup -P tools/covers/subjects.py -- RENDERS
   python tools/covers/engrave.py RENDERS assets/covers.avif stick parts … drone
   python tools/covers/wall.py RENDERS data/book-art.js stick parts … drone
   ```
3. Add the title to `COVERS` in `data/journal.js` at the same place. If the sheet gains a row (six books each), change the
   `calc(var(--h)*N)` height of `background-size` in the books stylesheet to the new number of rows.

## A build page

The quick way: open **Builds**, tick **Owner's view** at the foot, open the build (or **Start its page**), fill in the forms and press **Download**.
Put the file in `data/builds/`. By hand: copy `data/builds/TEMPLATE.js` to `data/builds/<id>.js` in small letters. Then:

1. For a new build, add its name to `BUILD_FILES` in `data/builds/list.js` and to the same list in `sw.js`.
2. Photos go in `assets/builds/`; name them in the file with a line saying what they show.
3. Set `published` to put the build in the feed, run `python tools/build.py`, and commit the build file, the photos and `feed.xml`.

Empty parts are never shown to visitors; in Owner's view they are listed as "to add".

## Weekly logs and the Public page

Write the log on **Record**, and tick *Show this one to visitors* on the entry (the tick appears in Owner's view). On **Public**, tick the kinds to show,
look at the preview, download `public.js` into `data/`, run `python tools/build.py` and commit `data/public.js` and `feed.xml`.

## Single-file version

`python tools/build.py` writes `dist/journal.html` with everything inlined, which you can open
from a USB stick or email to yourself. Add `--no-3d` for a smaller file with a still picture instead of the live screen.
