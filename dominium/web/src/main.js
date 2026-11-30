// Dominium bootstrap: decode embedded map data, wire the map view, game rules and UI, handle touch / mouse input.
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
  return Object.assign(D, { pos, pid, idx });
}

const data = decode();
const glc = document.getElementById('gl'), lc = document.getElementById('labels');
const V = new MapView(glc, lc, data);
const G = new Game(data);
const ui = new UI(G, V);
window.__dom = { G, V, ui };

// ---------------- input: drag to pan, pinch to zoom, tap to select
const ptr = new Map();
let down = null, moved = false, pinch = null;
lc.addEventListener('pointerdown', e => {
  lc.setPointerCapture(e.pointerId);
  ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptr.size === 1) { down = { x: e.clientX, y: e.clientY }; moved = false; }
  else if (ptr.size === 2) { moved = true; pinch = pinchState(); }
});
lc.addEventListener('pointermove', e => {
  if (!ptr.has(e.pointerId)) return;
  const prev = ptr.get(e.pointerId); const cur = { x: e.clientX, y: e.clientY };
  ptr.set(e.pointerId, cur);
  if (ptr.size === 1) {
    if (!moved && Math.hypot(cur.x - down.x, cur.y - down.y) > 7) moved = true;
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
lc.addEventListener('wheel', e => { e.preventDefault(); V.zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY); }, { passive: false });
function pinchState() {
  const [a, b] = [...ptr.values()];
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(10, Math.hypot(a.x - b.x, a.y - b.y)) };
}
window.addEventListener('resize', () => V.resize());

// ---------------- render loop (renders only when something changed)
let last = performance.now();
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (t - last) / 1000); last = t;
  if (ui.mode === 'menu') { V.cx += dt * 3; if (V.cx > 150) V.cx = -150; V.clamp(); V.dirty = true; }
  if (V.dirty || ui.moveFrom >= 0) V.render(t / 1000);
}
V.focus(15, 30, V.minZoom * 1.15);
requestAnimationFrame(frame);
