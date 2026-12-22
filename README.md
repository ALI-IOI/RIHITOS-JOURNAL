# Rihito's Journal

## ▶ Open it

| Where | Link |
|---|---|
| **Live site** | [ali-ioi.github.io/RIHITOS-JOURNAL](https://ali-ioi.github.io/RIHITOS-JOURNAL/) |
| On this computer | Open `index.html` in this folder |

My Flight Path 2029 tracker: Arduino → ESP32 → ROS 2 → drones → a research Masters.

- Open `index.html`, or the GitHub Pages site for this repo.
- The screen at the top is live 3D: a quadcopter drawn in characters on the graphics card, flying through one gate per phase. The square lens shows the solid model.
- With reduced motion, Save-Data or no WebGL 2, a still picture stands in and the 3D code isn't downloaded. Phones draw fewer frames. **Console** can switch the screen off.
- Progress syncs between my devices through a private Gist: **Console → Sync** (see `docs/SYNC.md`).
- Change dates, targets and items in **Console**, or edit `data/journal.js`.
- `python tools/build.py` makes `dist/journal.html`, the whole journal in one file that works offline (`--no-3d` for a smaller one).
- `npm test` checks that text and links from the Console, a backup or a synced Gist can't run script (Node 20 or later, no installs).

## The 3D screen

`vendor/scene.js` is built from `scene/`, so change it there:

1. `scene/drone.py` makes the drone: `blender -b --factory-startup --python scene/drone.py -- drone.glb`.
2. `scene/src/flight.js` is the flight, the gates and the camera; `scene/src/ascii.js` turns the picture into characters.
3. `cd scene && npm ci && npm run build`.

Code: MIT licence, see `LICENSE`. `vendor/scene.js` contains [three.js](https://threejs.org) (MIT, `vendor/three-LICENSE.txt`). The fonts, Chakra Petch in `fonts` and JetBrains Mono in `ds/fonts`, are under the SIL Open Font License 1.1, see the `OFL-*.txt` files beside them.
