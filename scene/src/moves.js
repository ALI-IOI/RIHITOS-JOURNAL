// What the drone does on each page, how it answers what you do there, and when it turns from characters into the
// solid model. step() returns offsets for whoever draws the drone: x right, y up, z towards the viewer (model units),
// pitch, yaw and roll (radians), and morph from 0 (all characters) to 1 (all solid).
const TAU = Math.PI * 2, { sin, cos, min, max, floor } = Math;
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const turn = (a) => a - TAU * Math.round(a / TAU);
const ease = (x) => { x = min(1, max(0, x)); return x * x * (3 - 2 * x); };

// each page has its own flight; t is the time spent on the page
const patrol = (t) => ({ x: sin(t * .5) * .55, z: sin(t) * .35, roll: -cos(t * .5) * .14 });
const orbit = (t) => ({ x: sin(t * .45) * .6, z: cos(t * .45) * .6, yaw: t * .45, roll: -.12 });
const scan = (t) => ({ x: sin(t * .55) * .75, yaw: sin(t * 1.1) * .7, pitch: .06 });
const columns = (t) => ({ x: [-.65, 0, .65, 0][floor(t / 1.8) % 4], y: sin(t * 3.5) * .05, pitch: .12 });
const clock = (t) => ({ y: sin(t * 1.6) * .18, yaw: floor(t) * TAU / 12 });
const approach = (t) => ({ z: .55 + sin(t * .4) * .55, y: sin(t * 1.3) * .08, pitch: .1 });
const waypoints = (t) => { const c = floor(t / 2.2) % 4; return { x: [-.55, .55, .55, -.55][c], z: [-.45, -.45, .45, .45][c], yaw: -c * TAU / 4, pitch: .1 }; };
const turntable = (t) => ({ yaw: t * .7, pitch: .24, y: sin(t * .8) * .06 });
const study = (t) => ({ y: sin(t * .7) * .1, pitch: .2 + sin(t * .5) * .08, yaw: sin(t * .25) * .5 });
const climb = (t) => { const c = (t % 6) / 6; return c < .75 ? { y: -.45 + c * 1.35, pitch: -.14 } : { y: .56 - (c - .75) * 4, pitch: .3 }; };
const circle = (t) => ({ x: cos(t * .8) * .6, y: sin(t * .8) * .3, roll: sin(t * .8) * .3, yaw: sin(t * .4) * .4 });
const proud = (t) => ({ y: .3 + sin(t * .9) * .07, yaw: sin(t * .35) * .9, pitch: -.06 });
const depart = (t) => { const c = (t % 7) / 7; return { z: -1.1 + c * 2, y: sin(c * Math.PI) * .25, pitch: .2 - c * .24 }; };
const liftoff = (t) => ({ y: -.9 + ease(t / 2.5) * .9 + sin(t * 1.2) * .05 });
const idle = (t) => ({ y: -.4 + sin(t) * .03, yaw: t * .12 });
const PAGES = {
  home: patrol, welcome: patrol, mission: orbit, tracker: scan, tools: scan, board: columns, builds: columns, daily: clock,
  inbox: approach, plan: waypoints, parts: turntable, library: turntable, port: turntable, learn: study, books: study,
  skills: climb, progress: climb, community: circle, cred: proud, apply: depart, start: liftoff, console: idle,
};

export function createMoves(view = "home") {
  const off = { x: 0, y: 0, z: 0, pitch: 0, yaw: 0, roll: 0 };
  let page = view, t = 0, cycle = 1.5, typing = 0, hop = 0, speed = 0, flip = 1, solid = 0, shown = 0, quiet = 0, lastY = scrollY, drawn = 0, praised = -1e4;
  const celebrate = () => { flip = 0; solid = 3; praised = performance.now(); };
  const awake = () => { quiet = 0; };

  addEventListener("input", (e) => { awake(); if (e.target.matches?.("input, textarea, [contenteditable]")) typing = 1; }, true);
  // something got done: the app says so itself (a status set to Done, time blocks filled in, a note ticked off, a part bought)
  addEventListener("journal:done", () => { awake(); celebrate(); });
  addEventListener("change", awake, true);
  addEventListener("click", (e) => { awake(); if (e.target.closest?.("button, a, [role=button]")) hop = 1; }, true);
  addEventListener("scroll", () => { awake(); const d = scrollY - lastY; lastY = scrollY; speed = max(-1, min(1, speed + d / 220)); }, { passive: true });
  addEventListener("pointermove", awake, { passive: true });
  addEventListener("keydown", awake, true);

  return {
    view(v) { if (v === page) return; page = v; t = 0; cycle = 3; awake(); },
    step(dt) {
      // while the screen was out of sight nothing was drawn: what happened then is over, not saved up for the way back
      const now = performance.now();
      if (now - drawn > 1000) { typing = hop = speed = 0; if (now - praised > 1000) { flip = 1; solid = 0; } }
      drawn = now;
      t += dt; cycle += dt; quiet += dt;
      const want = (quiet > 45 ? idle : PAGES[page] || patrol)(t);
      for (const k of ["x", "y", "z", "pitch", "roll"]) off[k] = damp(off[k], want[k] || 0, 2.2, dt);
      off.yaw += turn((want.yaw || 0) - off.yaw) * (1 - Math.exp(-2.6 * dt));

      typing = damp(typing, 0, 3, dt); hop = damp(hop, 0, 5, dt); speed = damp(speed, 0, 2.5, dt); solid = max(0, solid - dt);
      flip = min(1, flip + dt / 1.1);
      // every 11 s: characters, the model forms out of them, holds, and breaks up again
      const c = cycle % 11, breathe = ease((c - 4) / 1.5) - ease((c - 9.3) / 1.5);
      shown = damp(shown, min(1, max(0, breathe, min((3 - solid) * 2.5, solid * 1.5))), 6, dt);   // never snaps
      return {
        x: off.x,
        y: off.y + hop * .12 + sin(ease(flip) * Math.PI) * .45 + speed * .22 + typing * sin(t * 24) * .025,
        z: off.z,
        pitch: off.pitch + speed * .35 + typing * .16,
        yaw: off.yaw + typing * sin(t * 17) * .09,
        roll: off.roll + (flip < 1 ? ease(flip) * TAU : 0),
        morph: shown < .004 ? 0 : shown > .996 ? 1 : shown,
      };
    },
  };
}
