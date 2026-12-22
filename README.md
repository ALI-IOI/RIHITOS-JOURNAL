# Rihito's Journal

## ▶ Open it

| Where | Link |
|---|---|
| **Live site** | [ali-ioi.github.io/RIHITOS-JOURNAL](https://ali-ioi.github.io/RIHITOS-JOURNAL/) |
| On this computer | Open `index.html` in this folder |

My Flight Path 2029 tracker: Arduino → ESP32 → ROS 2 → drones → a research Masters.

- Open `index.html`, or the GitHub Pages site for this repo.
- The screen at the top is live 3D: a quadcopter drawn in characters on the graphics card, flying through one gate per phase. It keeps changing into its solid model and back; the square lens shows the other form. Each page has its own flight, and finishing something (a status set to Done, time blocks filled in, a note ticked off, a part bought) makes it roll. **Pause motion** stops the drone, the drifting characters and the fade-ins.
- With reduced motion, Save-Data or no WebGL 2, a still picture stands in and the 3D code isn't downloaded. Phones draw fewer frames. **Console** can switch the screen off.
- Progress syncs between my devices through a private Gist: **Console → Sync** (see `docs/SYNC.md`).
- Change dates, targets and items in **Console**, or edit `data/journal.js`.
- `python tools/build.py` makes `dist/journal.html`, the whole journal in one file that works offline (`--no-3d` for a smaller one), and `feed.xml`.
- The site itself also opens without a connection after the first visit, and can be installed as an app (`sw.js`, `manifest.webmanifest`).
- `npm test` checks that text and links from the Console, a backup or a synced Gist can't run script, the simulated circuits, and the sums behind the pages (Node 20 or later and Python 3, no installs).
- What the page may talk to, where tokens are kept and how to report a problem: `SECURITY.md`.

## The pages for building, flying and writing

| Page | What it does |
|---|---|
| Builds | One page per build: goal, parts, wiring, photos, measurements, what broke. A1 to A3 have an example program that runs on a simulated Uno, and a QR label to print |
| Bench | Plots an Arduino's serial output (Chrome or Edge on a computer), or a CSV log: step response, and roll and pitch replayed on the drone |
| Field | Weather against limits you set (Open-Meteo), checklists, batteries, crash reports, safety standards |
| Record | Weekly log, gates, hours, plan against reality, a one-page status to print, a calendar file |
| Concepts, Map | Debounce, PWM, I2C, complementary filter and PID with drawings to move; which skill and book belongs to which build |
| Notes, Contribute | Courses, chapters, papers (Crossref); beginner issues (GitHub), unanswered questions (Robotics Stack Exchange), a contribution log |
| Public | What visitors may see: only what is ticked there and committed as `data/public.js` |

Their code is in `js/more/` and loads when a page is first opened. **Owner's view**, at the foot of Builds and Public, shows what is still to add and the tools to fill it in.
How to fill in a build page or publish a weekly log: `docs/CUSTOMIZE.md`.

## The simulated Arduino

`sim/` holds the sketches (`sim/sketches/*.ino`), their compiled files and the source of `vendor/avr.js` and `vendor/parts.js`.

- Changed a sketch: `node sim/compile.mjs` (needs [arduino-cli](https://arduino.github.io/arduino-cli/) with the `arduino:avr` core). It writes the `.hex` and `data/builds/<id>.program.js`.
- Changed `sim/src/`: `cd sim && npm ci && npm run build`.

## The 3D screen

`vendor/scene.js` is built from `scene/`, so change it there:

1. `scene/drone.py` makes the drone: `blender -b --factory-startup --python scene/drone.py -- drone.glb`.
2. `scene/src/flight.js` is the flight, the gates and the camera; `scene/src/ascii.js` turns the picture into characters; `scene/src/moves.js` is the flight of each page and the answer to the `journal:done` event from `js/app.js`.
   `js/journey.js` (not bundled) is the drifting characters, the marks beside the page, the fade-ins and the pause button.
   `js/more/qr-live.js` is the QR code that builds itself out of a drone (Public page); the same file in all four sites.
3. `cd scene && npm ci && npm run build`.

Code: MIT licence, see `LICENSE`. `vendor/scene.js` contains [three.js](https://threejs.org) (MIT, `vendor/three-LICENSE.txt`). `vendor/avr.js` contains [avr8js](https://github.com/wokwi/avr8js) and `vendor/parts.js` contains [wokwi-elements](https://github.com/wokwi/wokwi-elements) and Lit (MIT and BSD-3-Clause, `vendor/sim-LICENSES.txt`). The compiled programs (`sim/sketches/*/*.hex`, and the same bytes in `data/builds/*.program.js`) include parts of the [Arduino AVR core](https://github.com/arduino/ArduinoCore-avr) 1.8.8 (LGPL-2.1 or later, `vendor/LGPL-2.1.txt`) and of [avr-libc](https://github.com/avrdudes/avr-libc) (`vendor/avr-libc-LICENSE.txt`); the sketches and `sim/compile.mjs` are here, so they can be built again with another version of either. The fonts, Chakra Petch in `fonts` and JetBrains Mono in `ds/fonts`, are under the SIL Open Font License 1.1, see the `OFL-*.txt` files beside them.
