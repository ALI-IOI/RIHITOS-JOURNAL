// The live screen at the top of every page: a quadcopter flying its route over contour-line ground, drawn in characters.
// One gate per roadmap phase. The lens (at the pointer, or drifting by itself) shows the solid model underneath.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import model from "../drone.glb?inline";   // a data: address
import { Ascii } from "./ascii.js";
import { createMoves } from "./moves.js";

const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const GAP = 9;                                   // distance between gates
// where the camera stands on each page: [angle round the drone, height, distance]
const POSE = {
  home: [.62, 1.45, 5.1], mission: [2.75, 2.6, 7.2], tracker: [-.5, 2.2, 5.2], board: [.05, 4.6, 4.2], daily: [1.2, .7, 5.4], inbox: [-1.1, 1.3, 5.4],
  plan: [2.5, 4.2, 7.4], parts: [.8, 3.4, 4], skills: [-.8, -.7, 4.6], learn: [1.8, 1.6, 5.8], books: [-1.6, 1.1, 5.2], community: [2.2, .9, 6.2],
  cred: [-.2, 1, 5.2], port: [.35, .4, 4.8], apply: [3, 1.2, 6.2], start: [0, 1.7, 6.4], console: [-.75, 5, 4.4],
  builds: [.7, 2.9, 4.4], bench: [2.72, 1, 5], field: [-.4, 1.4, 6.6], record: [1.5, 2.4, 5.6], concepts: [-1.2, 2, 4.8], map: [.2, 5, 5.4], notes: [1.9, .9, 5.2], contribute: [-2.4, 1.6, 6], public: [.5, .8, 6.2],
};

