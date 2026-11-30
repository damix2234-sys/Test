// Dominium map view: province triangles are rendered into an ID buffer; a full-screen pass colours provinces by owner
// and draws province / country borders and coastlines by comparing neighbouring IDs, so borders follow every
// change of ownership instantly. Labels and army badges are drawn on a 2D canvas on top.
import * as THREE from 'three';

const OW = 64;  // owner/flag texture width

export class MapView {
  constructor(glCanvas, labelCanvas, data) {
    this.data = data;
    const N = data.provinces.length;
    this.N = N;
    this.renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: false, alpha: false, preserveDrawingBuffer: false });
    this.renderer.setClearColor(0x000000, 1);
    this.lc = labelCanvas; this.ctx = labelCanvas.getContext('2d');
    const [X0, Y0, X1, Y1] = data.bounds;
    this.bounds = { X0, Y0, X1, Y1 };
    // ---------- province mesh (ID pass)
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(data.pos, 2, true));
    g.setAttribute('pid', new THREE.BufferAttribute(data.pid, 1, false));
    g.setIndex(new THREE.BufferAttribute(data.idx, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0.5, 0.5, 0), 1);   // 2D positions: skip three's auto bounds
    this.idMat = new THREE.ShaderMaterial({
      uniforms: { bmin: { value: new THREE.Vector2(X0, Y0) }, bmax: { value: new THREE.Vector2(X1, Y1) } },
      vertexShader: `
        attribute float pid; uniform vec2 bmin, bmax; varying float vId;
        void main(){ vec2 p = mix(bmin, bmax, position.xy); vId = pid + 1.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0); }`,
      fragmentShader: `
        varying float vId;
        void main(){ float id = floor(vId + 0.5); gl_FragColor = vec4(mod(id, 256.0) / 255.0, floor(id / 256.0) / 255.0, 0.0, 1.0); }`,
    });
    this.idScene = new THREE.Scene();
    this.idMesh = new THREE.Mesh(g, this.idMat); this.idMesh.frustumCulled = false;
    this.idScene.add(this.idMesh);
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
    // ---------- data textures
    const OH = Math.ceil(N / OW);
    this.ownerData = new Uint8Array(OW * OH * 4);
    this.ownerTex = new THREE.DataTexture(this.ownerData, OW, OH, THREE.RGBAFormat);
    this.ownerTex.magFilter = this.ownerTex.minFilter = THREE.NearestFilter;
    this.colorData = new Uint8Array(1024 * 4);
    this.colorTex = new THREE.DataTexture(this.colorData, 1024, 1, THREE.RGBAFormat);
    this.colorTex.magFilter = this.colorTex.minFilter = THREE.NearestFilter;
    // ---------- composite pass
    this.compMat = new THREE.ShaderMaterial({
      uniforms: {
        tId: { value: null }, tOwner: { value: this.ownerTex }, tColor: { value: this.colorTex },
        texel: { value: new THREE.Vector2(1, 1) }, ow: { value: new THREE.Vector2(OW, OH) },
        provAlpha: { value: 0.3 }, dpr: { value: 1 }, sel: { value: 0 }, selOwner: { value: -1 }, time: { value: 0 },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
      fragmentShader: `
        precision highp float;
        uniform sampler2D tId, tOwner, tColor; uniform vec2 texel, ow; uniform float provAlpha, dpr, sel, selOwner, time;
        varying vec2 vUv;
        float idAt(vec2 uv){ vec4 c = texture2D(tId, uv); return floor(c.r * 255.0 + 0.5) + 256.0 * floor(c.g * 255.0 + 0.5); }
        vec4 info(float id){ float i = id - 1.0; vec2 t = (vec2(mod(i, ow.x), floor(i / ow.x)) + 0.5) / ow; return texture2D(tOwner, t); }
        float ownerOf(float id){ if (id < 0.5) return -1.0; vec4 o = info(id); return floor(o.r * 255.0 + 0.5) + 256.0 * floor(o.g * 255.0 + 0.5); }
        vec3 colorOf(float owner){ return texture2D(tColor, vec2((owner + 0.5) / 1024.0, 0.5)).rgb; }
        void main(){
          float id = idAt(vUv);
          vec3 seaDeep = vec3(0.075, 0.13, 0.20), seaShallow = vec3(0.13, 0.22, 0.31);
          float s1 = dpr, s2 = 2.0 * dpr;
          if (id < 0.5) {
            // sea: shallow halo along the coast
            float coast = 0.0;
            for (int k = 0; k < 8; k++) {
              float a = float(k) * 0.785398;
              vec2 d = vec2(cos(a), sin(a)) * texel;
              if (idAt(vUv + d * 3.0 * dpr) > 0.5) coast = max(coast, 0.55);
              if (idAt(vUv + d * 6.0 * dpr) > 0.5) coast = max(coast, 0.25);
            }
            vec3 c = mix(seaDeep, seaShallow, coast) + 0.015 * sin(vUv.y * 900.0) * 0.0;
            gl_FragColor = vec4(c, 1.0); return;
          }
          float own = ownerOf(id);
          vec4 inf = info(id);
          vec3 c = colorOf(own);
          // flags: b = highlight (move targets), a = tint (0.5 neutral, <0.5 enemy, >0.5 ally)
          float hl = inf.b;
          float pulse = 0.38 + 0.17 * sin(time * 5.0);
          if (hl > 0.75) c = mix(c, vec3(1.0, 0.93, 0.55), pulse);
          else if (hl > 0.25) c = mix(c, vec3(1.0, 0.25, 0.15), pulse);
          if (abs(id - sel) < 0.5) c = mix(c, vec3(1.0), 0.28);
          // borders
          float prov = 0.0, ctry = 0.0, coast = 0.0, selb = 0.0;
          vec2 o1[4]; o1[0] = vec2(s1, 0.0); o1[1] = vec2(-s1, 0.0); o1[2] = vec2(0.0, s1); o1[3] = vec2(0.0, -s1);
          for (int k = 0; k < 4; k++) {
            float n = idAt(vUv + o1[k] * texel);
            if (n != id) {
              if (n < 0.5) coast = 1.0;
              else if (ownerOf(n) != own) ctry = 1.0;
              else prov = 1.0;
              if (abs(id - sel) < 0.5 || abs(n - sel) < 0.5) selb = 1.0;
            }
          }
          for (int k = 0; k < 4; k++) {
            float n = idAt(vUv + o1[k] * texel * 2.0);
            if (n != id && n > 0.5 && ownerOf(n) != own) ctry = max(ctry, 0.7);
            if (n < 0.5) coast = max(coast, 0.6);
          }
          c = mix(c, c * 0.55, prov * provAlpha);
          c = mix(c, vec3(0.08, 0.07, 0.06), ctry * 0.85);
          c = mix(c, vec3(0.05, 0.08, 0.1), coast * 0.8);
          c = mix(c, vec3(1.0, 1.0, 0.85), selb);
          gl_FragColor = vec4(c, 1.0);
        }`,
      depthTest: false, depthWrite: false,
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.compMat);
    this.quad.frustumCulled = false;
    this.compScene = new THREE.Scene(); this.compScene.add(this.quad);
    this.target = null;
    // ---------- view state
    this.cx = 15; this.cy = 25; this.zoom = 1;   // zoom = screen pixels per map unit (css px)
    this.dirty = true; this.sel = -1;
    this.labels = []; this.badges = [];
    this.areas = this.computeAreas();
    this.resize();
  }

  computeAreas() {
    const { pos, pid, idx } = this.data, a = new Float64Array(this.N);
    const { X0, Y0, X1, Y1 } = this.bounds, sx = (X1 - X0) / 65535, sy = (Y1 - Y0) / 65535;
    for (let t = 0; t < idx.length; t += 3) {
      const i = idx[t], j = idx[t + 1], k = idx[t + 2];
      const ax = pos[2 * i] * sx, ay = pos[2 * i + 1] * sy, bx = pos[2 * j] * sx, by = pos[2 * j + 1] * sy, cx = pos[2 * k] * sx, cy = pos[2 * k + 1] * sy;
      a[pid[i]] += Math.abs((bx - ax) * (cy - ay) - (cx - ax) * (by - ay)) * 0.5;
    }
    return a;
  }

  setColors(colors) {   // array of '#rrggbb' per country
    colors.forEach((h, i) => {
      const v = parseInt(h.slice(1), 16);
      this.colorData.set([(v >> 16) & 255, (v >> 8) & 255, v & 255, 255], i * 4);
    });
    this.colorTex.needsUpdate = true; this.dirty = true;
  }
  setOwners(owner, hl, tint) {
    for (let i = 0; i < this.N; i++) {
      const o = owner[i];
      this.ownerData[i * 4] = o & 255; this.ownerData[i * 4 + 1] = o >> 8;
      this.ownerData[i * 4 + 2] = hl ? hl[i] : 0; this.ownerData[i * 4 + 3] = tint ? tint[i] : 128;
    }
    this.ownerTex.needsUpdate = true; this.dirty = true;
  }

  resize() {
    const w = this.lc.clientWidth || window.innerWidth, h = this.lc.clientHeight || window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = w; this.h = h;
    this.renderer.setPixelRatio(this.dpr); this.renderer.setSize(w, h, false);
    this.lc.width = Math.round(w * this.dpr); this.lc.height = Math.round(h * this.dpr);
    const W = Math.round(w * this.dpr), H = Math.round(h * this.dpr);
    if (this.target) this.target.dispose();
    this.target = new THREE.WebGLRenderTarget(W, H, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
    this.compMat.uniforms.tId.value = this.target.texture;
    this.compMat.uniforms.texel.value.set(1 / W, 1 / H);
    this.compMat.uniforms.dpr.value = this.dpr;
    this.minZoom = Math.max(w / (this.bounds.X1 - this.bounds.X0), h / (this.bounds.Y1 - this.bounds.Y0));
    this.zoom = Math.max(this.zoom, this.minZoom);
    this.clamp(); this.dirty = true;
  }
  clamp() {
    const { X0, Y0, X1, Y1 } = this.bounds;
    this.zoom = Math.min(Math.max(this.zoom, this.minZoom), 120);
    const hw = this.w / 2 / this.zoom, hh = this.h / 2 / this.zoom;
    this.cx = Math.min(Math.max(this.cx, X0 + hw), X1 - hw);
    this.cy = Math.min(Math.max(this.cy, Y0 + hh), Y1 - hh);
  }
  screenToMap(sx, sy) { return [this.cx + (sx - this.w / 2) / this.zoom, this.cy - (sy - this.h / 2) / this.zoom]; }
  mapToScreen(x, y) { return [(x - this.cx) * this.zoom + this.w / 2, (this.cy - y) * this.zoom + this.h / 2]; }
  pan(dx, dy) { this.cx -= dx / this.zoom; this.cy += dy / this.zoom; this.clamp(); this.dirty = true; }
  zoomAt(f, sx, sy) {
    const [mx, my] = this.screenToMap(sx, sy);
    this.zoom *= f; this.clamp();
    const [nx, ny] = this.screenToMap(sx, sy);
    this.cx += mx - nx; this.cy += my - ny; this.clamp(); this.dirty = true;
  }
  focus(x, y, zoom) { this.cx = x; this.cy = y; if (zoom) this.zoom = zoom; this.clamp(); this.dirty = true; }

  pick(sx, sy) {
    if (!this.target) return -1;
    this.renderID();
    const px = new Uint8Array(4);
    const x = Math.round(sx * this.dpr), y = Math.round((this.h - sy) * this.dpr);
    this.renderer.readRenderTargetPixels(this.target, x, y, 1, 1, px);
    const id = px[0] + 256 * px[1];
    return id - 1;
  }
  renderID() {
    const hw = this.w / 2 / this.zoom, hh = this.h / 2 / this.zoom;
    const c = this.camera;
    c.left = this.cx - hw; c.right = this.cx + hw; c.top = this.cy + hh; c.bottom = this.cy - hh; c.updateProjectionMatrix();
    this.renderer.setRenderTarget(this.target); this.renderer.setClearColor(0x000000, 1); this.renderer.clear();
    this.renderer.render(this.idScene, c); this.renderer.setRenderTarget(null);
  }
  render(time) {
    const u = this.compMat.uniforms;
    u.time.value = time; u.sel.value = this.sel + 1;
    u.provAlpha.value = Math.min(0.55, Math.max(0.12, (this.zoom - this.minZoom * 1.2) / (this.minZoom * 6) * 0.55 + 0.12));
    this.renderID();
    this.renderer.render(this.compScene, this.camera);
    this.drawOverlay();
    this.dirty = false;
  }

  // ---------- labels & badges (2D canvas)
  setLabels(labels) { this.labels = labels; this.dirty = true; }     // [{text, x, y, size(map units), color}]
  setBadges(badges) { this.badges = badges; this.dirty = true; }     // [{x, y, text, color, mine}]
  drawOverlay() {
    const ctx = this.ctx, d = this.dpr;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    // country names (faded when army badges are shown)
    const badges = this.zoom > this.minZoom * 3.2;
    ctx.globalAlpha = badges ? 0.55 : 1;
    for (const L of this.labels) {
      const px = L.size * this.zoom;
      if (px < 9) continue;
      const fs = Math.min(px, 46);
      const [sx, sy] = this.mapToScreen(L.x, L.y);
      if (sx < -200 || sx > this.w + 200 || sy < -50 || sy > this.h + 50) continue;
      ctx.font = `600 ${fs.toFixed(1)}px Georgia, 'Times New Roman', serif`;
      ctx.lineWidth = Math.max(2, fs / 7); ctx.strokeStyle = 'rgba(15,12,8,0.55)'; ctx.fillStyle = 'rgba(255,250,235,0.92)';
      const t = fs > 16 ? L.text.toUpperCase() : L.text;
      ctx.letterSpacing = fs > 16 ? `${(fs * 0.08).toFixed(1)}px` : '0px';
      ctx.strokeText(t, sx, sy); ctx.fillText(t, sx, sy);
    }
    ctx.letterSpacing = '0px'; ctx.globalAlpha = 1;
    // army badges
    if (badges) {
      ctx.font = `700 11px system-ui, sans-serif`;
      for (const B of this.badges) {
        const [sx, sy] = this.mapToScreen(B.x, B.y);
        if (sx < -20 || sx > this.w + 20 || sy < -20 || sy > this.h + 20) continue;
        const w = Math.max(18, ctx.measureText(B.text).width + 10), h = 15;
        ctx.fillStyle = B.mine ? 'rgba(25,22,16,0.88)' : 'rgba(60,15,12,0.85)';
        ctx.strokeStyle = B.color; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(sx - w / 2, sy - h / 2, w, h, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f3e7c9'; ctx.fillText(B.text, sx, sy + 0.5);
      }
    }
  }
}
