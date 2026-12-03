// Map view of the Malazan world. Province triangles are rendered into an ID buffer; a full-screen pass draws the painted
// terrain texture, tints provinces with their owner's colour and draws province / realm borders and coastlines by comparing
// neighbouring IDs, so borders follow every change of ownership instantly. World coordinates: x right, y DOWN (as in the
// source map). Labels, towns, army badges and hero markers are drawn on a 2D canvas on top.
import * as THREE from 'three';

// older Android WebViews (Chrome < 99) have no CanvasRenderingContext2D.roundRect
if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    r = Math.max(0, Math.min(typeof r === 'number' ? r : 0, w / 2, h / 2));
    this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r);
    this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath();
  };
}

const OW = 64;  // owner/flag texture width
const MAXZ = 42;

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
      side: THREE.DoubleSide,     // the y-down camera mirrors the winding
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
    // ---------- terrain texture (painted from the canonical map by tools/build_world.py)
    this.terrain = new THREE.Texture();
    this.terrain.colorSpace = THREE.NoColorSpace;
    const caps = this.renderer.capabilities;
    this.terrain.generateMipmaps = caps.isWebGL2;
    this.terrain.minFilter = caps.isWebGL2 ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
    this.terrain.magFilter = THREE.LinearFilter;
    this.terrain.anisotropy = Math.min(4, caps.getMaxAnisotropy());
    if (data.tex) {
      const img = new Image();
      img.onload = () => { this.terrain.image = img; this.terrain.needsUpdate = true; this.compMat.uniforms.texReady.value = 1; this.dirty = true; if (this.onTexture) this.onTexture(); };
      img.src = data.tex;
    }
    // ---------- composite pass
    this.compMat = new THREE.ShaderMaterial({
      uniforms: {
        tId: { value: null }, tOwner: { value: this.ownerTex }, tColor: { value: this.colorTex }, tTex: { value: this.terrain },
        texel: { value: new THREE.Vector2(1, 1) }, ow: { value: new THREE.Vector2(OW, OH) },
        view: { value: new THREE.Vector4(0, 0, 1, 1) }, world: { value: new THREE.Vector2(X1 - X0, Y1 - Y0) },
        provAlpha: { value: 0.3 }, dpr: { value: 1 }, sel: { value: 0 }, time: { value: 0 }, fillA: { value: 0.45 },
        inactive: { value: 1023 }, texReady: { value: 0 },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
      fragmentShader: `
        precision highp float;
        uniform sampler2D tId, tOwner, tColor, tTex; uniform vec2 texel, ow, world; uniform vec4 view;
        uniform float provAlpha, dpr, sel, time, fillA, inactive, texReady;
        varying vec2 vUv;
        float idAt(vec2 uv){ vec4 c = texture2D(tId, uv); return floor(c.r * 255.0 + 0.5) + 256.0 * floor(c.g * 255.0 + 0.5); }
        vec4 info(float id){ float i = id - 1.0; vec2 t = (vec2(mod(i, ow.x), floor(i / ow.x)) + 0.5) / ow; return texture2D(tOwner, t); }
        float ownerOf(float id){ if (id < 0.5) return -1.0; vec4 o = info(id); return floor(o.r * 255.0 + 0.5) + 256.0 * floor(o.g * 255.0 + 0.5); }
        vec3 colorOf(float owner){ return texture2D(tColor, vec2((owner + 0.5) / 1024.0, 0.5)).rgb; }
        vec3 terrainAt(vec2 uv, bool land){
          vec2 wp = vec2(view.x + uv.x * view.z, view.y + (1.0 - uv.y) * view.w);
          vec3 t = texture2D(tTex, vec2(wp.x / world.x, 1.0 - wp.y / world.y)).rgb;
          vec3 fb = land ? vec3(0.62, 0.58, 0.44) : vec3(0.10, 0.17, 0.24);
          return mix(fb, t, texReady);
        }
        void main(){
          float id = idAt(vUv);
          float s1 = dpr;
          vec2 o1[4]; o1[0] = vec2(s1, 0.0); o1[1] = vec2(-s1, 0.0); o1[2] = vec2(0.0, s1); o1[3] = vec2(0.0, -s1);
          if (id < 0.5) {
            vec3 sea = terrainAt(vUv, false);
            gl_FragColor = vec4(sea, 1.0); return;
          }
          vec3 ter = terrainAt(vUv, true);
          float own = ownerOf(id);
          float lum = dot(ter, vec3(0.299, 0.587, 0.114));
          if (abs(own - inactive) < 0.5) {
            vec3 c = mix(ter, vec3(lum), 0.55) * 0.62;
            for (int k = 0; k < 4; k++) if (idAt(vUv + o1[k] * texel) < 0.5) c *= 0.45;
            gl_FragColor = vec4(c, 1.0); return;
          }
          vec4 inf = info(id);
          vec3 oc = colorOf(own);
          vec3 tint = oc * (0.42 + 0.9 * lum);
          vec3 c = mix(ter, tint, fillA);
          // flags: b = highlight (move / spell targets), a = tint (unused: 128)
          float hl = inf.b;
          float pulse = 0.30 + 0.16 * sin(time * 5.0);
          if (hl > 0.75) c = mix(c, vec3(1.0, 0.93, 0.55), pulse);
          else if (hl > 0.4) c = mix(c, vec3(1.0, 0.25, 0.15), pulse);
          else if (hl > 0.1) c = mix(c, vec3(0.55, 0.75, 1.0), pulse);
          if (abs(id - sel) < 0.5) c = mix(c, vec3(1.0), 0.22);
          // borders
          float prov = 0.0, ctry = 0.0, coast = 0.0, selb = 0.0, band = 0.0;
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
            float n2 = idAt(vUv + o1[k] * texel * 2.0);
            if (n2 != id && n2 > 0.5 && ownerOf(n2) != own) ctry = max(ctry, 0.6);
            if (n2 < 0.5) coast = max(coast, 0.45);
            float n4 = idAt(vUv + o1[k] * texel * 4.0);
            if (n4 != id && (n4 < 0.5 || ownerOf(n4) != own)) band = max(band, 1.0);
            float n6 = idAt(vUv + o1[k] * texel * 6.5);
            if (n6 != id && n6 > 0.5 && ownerOf(n6) != own) band = max(band, 0.55);
          }
          c = mix(c, oc * (0.55 + 0.6 * lum), band * 0.55 * step(0.01, fillA));
          c = mix(c, c * 0.5, prov * provAlpha);
          c = mix(c, vec3(0.07, 0.06, 0.05), ctry * 0.85);
          c = mix(c, vec3(0.06, 0.07, 0.08), coast * 0.75);
          c = mix(c, vec3(1.0, 0.97, 0.8), selb);
          gl_FragColor = vec4(c, 1.0);
        }`,
      depthTest: false, depthWrite: false,
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.compMat);
    this.quad.frustumCulled = false;
    this.compScene = new THREE.Scene(); this.compScene.add(this.quad);
    this.target = null;
    // ---------- view state
    this.cx = (X0 + X1) / 2; this.cy = (Y0 + Y1) / 2; this.zoom = 1;   // zoom = screen pixels per map unit (css px)
    this.dirty = true; this.sel = -1;
    this.labels = []; this.badges = []; this.places = []; this.active = null; this.mapMode = 'pol';
    this.routes = []; this.battles = []; this.roads = null; this.hits = []; this.anim = 0; this.odirty = false;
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

  setColors(colors) {   // array of '#rrggbb' per faction index
    colors.forEach((h, i) => {
      const v = parseInt(h.slice(1), 16);
      this.colorData.set([(v >> 16) & 255, (v >> 8) & 255, v & 255, 255], i * 4);
    });
    this.colorTex.needsUpdate = true; this.dirty = true;
  }
  setInactive(idx) { this.compMat.uniforms.inactive.value = idx; this.dirty = true; }
  setMode(mode) { this.mapMode = mode; this.compMat.uniforms.fillA.value = mode === 'ter' ? 0.0 : 0.45; this.dirty = true; }
  setOwners(owner, hl) {
    for (let i = 0; i < this.N; i++) {
      const o = owner[i];
      this.ownerData[i * 4] = o & 255; this.ownerData[i * 4 + 1] = o >> 8;
      this.ownerData[i * 4 + 2] = hl ? hl[i] : 0; this.ownerData[i * 4 + 3] = 128;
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
    this.zoom = Math.min(Math.max(this.zoom, this.minZoom), MAXZ);
    const hw = this.w / 2 / this.zoom, hh = this.h / 2 / this.zoom;
    this.cx = Math.min(Math.max(this.cx, X0 + hw), X1 - hw);
    this.cy = Math.min(Math.max(this.cy, Y0 + hh), Y1 - hh);
  }
  screenToMap(sx, sy) { return [this.cx + (sx - this.w / 2) / this.zoom, this.cy + (sy - this.h / 2) / this.zoom]; }
  mapToScreen(x, y) { return [(x - this.cx) * this.zoom + this.w / 2, (y - this.cy) * this.zoom + this.h / 2]; }
  pan(dx, dy) { this.cx -= dx / this.zoom; this.cy -= dy / this.zoom; this.clamp(); this.dirty = true; }
  zoomAt(f, sx, sy) {
    const [mx, my] = this.screenToMap(sx, sy);
    this.zoom *= f; this.clamp();
    const [nx, ny] = this.screenToMap(sx, sy);
    this.cx += mx - nx; this.cy += my - ny; this.clamp(); this.dirty = true;
  }
  focus(x, y, zoom) { this.cx = x; this.cy = y; if (zoom) this.zoom = zoom; this.clamp(); this.dirty = true; }
  // zoom factor relative to "whole world width fits the screen"
  worldZoom(f) { return Math.max(this.minZoom, this.w / (this.bounds.X1 - this.bounds.X0) * f); }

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
    c.left = this.cx - hw; c.right = this.cx + hw; c.top = this.cy - hh; c.bottom = this.cy + hh; c.updateProjectionMatrix();
    this.compMat.uniforms.view.value.set(this.cx - hw, this.cy - hh, 2 * hw, 2 * hh);
    this.renderer.setRenderTarget(this.target); this.renderer.setClearColor(0x000000, 1); this.renderer.clear();
    this.renderer.render(this.idScene, c); this.renderer.setRenderTarget(null);
  }
  render(time) {
    const u = this.compMat.uniforms;
    u.time.value = time; u.sel.value = this.sel + 1;
    u.provAlpha.value = Math.min(0.5, Math.max(0.1, (this.zoom - 3) / 14 * 0.5 + 0.1));
    this.renderID();
    this.renderer.render(this.compScene, this.camera);
    this.drawOverlay();
    this.dirty = false; this.odirty = false;
  }

  // ---------- labels, towns & badges (2D canvas)
  // overlay-only changes redraw the 2D canvas without the WebGL passes
  setLabels(labels) { this.labels = labels; this.odirty = true; }     // [{text, x, y, size(map units)}]
  // [{kind: 'gar' | 'col', prov | id, x, y, text, color, mine, hero, wounded, f (faction index), cls, state, dir, sel}]
  setBadges(badges) { this.badges = badges; this.odirty = true; }
  setRoutes(routes) { this.routes = routes; this.odirty = true; }    // [{pts: [[x, y], ...], sel, rout}] marching orders of own columns
  setBattles(list) { this.battles = list; this.odirty = true; }      // [{id, x, y, frac (time left), mine, done}]
  setRoads(segs) { this.roads = segs; this.odirty = true; }          // [[x0, y0, x1, y1, sea], ...] or null
  // what is under a tap: a battle marker, a column or a garrison badge (topmost first)
  hitTest(sx, sy) {
    for (let i = this.hits.length - 1; i >= 0; i--) {
      const h = this.hits[i];
      if (h.r ? Math.hypot(sx - h.cx, sy - h.cy) <= h.r : sx >= h.x0 && sx <= h.x1 && sy >= h.y0 && sy <= h.y1) return h;
    }
    return null;
  }
  // pictures used on the army badges: one heraldic shield per faction and one icon per unit class (SVG strings)
  setIcons(shields, classes) {
    const load = svg => { const im = new Image(); im.onload = () => { this.dirty = true; }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); return im; };
    this.shieldImg = shields.map(load);
    this.classImg = Object.fromEntries(Object.entries(classes).map(([k, v]) => [k, load(v)]));
  }
  // candidate offsets for a badge that collides: a grid around the province, nearest first (cached per badge size)
  badgeSpots(w, h) {
    const key = Math.round(w) * 100 + h;
    this._spots = this._spots || new Map();
    let out = this._spots.get(key);
    if (out) return out;
    const sx = (w + 4) * 0.5, sy = h + 3;
    out = [];
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) out.push([i * sx, j * sy]);
    out.sort((A, B) => Math.hypot(A[0], A[1] * 1.15) - Math.hypot(B[0], B[1] * 1.15));
    this._spots.set(key, out);
    return out;
  }
  setPlaces(places, active) { this.places = places; this.active = active; this.odirty = true; }  // [[name,x,y,kind,imp,prov]]
  drawOverlay() {
    const ctx = this.ctx, d = this.dpr, z = this.zoom;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const taken = [];
    const free = (x0, y0, x1, y1) => { for (const r of taken) if (x0 < r[2] && x1 > r[0] && y0 < r[3] && y1 > r[1]) return false; return true; };
    const showBadges = z >= 6.5;
    const off = (x, y, m) => x < -m || x > this.w + m || y < -m || y > this.h + m;
    this.hits = [];
    // the road network (while choosing where to march): links between province centres, sea crossings dashed
    if (this.roads && z >= 3) {
      ctx.lineWidth = z >= 8 ? 1.6 : 1.1;
      for (const [x0, y0, x1, y1, sea] of this.roads) {
        const [a, b] = this.mapToScreen(x0, y0), [c, e] = this.mapToScreen(x1, y1);
        if (Math.max(a, c) < -5 || Math.min(a, c) > this.w + 5 || Math.max(b, e) < -5 || Math.min(b, e) > this.h + 5) continue;
        ctx.setLineDash(sea ? [4, 4] : []);
        ctx.strokeStyle = 'rgba(12,9,5,0.45)'; ctx.lineWidth += 1.6; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, e); ctx.stroke(); ctx.lineWidth -= 1.6;
        ctx.strokeStyle = sea ? 'rgba(160,205,255,0.75)' : 'rgba(255,236,190,0.72)';
        ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, e); ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    // marching orders of own columns: dashed lines that crawl towards the goal
    for (const R of this.routes) {
      if (R.pts.length < 2) continue;
      const pts = R.pts.map(p => this.mapToScreen(p[0], p[1]));
      const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); };
      ctx.setLineDash([]); ctx.lineWidth = R.sel ? 5 : 4; ctx.strokeStyle = 'rgba(14,10,6,0.55)'; path(); ctx.stroke();
      ctx.setLineDash([7, 5]); ctx.lineDashOffset = -this.anim * 10;
      ctx.lineWidth = R.sel ? 2.6 : 2; ctx.strokeStyle = R.rout ? 'rgba(236,150,120,0.95)' : R.sel ? '#ffe9a8' : 'rgba(241,214,154,0.92)'; path(); ctx.stroke();
      ctx.setLineDash([]); ctx.lineDashOffset = 0;
      const [ex, ey] = pts[pts.length - 1];
      ctx.beginPath(); ctx.arc(ex, ey, R.sel ? 4.5 : 3.5, 0, Math.PI * 2); ctx.fillStyle = R.rout ? '#e89a7c' : '#f1d69a'; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(16,12,6,0.9)'; ctx.stroke();
    }
    // army badges first: they matter most and claim their space
    const badgeRects = [];
    const rich = z >= 9.5;   // close enough: shield and unit class icon next to the number
    const small = [];   // far away: columns are drawn as small pennants without numbers
    if (!showBadges) for (const B of this.badges) if (B.kind === 'col') small.push(B);
    if (showBadges) {
      ctx.font = `700 11px system-ui, sans-serif`;
      // the player's stacks and the biggest armies are placed first; a badge that would cover another one is nudged
      // up or down (or left/right) so that every army stays readable
      const order = this.badges.slice().sort((a, b) => (b.sel - a.sel) || (b.mine - a.mine) || ((b.kind === 'col') - (a.kind === 'col')) || (b.hero - a.hero) || (parseInt(b.text.replace(/\D/g, '')) - parseInt(a.text.replace(/\D/g, ''))));
      const placed = [];
      // battle markers keep their place: the badges of the armies that fight there move aside
      for (const Bt of this.battles) { const [x, y] = this.mapToScreen(Bt.x, Bt.y); placed.push([x - 15, y - 15, x + 15, y + 15]); }
      const hit = (x0, y0, x1, y1) => placed.some(r => x0 < r[2] && x1 > r[0] && y0 < r[3] && y1 > r[1]);
      for (const B of order) {
        const [bx, by] = this.mapToScreen(B.x, B.y);
        if (bx < -40 || bx > this.w + 40 || by < -20 || by > this.h + 20) continue;
        const tw = ctx.measureText(B.text).width;
        const w = (rich ? tw + 38 : Math.max(18, tw + 10) + (B.hero ? 12 : 0)) + (B.kind === 'col' ? 7 : 0), h = rich ? 18 : 15;
        // candidate spots: the province itself, then rings around it (rows above / below, columns left / right);
        // the first free one wins, otherwise the one that covers the least of the badges already placed
        let sx = bx, sy = by, best = Infinity;
        for (const [dx, dy] of this.badgeSpots(w, h)) {
          const x0 = bx + dx - w / 2 - 1, y0 = by + dy - h / 2 - 1, x1 = bx + dx + w / 2 + 1, y1 = by + dy + h / 2 + 1;
          if (!hit(x0, y0, x1, y1)) { sx = bx + dx; sy = by + dy; best = 0; break; }
          let ov = 0;
          for (const r of placed) ov += Math.max(0, Math.min(x1, r[2]) - Math.max(x0, r[0])) * Math.max(0, Math.min(y1, r[3]) - Math.max(y0, r[1]));
          ov += Math.hypot(dx, dy) * 0.5;   // prefer staying close
          if (ov < best) { best = ov; sx = bx + dx; sy = by + dy; }
        }
        placed.push([sx - w / 2 - 1, sy - h / 2 - 1, sx + w / 2 + 1, sy + h / 2 + 1]);
        badgeRects.push([B, sx, sy, w, h, bx, by]);
        taken.push([sx - w / 2 - 2, sy - h / 2 - 2, sx + w / 2 + 2, sy + h / 2 + (B.hero && rich ? 4 : 2)]);
      }
    }
    // realm names
    ctx.globalAlpha = showBadges ? 0.6 : 0.95;
    for (const L of this.labels) {
      const px = L.size * z;
      if (px < 9) continue;
      const fs = Math.min(px, 44);
      const [sx, sy] = this.mapToScreen(L.x, L.y);
      if (sx < -250 || sx > this.w + 250 || sy < -60 || sy > this.h + 60) continue;
      ctx.font = `600 ${fs.toFixed(1)}px Georgia, 'Times New Roman', serif`;
      const t = fs > 15 ? L.text.toUpperCase() : L.text;
      ctx.letterSpacing = fs > 15 ? `${(fs * 0.08).toFixed(1)}px` : '0px';
      const tw = ctx.measureText(t).width;
      ctx.lineWidth = Math.max(2, fs / 6.5); ctx.strokeStyle = 'rgba(14,11,7,0.6)'; ctx.fillStyle = 'rgba(255,248,228,0.93)';
      ctx.strokeText(t, sx, sy); ctx.fillText(t, sx, sy);
      taken.push([sx - tw / 2, sy - fs * 0.5, sx + tw / 2, sy + fs * 0.5]);
    }
    ctx.letterSpacing = '0px'; ctx.globalAlpha = 1;
    // towns and cities (importance decides from which zoom they appear), skipping collisions
    for (const P of this.places) {
      const [name, x, y, kind, imp, prov] = P;
      if (kind === 'region') continue;
      const act = !this.active || this.active[prov];
      const need = kind === 'city' ? (imp === 1 ? 2.6 : imp === 2 ? 5 : 8) : (imp === 1 ? 6 : imp === 2 ? 9 : 13);
      if (z < need * (act ? 1 : 1.8)) continue;
      const [sx, sy] = this.mapToScreen(x, y);
      if (sx < -60 || sx > this.w + 60 || sy < -20 || sy > this.h + 20) continue;
      const big = kind === 'city';
      const r = big ? 3.4 : 2.2;
      const fs = big ? (imp === 1 ? 13 : 12) : 11;
      ctx.font = `${big ? 700 : 600} ${fs}px Georgia, 'Times New Roman', serif`;
      const tw = ctx.measureText(name).width;
      const lx = sx + r + 3, ly = sy;
      const box = [lx - 1, ly - fs * 0.55, lx + tw + 1, ly + fs * 0.55];
      if (!free(sx - r - 1, sy - r - 1, sx + r + 1, sy + r + 1)) continue;
      ctx.globalAlpha = act ? 1 : 0.55;
      ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fillStyle = big ? '#f4e6c0' : '#e2d3ad'; ctx.fill();
      ctx.lineWidth = big ? 1.6 : 1.2; ctx.strokeStyle = '#1b140b'; ctx.stroke();
      if (big && imp === 1) { ctx.beginPath(); ctx.arc(sx, sy, 1.3, 0, Math.PI * 2); ctx.fillStyle = '#1b140b'; ctx.fill(); }
      taken.push([sx - r - 1, sy - r - 1, sx + r + 1, sy + r + 1]);
      if (free(...box)) {
        ctx.textAlign = 'left';
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(16,12,6,0.75)'; ctx.fillStyle = big ? '#fff3d6' : '#efe3c4';
        ctx.strokeText(name, lx, ly); ctx.fillText(name, lx, ly);
        ctx.textAlign = 'center';
        taken.push(box);
      }
      ctx.globalAlpha = 1;
    }
    // badges on top
    if (showBadges) {
      // a badge pushed away from its province keeps a thin line back to it
      ctx.lineWidth = 1.2;
      for (const [B, sx, sy, w, h, bx, by] of badgeRects) {
        const col = B.kind === 'col';
        if (!col && Math.hypot(sx - bx, sy - by) < h * 0.9) continue;
        if (Math.hypot(sx - bx, sy - by) >= h * 0.6) { ctx.strokeStyle = 'rgba(16,12,6,0.75)'; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(sx, sy); ctx.stroke(); }
        ctx.fillStyle = B.color; ctx.beginPath(); ctx.arc(bx, by, col ? 3 : 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(16,12,6,0.9)'; ctx.stroke();
      }
      ctx.font = `700 11px system-ui, sans-serif`;
      for (const [B, sx, sy, w0, h] of badgeRects) {
        const col = B.kind === 'col', w = col ? w0 - 7 : w0;
        const right = !B.dir || B.dir[0] >= 0, cx = col ? sx + (right ? -3.5 : 3.5) : sx;   // room for the pennant
        if (B.sel) { ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,240,190,0.55)'; ctx.beginPath(); ctx.roundRect(cx - w / 2 - 2, sy - h / 2 - 2, w + 4, h + 4, 6); ctx.stroke(); }
        ctx.globalAlpha = B.state === 'rout' ? 0.72 : 1;
        ctx.fillStyle = B.mine ? 'rgba(22,19,14,0.92)' : 'rgba(62,16,12,0.88)';
        ctx.strokeStyle = B.color; ctx.lineWidth = 1.6;
        ctx.setLineDash(B.state === 'rout' ? [3, 2] : []);
        ctx.beginPath(); ctx.roundRect(cx - w / 2, sy - h / 2, w, h, 4); ctx.fill(); ctx.stroke();
        ctx.setLineDash([]);
        if (col) {   // a pennant points where the column marches (a square flag when it stands still)
          const px = right ? cx + w / 2 : cx - w / 2, dx = right ? 1 : -1;
          ctx.beginPath();
          if (B.state === 'march' || B.state === 'rout') { ctx.moveTo(px, sy - h / 2 + 2); ctx.lineTo(px + dx * 7, sy); ctx.lineTo(px, sy + h / 2 - 2); }
          else { ctx.moveTo(px, sy - h / 2 + 2); ctx.lineTo(px + dx * 6, sy - h / 2 + 2); ctx.lineTo(px + dx * 6, sy + 1); ctx.lineTo(px, sy + 1); }
          ctx.closePath(); ctx.fillStyle = B.color; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(16,12,6,0.9)'; ctx.stroke();
        }
        this.hits.push({ kind: B.kind, id: B.id, prov: B.prov, x0: sx - w0 / 2 - 3, y0: sy - h / 2 - 4, x1: sx + w0 / 2 + 3, y1: sy + h / 2 + 4 });
        if (rich) {
          const x0 = cx - w / 2;
          const sh = this.shieldImg && this.shieldImg[B.f], ci = this.classImg && this.classImg[B.cls];
          if (sh && sh.complete && sh.naturalWidth) ctx.drawImage(sh, x0 + 2.5, sy - 7.6, 13.5, 15.2);
          if (ci && ci.complete && ci.naturalWidth) ctx.drawImage(ci, x0 + 17.5, sy - 6.5, 13, 13);
          ctx.textAlign = 'left'; ctx.fillStyle = '#f3e7c9'; ctx.fillText(B.text, x0 + 33, sy + 0.5); ctx.textAlign = 'center';
          if (B.hero) drawStar(ctx, cx + w / 2 - 1, sy - h / 2 + 1, 5.2, B.wounded ? '#9a8f7a' : '#f2c95c', true);
        } else {
          let tx = cx;
          if (B.hero) { drawStar(ctx, cx - w / 2 + 8, sy, 4.6, B.wounded ? '#9a8f7a' : '#f2c95c'); tx += 6; }
          ctx.fillStyle = '#f3e7c9'; ctx.fillText(B.text, tx, sy + 0.5);
        }
        if (B.state === 'battle') drawSwords(ctx, cx - w / 2 + 1, sy - h / 2 + 1, 4.2, '#ffd27a');
        ctx.globalAlpha = 1;
      }
    }
    // far away: small pennants for the columns
    for (const B of small) {
      const [sx, sy] = this.mapToScreen(B.x, B.y);
      if (off(sx, sy, 10)) continue;
      const right = !B.dir || B.dir[0] >= 0, dx = right ? 1 : -1;
      ctx.beginPath(); ctx.moveTo(sx, sy + 4); ctx.lineTo(sx, sy - 9); ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(16,12,6,0.9)'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sx, sy - 9); ctx.lineTo(sx + dx * 9, sy - 6); ctx.lineTo(sx, sy - 3); ctx.closePath();
      ctx.fillStyle = B.color; ctx.fill(); ctx.lineWidth = 1; ctx.stroke();
      if (B.sel) { ctx.beginPath(); ctx.arc(sx, sy - 3, 9, 0, Math.PI * 2); ctx.lineWidth = 2; ctx.strokeStyle = '#ffe9a8'; ctx.stroke(); }
      this.hits.push({ kind: 'col', id: B.id, cx: sx, cy: sy - 4, r: 11 });
    }
    // battles: crossed swords with a ring that shows the time left
    for (const Bt of this.battles) {
      const [sx, sy] = this.mapToScreen(Bt.x, Bt.y);
      if (off(sx, sy, 20)) continue;
      const r = showBadges ? 11 : 8.5;
      ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fillStyle = Bt.done ? 'rgba(40,34,26,0.92)' : 'rgba(78,16,10,0.94)'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = Bt.mine ? '#f1d69a' : '#d0644a'; ctx.stroke();
      if (!Bt.done) {
        ctx.beginPath(); ctx.arc(sx, sy, r + 3.2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Bt.frac);
        ctx.lineWidth = 2.6; ctx.strokeStyle = 'rgba(232,197,111,0.95)'; ctx.stroke();
      }
      drawSwords(ctx, sx - r * 0.62, sy - r * 0.62, r * 1.24, Bt.done ? '#b9ac90' : '#f8e9c6');
      this.hits.push({ kind: 'battle', id: Bt.id, cx: sx, cy: sy, r: r + 9 });
    }
  }
}

