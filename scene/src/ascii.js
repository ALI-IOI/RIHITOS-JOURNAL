// Turns a rendered picture into characters, on the GPU, in two passes:
// 1. one texel per character cell: light in six zones of the cell is compared with the shape of every glyph;
// 2. the winning glyph is drawn from an atlas. Inside the lens the picture itself shows instead.
// A body (the meshes on layer 1) can also be drawn solid: render() takes how far it has formed, and the cells
// it covers turn from characters into the model, from its middle outwards. In the lens they are the other way round.
import * as THREE from "three";

const GLYPHS = " .'`,:;-_~=+<>/\\|()[]{}^!?ilc7vxzoTLJYsuneXVA4K20OQ8#%&@$BMW";
const N = GLYPHS.length;

const quad = `out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;

export class Ascii {
  constructor(renderer, font) {
    this.renderer = renderer; this.font = font;
    this.full = new THREE.WebGLRenderTarget(4, 4, { samples: 4, type: THREE.HalfFloatType });
    this.solid = new THREE.WebGLRenderTarget(4, 4, { samples: 4, type: THREE.HalfFloatType });
    this.cells = new THREE.WebGLRenderTarget(4, 4, { magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter, depthBuffer: false });
    this.shapes = Array.from({ length: N * 2 }, () => new THREE.Vector3());
    this.pick = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false,
      uniforms: { tPic: { value: this.full.texture }, uGrid: { value: new THREE.Vector2() }, uShape: { value: this.shapes } },
      vertexShader: quad,
      fragmentShader: `
        in vec2 vUv; out vec4 o; uniform sampler2D tPic; uniform vec2 uGrid; uniform vec3 uShape[${N * 2}];
        vec4 at(vec2 cell, vec2 p) { vec4 c = texture(tPic, (cell + p) / uGrid); return vec4(pow(clamp(c.rgb, 0., 1.), vec3(.4545)) * c.a, c.a); }
        float lum(vec4 c) { return dot(c.rgb, vec3(.3, .55, .15)); }
        void main() {
          vec2 cell = floor(gl_FragCoord.xy); vec4 sum = vec4(0.); float z[6];
          for (int i = 0; i < 6; i++) {
            vec2 mid = vec2(i % 2 == 0 ? .25 : .75, (5. - 2. * float(i / 2)) / 6.);
            vec4 a = at(cell, mid + vec2(-.12, .08)) + at(cell, mid + vec2(.12, .08)) + at(cell, mid + vec2(-.12, -.08)) + at(cell, mid + vec2(.12, -.08));
            z[i] = lum(a) / 4.; sum += a / 24.;
          }
          float top = 0.; for (int i = 0; i < 6; i++) top = max(top, z[i]);
          if (top < .035) { o = vec4(0.); return; }
          for (int i = 0; i < 6; i++) z[i] = z[i] * z[i] / top;          // sharpens edges inside the cell
          vec3 A = vec3(z[0], z[1], z[2]), B = vec3(z[3], z[4], z[5]); float best = 1e9; int hit = 0;
          for (int g = 0; g < ${N}; g++) {
            vec3 a = A - uShape[g * 2], b = B - uShape[g * 2 + 1]; float d = dot(a, a) + dot(b, b);
            if (d < best) { best = d; hit = g; }
          }
          vec3 hue = sum.rgb / max(max(sum.r, max(sum.g, sum.b)), 1e-3);
          o = vec4(hue * (.42 + .58 * clamp(top * 1.25, 0., 1.)), float(hit) / 255.);
        }`,
    });
    this.show = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, transparent: true, premultipliedAlpha: true, blending: THREE.NoBlending,
      uniforms: {
        tPic: { value: this.full.texture }, tCells: { value: this.cells.texture }, tAtlas: { value: null }, tSolid: { value: this.solid.texture }, uMorph: { value: 0 }, uBody: { value: new THREE.Vector3() },
        uGrid: { value: new THREE.Vector2() }, uSize: { value: new THREE.Vector2() }, uCell: { value: new THREE.Vector2() },
        uLens: { value: new THREE.Vector3() }, uInk: { value: new THREE.Color() }, uMark: { value: new THREE.Color() }, uLight: { value: 0 }, uPx: { value: 1 },
      },
      vertexShader: quad,
      fragmentShader: `
        in vec2 vUv; out vec4 o; uniform sampler2D tPic, tCells, tAtlas, tSolid; uniform float uMorph; uniform vec3 uBody; uniform vec2 uGrid, uSize, uCell; uniform vec3 uLens, uInk, uMark; uniform float uLight, uPx;
        void main() {
          vec2 px = vUv * uSize, cellAt = px / uCell, cell = floor(cellAt), in1 = cellAt - cell;
          vec4 c = texelFetch(tCells, ivec2(cell), 0); float g = floor(c.a * 255. + .5);
          float ink = texture(tAtlas, vec2((g + in1.x) / ${N}., in1.y)).r;
          float sat = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
          vec3 day = mix(uInk, c.rgb * .62, smoothstep(.18, .5, sat));    // dark ink on the light sheet, colour kept where there is some
          vec3 col = mix(c.rgb, day, uLight);
          vec4 text = vec4(col * ink, ink);
          vec4 pic = texture(tPic, vUv); pic.rgb = pow(clamp(pic.rgb, 0., 1.), vec3(.4545)); pic.rgb *= pic.a;
          vec2 d = abs(px - uLens.xy); float r = uLens.z, box = max(d.x, d.y), t = 1.25 * uPx;
          float inside = step(box, r);
          vec4 shape = text, under = pic;
          if (uMorph > 0.) {
            // is the body in this cell, and has the change reached it
            float has = 0.; for (int i = 0; i < 5; i++) { vec2 at = i == 4 ? vec2(.5) : vec2(i % 2 == 0 ? .2 : .8, i < 2 ? .2 : .8); has = max(has, texture(tSolid, (cell + at) * uCell / uSize).a); }
            float h = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
            float order = clamp(distance((cell + .5) * uCell, uBody.xy) / max(uBody.z, 1.) * .72 + h * .28, 0., 1.);
            if (has > .02) {
              float formed = step(order, uMorph * 1.06 - .03);
              vec4 body = texture(tSolid, vUv); body.rgb = pow(clamp(body.rgb, 0., 1.), vec3(.4545)); body.rgb *= body.a;
              shape = mix(text, body, formed); under = mix(body, text, formed);
              // the characters on the edge of the change reshuffle
              if (uMorph < 1. && abs(order - uMorph) < .09) {
                float g2 = floor(fract(h * 91.7 + floor(uMorph * 14.) * .137) * ${N}.);
                float i2 = texture(tAtlas, vec2((g2 + in1.x) / ${N}., in1.y)).r;
                shape = vec4(uMark * i2, i2);
              }
            }
          }
          vec4 col4 = mix(shape, under, inside);
          float edge = step(abs(box - r), t) * step(r * .62, min(d.x, d.y));                  // four corner brackets
          float tick = step(min(d.x, d.y), t) * step(r - 7. * uPx, box) * step(box, r + 7. * uPx); // and four ticks
          float m = max(edge, tick) * step(1., r);
          o = mix(col4, vec4(uMark, 1.), m);
        }`,
    });
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.pick); this.mesh.frustumCulled = false;
    this.stage = new THREE.Scene(); this.stage.add(this.mesh);
  }

  // w, h: CSS pixels; size: height of a character in CSS pixels
  resize(w, h, dpr, size) {
    const W = Math.round(w * dpr), H = Math.round(h * dpr), ch = Math.round(size * dpr), cw = Math.round(size * .6 * dpr);
    const cols = Math.ceil(W / cw), rows = Math.ceil(H / ch);
    this.full.setSize(W, H); this.solid.setSize(W, H); this.cells.setSize(cols, rows);
    const grid = new THREE.Vector2(W / cw, H / ch);
    this.show.uniforms.uGrid.value.copy(grid); this.show.uniforms.uSize.value.set(W, H); this.show.uniforms.uCell.value.set(cw, ch); this.show.uniforms.uPx.value = dpr;
    this.pick.uniforms.uGrid.value.copy(grid);
    if (this.cw !== cw || this.ch !== ch) { this.cw = cw; this.ch = ch; this.atlas(cw, ch); }
  }

  atlas(cw, ch) {
    const c = document.createElement("canvas"); c.width = cw * N; c.height = ch;
    const x = c.getContext("2d", { willReadFrequently: true });
    x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `600 ${ch * .92}px ${this.font}`;
    [...GLYPHS].forEach((g, i) => { x.save(); x.beginPath(); x.rect(i * cw, 0, cw, ch); x.clip(); x.fillText(g, (i + .5) * cw, ch * .53); x.restore(); });
    const img = x.getImageData(0, 0, c.width, ch).data, cover = new Float32Array(N * 6); let max = 0;
    for (let i = 0; i < N; i++) for (let k = 0; k < 6; k++) {
      const x0 = i * cw + (k % 2) * cw / 2, y0 = Math.floor(k / 2) * ch / 3; let s = 0, n = 0;
      for (let yy = Math.floor(y0); yy < y0 + ch / 3; yy++) for (let xx = Math.floor(x0); xx < x0 + cw / 2; xx++) { s += img[(Math.min(yy, ch - 1) * c.width + xx) * 4 + 3]; n++; }
      cover[i * 6 + k] = s / n / 255; max = Math.max(max, s / n / 255);
    }
    for (let i = 0; i < N; i++) {
      this.shapes[i * 2].fromArray(cover, i * 6).divideScalar(max); this.shapes[i * 2 + 1].fromArray(cover, i * 6 + 3).divideScalar(max);
    }
    this.show.uniforms.tAtlas.value?.dispose();
    const t = new THREE.CanvasTexture(c); t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.NearestFilter;
    // the glyphs are white on clear: read coverage from the red channel of a black background
    x.globalCompositeOperation = "destination-over"; x.fillStyle = "#000"; x.fillRect(0, 0, c.width, ch);
    this.show.uniforms.tAtlas.value = t;
  }

  // form: { k: how far formed, 0..1; x, y, r: the body on screen, in device pixels, y up }
  render(scene, camera, form) {
    const r = this.renderer, u = this.show.uniforms, k = form?.k ?? 0;
    u.uMorph.value = k;
    if (k > 0) {
      u.uBody.value.set(form.x, form.y, form.r);
      camera.layers.set(1); r.setRenderTarget(this.solid); r.clear(); r.render(scene, camera); camera.layers.set(0);
    }
    r.setRenderTarget(this.full); r.clear(); r.render(scene, camera);
    this.mesh.material = this.pick; r.setRenderTarget(this.cells); r.render(this.stage, this.cam);
    this.mesh.material = this.show; r.setRenderTarget(null); r.render(this.stage, this.cam);
  }
}