export async function create({ stage, phases, now, dark, view, font, touch, onFirstFrame, onLost }) {
  const canvas = document.createElement("canvas");
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "low-power" });
  renderer.setClearColor(0, 0);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, .1, 90);
  const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), .03).texture; pmrem.dispose();
  const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(3, 6, 4); scene.add(key);
  const back = new THREE.DirectionalLight(0x8ccbff, 2.2); back.position.set(-5, 2, -5); scene.add(back);
  const ascii = new Ascii(renderer, font);

  // ---- the drone
  const bytes = Uint8Array.from(atob(model.slice(model.indexOf(",") + 1)), (c) => c.charCodeAt(0));
  const gltf = await new GLTFLoader().parseAsync(bytes.buffer, "");
  const body = gltf.scene, box = new THREE.Box3().setFromObject(body), size = box.getSize(new THREE.Vector3());
  body.scale.setScalar(2.7 / Math.max(size.x, size.z)); box.getCenter(body.position).multiplyScalar(-body.scale.x);
  const drone = new THREE.Group(); drone.add(body); scene.add(drone);
  // the drone alone is on layer 1, for its solid drawing; the lights have to be there with it
  body.traverse((o) => { if (o.isMesh) o.layers.enable(1); }); key.layers.enable(1); back.layers.enable(1);
  const moves = createMoves(view), form = { k: 0, x: 0, y: 0, r: 1 };
  const props = [0, 1, 2, 3].map((i) => body.getObjectByName("Prop" + i)).filter(Boolean), gimbal = body.getObjectByName("Gimbal");

  // ---- one gate per phase, laid out along +Z (the nose); passed gates are green, the current one orange
  const ring = new THREE.TorusGeometry(2.5, .085, 5, 6), foot = new THREE.CylinderGeometry(.05, .05, 2.6, 5);
  const gates = phases.map((p, i) => {
    const m = new THREE.MeshStandardMaterial({ roughness: .5, metalness: .1, transparent: true }), g = new THREE.Group(), r = new THREE.Mesh(ring, m); r.rotation.z = Math.PI / 6;
    const legs = [-1, 1].map((s) => { const l = new THREE.Mesh(foot, m); l.position.set(s * 1.3, -3.4, 0); return l; });
    g.add(r, ...legs); g.userData = { m, i }; scene.add(g); return g;
  });

  // ---- ground: contour lines of a height field that slides past underneath
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 90, 120, 120).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: { uZ: { value: 0 }, uCol: { value: new THREE.Color() }, uK: { value: 1 } }, transparent: true,
    vertexShader: `uniform float uZ; varying float vH, vD;
      float h(vec2 p) { return sin(p.x * .31 + 1.3) * cos(p.y * .23) + .55 * sin(p.x * .13 - p.y * .37) + .3 * sin(p.x * .7 + p.y * .53); }
      void main() { vec3 p = position; vec2 w = p.xz + vec2(0., uZ); vH = h(w); p.y += vH * 1.15 * smoothstep(1., 12., abs(p.x) + 2.); vD = length(p.xz); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform vec3 uCol; uniform float uK; varying float vH, vD;
      void main() { float f = vH * 3.2, w = fwidth(f) * 1.3; float l = 1. - smoothstep(0., w, abs(fract(f) - .5));
        float a = l * smoothstep(38., 7., vD) * uK; gl_FragColor = vec4(uCol * a, a); }`,
    premultipliedAlpha: true,
  }));
  ground.position.y = -4.2; scene.add(ground);

  // ---- look
  let night = dark;
  const tone = { past: 0, now: 0, next: 0 };
  function look(d) {
    night = d; const u = ascii.show.uniforms;
    u.uLight.value = d ? 0 : 1; u.uInk.value.set(0x000000).setRGB(.1, .13, .16); u.uMark.value.setRGB(...(d ? [1, .48, .1] : [.66, .27, 0]));
    ground.material.uniforms.uCol.value.setRGB(...(d ? [.07, .16, .24] : [.12, .15, .18])); ground.material.uniforms.uK.value = d ? 1 : .8;
    tone.past = d ? 0x2f9e68 : 0x1c6b42; tone.now = 0xff7a1a; tone.next = d ? 0x55707f : 0x8a99a5; paintGates();
  }
  function paintGates() { gates.forEach((g) => g.userData.m.color.set(g.userData.i < now ? tone.past : g.userData.i === now ? tone.now : tone.next)); }

  // ---- size
  let w = 1, h = 1, tall = false;
  // while motion is paused: seconds to settle before the next single picture (0 = just draw it again, -1 = nothing to draw)
  let redraw = 4;
  function resize() {
    w = stage.clientWidth; h = stage.clientHeight; if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, touch ? 1.75 : 1.5);
    renderer.setPixelRatio(1); renderer.setSize(Math.round(w * dpr), Math.round(h * dpr), false);
    const was = tall; tall = w < 760; redraw = Math.max(redraw, tall !== was ? 4 : 0); ascii.resize(w, h, dpr, w < 760 ? 10 : 13); ascii.dpr = dpr;
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }

  // ---- lens: follows a mouse, otherwise wanders over the drone
  const lens = new THREE.Vector3(), aim = new THREE.Vector2(); let mouse = false, mx = 0, my = 0;
  const move = (e) => { if (e.pointerType !== "mouse") return; const r = stage.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; mouse = my >= 0 && my <= r.height; };
  addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { mouse = false; });

  // ---- one step
  const cam = { a: POSE.home[0], y: POSE.home[1], d: POSE.home[2] * 1.5, shift: 0 }; let page = view, bank = 0, t = 0, att = null, look2 = new THREE.Vector3(), seen = new THREE.Vector3();
  function step(dt) {
    t += dt; const home = page === "home", [a, y, d] = POSE[page] || POSE.home;
    const way = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);   // scrolling flies the eye round the drone
    cam.a = damp(cam.a, a + Math.sin(t * .13) * .16 + way * 1.5, 1.7, dt); cam.y = damp(cam.y, y + Math.sin(way * Math.PI) * 1.2, 1.7, dt); cam.d = damp(cam.d, d * (tall ? 1.3 : 1), 1.7, dt);
    cam.shift = damp(cam.shift, tall ? (home ? 0 : .28) : home ? .21 : .27, 2.4, dt); bank = damp(bank, 0, 1.3, dt);
    const px = mouse ? mx / w - .5 : 0, py = mouse ? my / h - .5 : 0;
    // the page's flight, in the camera's own directions so left is left from wherever it stands
    const m = moves.step(dt), s = Math.sin(cam.a), c = Math.cos(cam.a), reach = tall ? .6 : 1;
    drone.position.set(Math.sin(t * .7) * .1 + (m.x * c + m.z * s) * reach, Math.sin(t * 1.15) * .09 + m.y * reach, (m.z * c - m.x * s) * reach);
    drone.rotation.set(.1 + Math.sin(t * .9) * .025 + m.pitch, Math.sin(t * .31) * .09 + m.yaw + px * .5, bank + Math.sin(t * .7 + 1) * .05 + m.roll, "XYZ");
    // a log being replayed: nose up lifts +Z, a right roll drops the right side (-X), and nothing else tilts it
    if (att) { drone.position.set(0, 0, 0); drone.rotation.set(-att.pitch, 0, att.roll, "YXZ"); }
    props.forEach((p, i) => { p.rotation.y += dt * (i % 2 ? -34 : 34); }); if (gimbal) gimbal.rotation.x = Math.sin(t * .5) * .25 + py * .5;
    // the route: gates come towards the nose, the current gate is the next one in front
    const slide = (t * .9) % (GAP * gates.length);
    gates.forEach((g) => { const span = GAP * gates.length; let z = ((g.userData.i - now) * GAP + 7 - slide) % span; if (z < -GAP * 1.6) z += span; if (z > span - GAP * 1.6) z -= span;
      g.position.set(Math.sin(z * .09) * 2.6, Math.sin(z * .13) * .7, z); g.rotation.y = Math.cos(z * .09) * .23; g.visible = z > -14 && z < 46; });
    ground.material.uniforms.uZ.value = t * .9;
    camera.position.set(Math.sin(cam.a) * cam.d + px * .5, cam.y - py * .5, Math.cos(cam.a) * cam.d);
    // a gate about to pass the camera fades out, so its post never sweeps across the words
    gates.forEach((g) => { const o = THREE.MathUtils.smoothstep(camera.position.distanceTo(g.position), 5.2, 7.5); g.userData.m.opacity = o; if (o < .02) g.visible = false; });
    look2.set(0, tall && home ? -.25 : 0, 0); camera.lookAt(look2);
    camera.setViewOffset(w, h, -cam.shift * w, home ? 0 : tall ? -h * .12 : -h * .02, w, h);
    // lens in device pixels, y up
    seen.copy(drone.position).project(camera); const R = tall ? (home ? 46 : 32) : home ? 92 : 62;
    if (mouse) aim.set(mx, h - my); else aim.set((seen.x * .5 + .5) * w + Math.sin(t * .42) * w * (tall && home ? .12 : .045), (seen.y * .5 + .5) * h + Math.sin(t * .67) * h * .05);
    if (!lens.z) lens.set(aim.x, aim.y, 1);
    lens.x = damp(lens.x, aim.x, mouse ? 14 : 2.5, dt); lens.y = damp(lens.y, aim.y, mouse ? 14 : 2.5, dt); lens.z = damp(lens.z, R, 4, dt);
    ascii.show.uniforms.uLens.value.set(lens.x * ascii.dpr, lens.y * ascii.dpr, lens.z * ascii.dpr);
    form.k = m.morph; form.x = (seen.x * .5 + .5) * w * ascii.dpr; form.y = (seen.y * .5 + .5) * h * ascii.dpr;
    form.r = h * ascii.dpr * 1.7 / (camera.position.distanceTo(drone.position) * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  }

  // ---- loop: runs only while the screen is on show; phones draw every other frame
  let raf = 0, last = 0, onShow = true, stopped = false;
  const gap = touch ? 1000 / 32 : 0;
  function frame(n) {
    raf = requestAnimationFrame(frame); if (gap && n - last < gap) return;
    if (document.documentElement.classList.contains("jr-paused")) {   // "Pause motion": one settled picture, drawn again only when the page, size or colours change
      last = n; if (redraw >= 0) { step(redraw); redraw = -1; ascii.render(scene, camera, form); } return;
    }
    redraw = -1;
    const dt = Math.min(.08, (n - last) / 1000 || .016); last = n; step(dt); ascii.render(scene, camera, form);
  }
  function run() { const go = onShow && !document.hidden && !stopped && w > 1; if (go && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } else if (!go && raf) { cancelAnimationFrame(raf); raf = 0; } }
  new IntersectionObserver(([e]) => { onShow = e.isIntersecting; run(); }).observe(stage);
  new ResizeObserver(() => { resize(); if (w > 1 && !stopped) { ascii.render(scene, camera, form); } run(); }).observe(stage);
  document.addEventListener("visibilitychange", run);
  canvas.addEventListener("webglcontextlost", () => { stopped = true; run(); onLost?.(); });

  try { await document.fonts.load(`600 20px ${font}`); } catch { /* the fallback face draws the characters */ }
  look(dark); resize(); step(.016); ascii.render(scene, camera); stage.append(canvas); onFirstFrame?.(); run();

  return {
    setView(v) { moves.view(v); if (v === page) return; redraw = 4; bank = (POSE[v]?.[0] ?? 0) > cam.a ? -.5 : .5; page = v; },
    setDark(d) { look(d); redraw = Math.max(redraw, 0); if (!raf) ascii.render(scene, camera, form); },
    setPhase(i) { now = i; paintGates(); redraw = Math.max(redraw, 0); },
    setAttitude(roll, pitch) { att = roll == null ? null : { roll, pitch }; redraw = Math.max(redraw, 0); },   // radians; none gives the drone back its own flight
    setRunning(on) { stopped = !on; run(); },
  };
}