// two crossed swords in a square (x, y: top left corner, s: size)
function drawSwords(ctx, x, y, s, col) {
  ctx.save();
  ctx.lineCap = 'round';
  const blade = (x0, y0, x1, y1, gx, gy) => {
    ctx.lineWidth = Math.max(1.4, s * 0.16); ctx.strokeStyle = 'rgba(16,12,6,0.85)';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.lineWidth = Math.max(0.9, s * 0.09); ctx.strokeStyle = col;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.lineWidth = Math.max(1, s * 0.11);
    ctx.beginPath(); ctx.moveTo(gx - s * 0.13, gy + s * 0.13 * (x1 > x0 ? -1 : 1)); ctx.lineTo(gx + s * 0.13, gy - s * 0.13 * (x1 > x0 ? -1 : 1)); ctx.stroke();
  };
  blade(x + s * 0.12, y + s * 0.12, x + s * 0.88, y + s * 0.88, x + s * 0.72, y + s * 0.72);
  blade(x + s * 0.88, y + s * 0.12, x + s * 0.12, y + s * 0.88, x + s * 0.28, y + s * 0.72);
  ctx.restore();
}

function drawStar(ctx, x, y, r, col, outline) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
  if (outline) { ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(16,12,6,0.9)'; ctx.stroke(); }
  ctx.fillStyle = col; ctx.fill();
}
