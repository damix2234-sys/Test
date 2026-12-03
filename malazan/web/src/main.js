// Księga Poległych bootstrap: decode the embedded world (map data, province mesh, painted terrain), wire the map view,
// the game rules and the UI, and handle touch / mouse input.
import { MapView } from './map.js';
import { Game } from './game.js';
import { UI } from './ui.js';

function decode() {
  const D = window.__MAP, b64 = window.__MESH;
  const bin = atob(b64), u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  const dv = new DataView(u8.buffer);
  const nV = dv.getUint32(0, true), nI = dv.getUint32(4, true);
  let off = 12;
  const pos = new Uint16Array(u8.buffer.slice(off, off + nV * 4)); off += nV * 4;
  const pid = new Uint16Array(u8.buffer.slice(off, off + nV * 2)); off += nV * 2;
  const idx = nV > 65535 ? new Uint32Array(u8.buffer.slice(off, off + nI * 4)) : new Uint16Array(u8.buffer.slice(off, off + nI * 2));
  window.__MESH = null;
  const tex = window.__TEX; window.__TEX = null;
  return Object.assign(D, { pos, pid, idx, tex });
}

const loading = document.getElementById('loading');
const hideLoading = () => { if (loading) loading.classList.add('hidden'); };
let ui;
try {
  const data = decode();
  const glc = document.getElementById('gl'), lc = document.getElementById('labels');
  const V = new MapView(glc, lc, data);
  V.onTexture = hideLoading;
  setTimeout(hideLoading, 6000);
  const G = new Game(data);
  ui = new UI(G, V);
  window.__mal = { G, V, ui };

  // ---------------- input: drag to pan, pinch to zoom, tap to select
  const ptr = new Map();
  let down = null, moved = false, pinch = null;
  lc.addEventListener('pointerdown', e => {
    try { lc.setPointerCapture(e.pointerId); } catch (err) { }
    ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptr.size === 1) { down = { x: e.clientX, y: e.clientY }; moved = false; }
    else if (ptr.size === 2) { moved = true; pinch = pinchState(); }
    userTouched = performance.now();
  });
  lc.addEventListener('pointermove', e => {
    if (!ptr.has(e.pointerId)) return;
    const prev = ptr.get(e.pointerId); const cur = { x: e.clientX, y: e.clientY };
    ptr.set(e.pointerId, cur);
    if (ptr.size === 1) {
      if (!moved && Math.hypot(cur.x - down.x, cur.y - down.y) > 8) moved = true;
      if (moved) V.pan(cur.x - prev.x, cur.y - prev.y);
    } else if (ptr.size === 2 && pinch) {
      const p = pinchState();
      V.zoomAt(p.d / pinch.d, p.x, p.y);
      V.pan(p.x - pinch.x, p.y - pinch.y);
      pinch = p;
    }
  });
  const up = e => {
    if (!ptr.has(e.pointerId)) return;
    ptr.delete(e.pointerId);
    if (ptr.size === 0) { if (!moved && down) ui.onTap(e.clientX, e.clientY); down = null; pinch = null; }
    else if (ptr.size === 1) { pinch = null; const [p] = ptr.values(); down = { ...p }; }
  };
  lc.addEventListener('pointerup', up);
  lc.addEventListener('pointercancel', up);
  lc.addEventListener('wheel', e => { e.preventDefault(); V.zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY); userTouched = performance.now(); }, { passive: false });
  function pinchState() {
    const [a, b] = [...ptr.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(10, Math.hypot(a.x - b.x, a.y - b.y)) };
  }
  window.addEventListener('resize', () => { V.resize(); V.dirty = true; });

  // ---------------- render loop: advances the game clock and renders only when something changed;
  // in the main menu the camera drifts slowly over the world, back and forth
  let last = performance.now(), dir = 1, userTouched = -1e9;
  function frame(t) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.1, (t - last) / 1000); last = t;
    if ((ui.mode === 'menu' || ui.mode === 'chapters') && t - userTouched > 4000) {
      const hw = V.w / 2 / V.zoom, X0 = V.bounds.X0 + hw, X1 = V.bounds.X1 - hw;
      V.cx += dt * 2.2 * dir;
      if (V.cx >= X1) { V.cx = X1; dir = -1; } else if (V.cx <= X0) { V.cx = X0; dir = 1; }
      V.clamp(); V.dirty = true;
    }
    ui.tick(dt, t);
    // the WebGL layer only when the view or the provinces changed (or highlights pulse); armies, routes and battles
    // live on the 2D overlay, which is cheap to redraw on its own
    if (V.dirty || ui.pulse()) V.render(t / 1000);
    else if (V.odirty) { V.drawOverlay(); V.odirty = false; }
  }
  V.focus(95, 85, V.worldZoom(2.2));
  requestAnimationFrame(frame);
} catch (err) {
  console.error(err);
  if (loading) loading.innerHTML = `<div style="padding:24px;color:#e9dcc0;font:16px Georgia,serif">Nie udało się uruchomić gry: ${String(err && err.message || err)}</div>`;
}
