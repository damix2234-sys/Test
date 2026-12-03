// Real time on the campaign map: the clock (one month lasts MONTH_S game seconds), marching columns on the road network
// that joins province centres, contacts between hostile columns, two-minute battles with reinforcements and retreats,
// recruit training and the fog of war. The methods are installed on Game.prototype (see installField).
//
// A column always sits on the road network: on the edge a→b at fraction t (b = -1: standing on the centre of a). It walks
// its path (centres to visit) and may end on a point of an edge (stop), so an army can halt and wait anywhere on a road.
export const MONTH_S = 240;        // one month of game time, in seconds at 1× speed
export const SPEED = 0.043;        // march speed in map units per second: a typical leg between neighbours takes ~100 s
export const LEG_MAX = 300;        // no leg between two neighbouring centres takes longer than five minutes
export const TRAIN_S = 60;         // recruits train for a quarter of a month before they can march
export const BATTLE_S = 120;       // a battle lasts two minutes
export const STEP = 0.5;           // simulation step in game seconds
export const TACT_S = 30;          // each computer-run faction gives new orders this often
export const JOIN_R = 1.3;         // columns this close to a battle join their side
export const REST_S = 60;          // troops that fought or took a province rest this long before they can march again
const CONTACT_R = 0.7, ATTRITION = 0.003, LUCK = 0.25, PURSUIT = 0.1;
export const CL_SPEED = { inf: 1, hvy: 0.85, war: 1, rng: 1, cav: 1.35, sap: 0.9, mag: 1, eli: 1.05, hor: 0.9, fly: 1.4, mon: 0.95 };
const tot = L => { let t = 0; for (const e of L) t += e[1]; return t; };
let X = null;   // helpers shared with game.js: { split, TERRAIN_DEF }

class Heap {   // binary min-heap of (key, value)
  constructor() { this.k = []; this.v = []; this.top = 0; }
  get size() { return this.k.length; }
  push(key, val) {
    const k = this.k, v = this.v; let i = k.length; k.push(key); v.push(val);
    while (i > 0) { const p = (i - 1) >> 1; if (k[p] <= key) break; k[i] = k[p]; v[i] = v[p]; i = p; }
    k[i] = key; v[i] = val;
  }
  pop() {
    const k = this.k, v = this.v, tk = k[0], tv = v[0], lk = k.pop(), lv = v.pop(), n = k.length;
    if (n) {
      let i = 0;
      for (;;) { let c = 2 * i + 1; if (c >= n) break; if (c + 1 < n && k[c + 1] < k[c]) c++; if (k[c] >= lk) break; k[i] = k[c]; v[i] = v[c]; i = c; }
      k[i] = lk; v[i] = lv;
    }
    this.top = tk; return tv;
  }
}

const Field = {
  // ---------------------------------------------------------------- state
  initField() {
    this.time = (this.turn || 0) * MONTH_S;
    this.cols = []; this.battles = []; this.nextId = 1; this.pending = [];
    this.trainUntil = new Float64Array(this.N); this.aiSent = new Float64Array(this.N).fill(-1e9);
    this.tactT = Float64Array.from({ length: this.K }, () => this.time + 2 + this.rng() * TACT_S);
  },
  monthFrac() { return Math.max(0, Math.min(1, this.time / MONTH_S - this.turn)); },

  // ---------------------------------------------------------------- the road network
  colPos(c) {
    const A = this.P[c.a].l; if (c.b < 0) return [A[0], A[1]];
    const B = this.P[c.b].l; return [A[0] + (B[0] - A[0]) * c.t, A[1] + (B[1] - A[1]) * c.t];
  },
  colProv(c) { return c.b < 0 || c.t < 0.5 ? c.a : c.b; },
  colUnits(c) { return tot(c.list); },
  colById(id) { if (!id) return null; for (const c of this.cols) if (c.id === id) return c; return null; },
  colsOf(k) { return this.cols.filter(c => c.k === k); },
  colHeroes(c) { const r = []; for (const x of c.heroes) { const h = this.heroByKey(x); if (h && this.heroUp(h) && h.col === c.id) r.push(h); } return r; },
  speedOf(list, heroes) { let m = Infinity; for (const [u, n] of list) if (n > 0) m = Math.min(m, CL_SPEED[this.U[u].c] || 1); return m === Infinity ? (heroes ? 1.2 : 1) : m; },
  edgeLen(a, b) { const A = this.P[a].l, B = this.P[b].l; return Math.hypot(A[0] - B[0], A[1] - B[1]); },
  edgeT(a, b, mul = 1) { return Math.min(LEG_MAX, this.edgeLen(a, b) / (SPEED * mul)); },
  isSea(a, b) { return !this.P[a].nb.includes(b); },
  friend(k, o) { return o === k || (o >= 0 && this.cs[k].allies.includes(o)); },
  canPass(k, j, rout, solo) {
    if (!this.active[j]) return false;
    const o = this.owner[j];
    if (this.friend(k, o)) return true;
    if (rout || solo) return false;   // a retreat and heroes travelling alone keep to friendly ground
    return this.hostile(k, o);        // enemy centres have to be stormed; neutral lands cannot be entered
  },
  // fastest way along the roads from a position ({a, b, t}: a node when b = -1) to a goal: {node}, a point on an edge
  // {a, b, t} or the nearest node that satisfies {pred}. Hostile centres on the way cost extra (they must be stormed).
  // Returns {nodes, stop, time} (or {direct} when the goal lies on the same edge), or null when there is no way.
  route(k, st, goal, o = {}) {
    const N = this.N, mul = o.mul || 1, rout = !!o.rout, solo = !!o.solo, pred = goal.pred;
    let gN = -1, gE = null;
    if (!pred) {
      if (goal.node !== undefined) gN = goal.node;
      else if (goal.t <= 0.02) gN = goal.a; else if (goal.t >= 0.98) gN = goal.b; else gE = goal;
    }
    const cur = st.b < 0 || st.t < 0.5 ? st.a : st.b;
    const ok = j => j === cur || this.canPass(k, j, rout, solo);
    if (gN >= 0 && !ok(gN)) return null;
    if (gE && !ok(gE.a) && !ok(gE.b)) return null;
    const dist = this._rd || (this._rd = new Float64Array(N)), prev = this._rp || (this._rp = new Int32Array(N));
    dist.fill(Infinity); prev.fill(-2);
    const H = new Heap(), pen = rout ? 0 : (o.pen !== undefined ? o.pen : 150);
    const seed = (j, d) => { if (ok(j) && d < dist[j]) { dist[j] = d; prev[j] = -1; H.push(d, j); } };
    if (st.b < 0) seed(st.a, 0);
    else { const T = this.edgeT(st.a, st.b, mul); seed(st.a, st.t * T); seed(st.b, (1 - st.t) * T); }
    let best = Infinity, end = -1, stop = null, direct = -1;
    if (gE && st.b >= 0) {
      let gt = -1;
      if (gE.a === st.a && gE.b === st.b) gt = gE.t; else if (gE.a === st.b && gE.b === st.a) gt = 1 - gE.t;
      if (gt >= 0) { best = Math.abs(gt - st.t) * this.edgeT(st.a, st.b, mul); direct = gt; }
    }
    while (H.size) {
      const a = H.pop(), d = H.top;
      if (d > dist[a]) continue;
      if (d >= best) break;
      if (a === gN || (pred && pred(a))) { best = d; end = a; stop = null; direct = -1; break; }
      if (gE) {
        if (a === gE.a) { const c = d + gE.t * this.edgeT(gE.a, gE.b, mul); if (c < best) { best = c; end = a; stop = { a: gE.a, b: gE.b, t: gE.t }; direct = -1; } }
        if (a === gE.b) { const c = d + (1 - gE.t) * this.edgeT(gE.a, gE.b, mul); if (c < best) { best = c; end = a; stop = { a: gE.b, b: gE.a, t: 1 - gE.t }; direct = -1; } }
      }
      for (const b of this.adj[a]) {
        if (!ok(b)) continue;
        let nd = d + this.edgeT(a, b, mul);
        if (pen && b !== gN && this.hostile(k, this.owner[b])) nd += pen;
        if (nd < dist[b]) { dist[b] = nd; prev[b] = a; H.push(nd, b); }
      }
    }
    if (direct >= 0) return { nodes: [], stop: null, direct, time: best };
    if (end < 0) return null;
    const nodes = [];
    for (let x = end; ; x = prev[x]) { nodes.push(x); if (prev[x] < 0) break; }
    nodes.reverse();
    return { nodes, stop, time: best };
  },
  // marching time (seconds at 1×) of a route from a position, without the battles on the way
  routeTime(st, r, mul = 1) {
    if (!r) return Infinity;
    if (r.direct >= 0) return Math.abs(r.direct - st.t) * this.edgeT(st.a, st.b, mul);
    let t = 0, at = st.a;
    const n = r.nodes;
    if (st.b >= 0 && n.length) { t += (n[0] === st.a ? st.t : 1 - st.t) * this.edgeT(st.a, st.b, mul); at = n[0]; }
    else if (n.length) at = n[0];
    for (let i = 1; i < n.length; i++) { t += this.edgeT(at, n[i], mul); at = n[i]; }
    if (r.stop) t += r.stop.t * this.edgeT(r.stop.a, r.stop.b, mul);
    return t;
  },
  // what is still ahead of a marching column
  colETA(c) {
    if (c.state !== 'march' && c.state !== 'rout') return 0;
    let t = 0, at = c.a;
    const n = c.path;
    if (c.b >= 0) {
      if (!n.length && c.stop && c.stop.a === c.a && c.stop.b === c.b) return Math.max(0, c.stop.t - c.t) * this.edgeT(c.a, c.b, c.sp);
      t += (1 - c.t) * this.edgeT(c.a, c.b, c.sp); at = c.b;
    }
    for (const j of n) { if (j === at) continue; t += this.edgeT(at, j, c.sp); at = j; }
    if (c.stop) t += c.stop.t * this.edgeT(c.stop.a, c.stop.b, c.sp);
    return t;
  },
  // the points a column will still pass (for drawing its route)
  colRoute(c) {
    const pts = [this.colPos(c)];
    let at = c.b >= 0 ? c.b : c.a;
    if (c.b >= 0 && !(c.path.length === 0 && c.stop && c.stop.a === c.a && c.stop.b === c.b)) pts.push(this.P[c.b].l);
    for (const j of c.path) { if (j === at) continue; pts.push(this.P[j].l); at = j; }
    if (c.stop) { const A = this.P[c.stop.a].l, B = this.P[c.stop.b].l, t = c.stop.t; pts.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); }
    return pts;
  },
  setRoute(c, r, state = 'march') {
    if (r.direct >= 0) {
      let gt = r.direct;
      if (gt < c.t) { const a = c.a; c.a = c.b; c.b = a; c.t = 1 - c.t; gt = 1 - gt; }
      c.path = []; c.stop = { a: c.a, b: c.b, t: gt };
    } else {
      if (c.b >= 0 && r.nodes.length && r.nodes[0] === c.a) { const a = c.a; c.a = c.b; c.b = a; c.t = 1 - c.t; }
      c.path = r.nodes.slice(); c.stop = r.stop ? { ...r.stop } : null;
    }
    c.dest = c.stop ? -1 : (c.path.length ? c.path[c.path.length - 1] : (c.b < 0 ? c.a : -1));
    c.state = state;
  },

  // ---------------------------------------------------------------- columns
  newCol(k, pos, list, heroes = []) {
    const c = { id: this.nextId++, k, list: list.filter(e => e[1] > 0).map(e => [e[0], e[1]]), heroes: heroes.map(h => h.key),
      a: pos.a, b: pos.b === undefined ? -1 : pos.b, t: pos.t || 0, path: [], stop: null, dest: -1, state: 'halt', bt: 0, sea: !!pos.sea, sp: 1 };
    const at = this.colProv(c);
    for (const h of heroes) { h.col = c.id; h.loc = at; }
    c.sp = this.speedOf(c.list, c.heroes.length);
    this.cols.push(c);
    return c;
  },
  removeCol(c) {
    if (c.gone) return;
    c.gone = true; c.state = 'gone';
    this.cols = this.cols.filter(x => x !== c);
    for (const h of this.heroes) if (h.col === c.id) {   // heroes of a destroyed column escape to their own land
      h.col = 0;
      if (!this.heroUp(h)) continue;
      if (this.owner[h.loc] !== h.f) { h.loc = this.refuge(h.loc, h.f); if (h.loc < 0) this.killHero(h, this.hf(h, 'pojmany', 'pojmana', 'pojmani')); }
    }
  },
  pruneHeroes(c) { c.heroes = c.heroes.filter(x => { const h = this.heroByKey(x); return h && this.heroUp(h) && h.col === c.id; }); },
  clip(avail, list) { const m = new Map(avail); return list.map(([u, n]) => [u, Math.max(0, Math.min(Math.round(n), m.get(u) || 0))]).filter(e => e[1] > 0); },
  // a column marches out of a province garrison towards a goal (list: [[unit, n], ...] or a number of troops)
  marchOut(k, i, list, heroKeys, goal) {
    if (this.owner[i] !== k) return null;
    const hs = (heroKeys || []).map(x => this.heroByKey(x)).filter(h => h && h.f === k && h.loc === i && !h.col && this.heroUp(h));
    const mv = this.movComp(i);
    const L = Array.isArray(list) ? this.clip(mv, list) : X.split(mv, Math.min(list || 0, this.movable(i)), mv);
    if (!tot(L) && !hs.length) return null;
    const mul = this.speedOf(L, hs.length);
    const r = this.route(k, { a: i, b: -1, t: 0 }, goal, { mul, solo: !tot(L) });
    if (!r) return null;
    const b = i * this.UT;
    for (const [u, n] of L) { this.ut[b + u] -= n; this.army[i] -= n; }
    this.syncLock(i);
    const c = this.newCol(k, { a: i }, L, hs);
    this.setRoute(c, r);
    if (c.path.length && c.path[0] === i && c.path.length === 1 && !c.stop) { this.mergeIntoGarrison(c, i); return null; }   // ordered to stay
    this.emit('march', c);
    return c;
  },
  // new orders for a column in the field; with only a part of its troops (list / heroKeys) the column splits
  orderCol(c, goal, list, heroKeys) {
    if (!c || c.gone || (c.state !== 'march' && c.state !== 'halt')) return null;
    this.pruneHeroes(c);
    if (list || heroKeys) {
      const L = list ? this.clip(c.list, list) : c.list.map(e => e.slice());
      const hk = (heroKeys || c.heroes).filter(x => c.heroes.includes(x));
      if (!tot(L) && !hk.length) return null;
      if (tot(L) !== tot(c.list) || hk.length !== c.heroes.length) {
        const mul = this.speedOf(L, hk.length);
        const r = this.route(c.k, c, goal, { mul, solo: !tot(L) });
        if (!r) return null;
        const m = new Map(L);
        c.list = c.list.map(([u, n]) => [u, n - (m.get(u) || 0)]).filter(e => e[1] > 0);
        c.heroes = c.heroes.filter(x => !hk.includes(x));
        c.sp = this.speedOf(c.list, c.heroes.length);
        const part = this.newCol(c.k, { a: c.a, b: c.b, t: c.t, sea: c.sea }, L, hk.map(x => this.heroByKey(x)));
        part.tired = c.tired || 0;
        this.setRoute(part, r);
        if (!tot(c.list) && !c.heroes.length) this.removeCol(c);
        else if (c.state === 'halt' && c.b < 0 && this.owner[c.a] === c.k) this.mergeIntoGarrison(c, c.a);
        this.emit('march', part);
        return part;
      }
    }
    const r = this.route(c.k, c, goal, { mul: c.sp, solo: !tot(c.list) });
    if (!r) return null;
    this.setRoute(c, r);
    this.emit('march', c);
    return c;
  },
  haltCol(c) {
    if (!c || c.gone || c.state !== 'march') return false;
    c.path = []; c.stop = null; c.dest = -1; c.state = 'halt';
    if (c.b < 0 && this.owner[c.a] === c.k) this.mergeIntoGarrison(c, c.a); else this.mergeHalted(c);
    return true;
  },
  mergeIntoGarrison(c, j) {
    const rest = c.tired ? c.tired + REST_S - this.time : 0;   // tired: when the column last fought
    this.addList(j, c.list, rest > 0);
    if (rest > 0 && tot(c.list)) this.trainUntil[j] = Math.max(this.trainUntil[j], this.time + rest);
    for (const h of this.colHeroes(c)) { h.col = 0; h.loc = j; }
    this.removeCol(c);
    this.emit('merge', { c, j });
  },
  // a column that stops where another of its faction already waits joins it
  mergeHalted(c) {
    const [x, y] = this.colPos(c);
    for (const o of this.cols) {
      if (o === c || o.k !== c.k || o.state !== 'halt') continue;
      const [ox, oy] = this.colPos(o);
      if (Math.abs(ox - x) + Math.abs(oy - y) > 0.08) continue;
      for (const [u, n] of c.list) { const e = o.list.find(z => z[0] === u); if (e) e[1] += n; else o.list.push([u, n]); }
      for (const h of this.colHeroes(c)) { h.col = o.id; o.heroes.push(h.key); }
      o.sp = this.speedOf(o.list, o.heroes.length); o.tired = Math.max(o.tired || 0, c.tired || 0);
      c.heroes = []; this.removeCol(c);
      this.emit('merge', { c, o });
      return o;
    }
    return c;
  },
  resume(c) {
    if (c.gone) return;
    c.bt = 0; this.pruneHeroes(c);
    if (!tot(c.list) && !c.heroes.length) { this.removeCol(c); return; }
    if (c.path.length || c.stop) { c.state = 'march'; return; }
    c.state = 'halt';
    if (c.b < 0 && this.owner[c.a] === c.k) this.mergeIntoGarrison(c, c.a); else this.mergeHalted(c);
  },
  // a beaten column falls back to the nearest own (or allied) centre and takes no orders until it gets there
  rout(c) {
    if (c.gone) return;
    c.bt = 0; c.path = []; c.stop = null; c.dest = -1;
    this.pruneHeroes(c);
    if (!tot(c.list) && !c.heroes.length) { this.removeCol(c); return; }
    const mine = j => this.owner[j] === c.k;
    let r = this.route(c.k, c, { pred: mine }, { rout: true, mul: c.sp });
    if (!r) r = this.route(c.k, c, { pred: j => this.friend(c.k, this.owner[j]) && j !== this.colProv(c) }, { rout: true, mul: c.sp });
    if (!r) {
      if (tot(c.list)) this.note(`${this.fname(c.k)}: odcięta od swoich ziem armia (${tot(c.list)} oddz.) zostaje rozbita.`, [c.k]);
      this.removeCol(c);
      return;
    }
    this.setRoute(c, r, 'rout');
  },
  stepCol(c, dt) {
    let rem = dt;
    for (let guard = 0; rem > 1e-9 && guard < 24 && !c.gone && (c.state === 'march' || c.state === 'rout'); guard++) {
      if (c.b < 0) {   // standing on a centre: pick the next road
        while (c.path.length && c.path[0] === c.a) c.path.shift();
        let n = -1;
        if (c.path.length) n = c.path[0];
        else if (c.stop && c.stop.a === c.a) n = c.stop.b;
        else { this.arrive(c); return; }
        if (n !== c.stop?.b || c.path.length) {
          if (!this.canPass(c.k, n, c.state === 'rout', !tot(c.list))) { this.blocked(c); return; }
        }
        c.b = n; c.t = 0; c.sea = this.isSea(c.a, n);
      }
      const T = this.edgeT(c.a, c.b, c.sp);
      const toStop = !c.path.length && c.stop && c.stop.a === c.a && c.stop.b === c.b;
      const lim = toStop ? c.stop.t : 1, need = (lim - c.t) * T;
      if (need > rem) { c.t += rem / T; rem = 0; break; }
      rem -= Math.max(0, need); c.t = lim;
      if (toStop) { c.stop = null; c.path = []; c.dest = -1; c.state = 'halt'; this.mergeHalted(c); this.emit('halt', c); return; }
      c.a = c.b; c.b = -1; c.t = 0;
      if (c.path[0] === c.a) c.path.shift();
      if (!this.atNode(c)) return;
    }
  },
  // reaching a centre on the way
  atNode(c) {
    const j = c.a, o = this.owner[j];
    if (c.state === 'rout') {
      if (this.friend(c.k, o)) return true;
      this.rout(c); return false;   // the refuge fell meanwhile: look for another one
    }
    if (this.hostile(c.k, o) && tot(c.list)) return this.assault(c, j);
    return true;
  },
  // nothing left to walk: join the garrison of an own province, otherwise wait here
  arrive(c) {
    if (this.owner[c.a] === c.k) { this.mergeIntoGarrison(c, c.a); return; }
    c.path = []; c.stop = null; c.dest = -1; c.state = 'halt';
    this.mergeHalted(c);
    this.emit('halt', c);
  },
  blocked(c) {
    c.path = []; c.stop = null; c.dest = -1; c.state = c.state === 'rout' ? 'rout' : 'halt';
    if (c.state === 'rout') { this.rout(c); return; }
    this.emit('blocked', c);
  },

  // ---------------------------------------------------------------- assaults and battles
  // a column reaches an enemy centre: an undefended province yields to a strong enough army at once, otherwise the
  // garrison and the local militia fight. Returns true when the column may walk on.
  assault(c, j) {
    const o = this.owner[j];
    const old = this.battles.find(b => !b.done && b.kind === 'assault' && b.prov === j);
    if (old) { const s = this.sideFor(old, c.k); if (s >= 0) this.joinBattle(old, c, s); return false; }   // otherwise wait for it to end
    if (this.graceFor(c.k, o)) { c.path = []; c.stop = null; c.state = 'halt'; return false; }
    if (this.army[j] <= 0) {
      const hs = this.colHeroes(c), dh = this.heroesAt(j, o), noMagic = this.noMagicAt(j, hs.concat(dh)), P = this.P[j];
      const town = P.kind === 'city' || P.kind === 'town', hb = this.heroBonus(hs, 'atk', town, noMagic);
      const a = this.troopAtk(c.k, c.list, j, noMagic, c.sea) * this.quality(c.k) * (1 + hb.pct) + hb.flat;
      if (a >= this.defense(j, hs) * 2) { this.capture(j, c.k); c.tired = this.time; return true; }
    }
    this.newBattle('assault', j, [c], [], this.P[j].l, { a: j, b: -1, t: 0 });
    return false;
  },
  capture(j, k) {
    const B = this.owner[j];
    for (const h of this.heroesAt(j, B)) {
      this.heroFate(h, this.hf(h, 'poległ', 'poległa', 'polegli') + ' w obronie: ' + this.P[j].n);
      if (this.heroUp(h)) { h.loc = this.refuge(j, B); if (h.loc < 0) this.killHero(h, this.hf(h, 'pojmany', 'pojmana', 'pojmani')); }
    }
    this.clearProv(j);
    this.conquer(j, k, B);
    this.emit('captured', { j, k, from: B });
  },
  sideFor(bt, k) {
    for (let s = 0; s < 2; s++) {
      const S = bt.side[s], O = bt.side[1 - s];
      if (S.k === k || (this.cs[k].allies.includes(S.k) && this.hostile(k, O.k))) return s;
    }
    return -1;
  },
  sideCols(bt, s) { const r = []; for (const id of bt.side[s].cols) { const c = this.colById(id); if (c) r.push(c); } return r; },
  sideUnits(bt, s) {
    let n = 0; for (const c of this.sideCols(bt, s)) n += tot(c.list);
    if (bt.kind === 'assault' && s === 1 && this.owner[bt.prov] === bt.side[1].k) n += this.army[bt.prov];
    return n;
  },
  sideHeroes(bt, s) {
    const hs = [];
    for (const c of this.sideCols(bt, s)) hs.push(...this.colHeroes(c));
    if (bt.kind === 'assault' && s === 1 && this.owner[bt.prov] === bt.side[1].k) hs.push(...this.heroesAt(bt.prov, bt.side[1].k));
    return hs;
  },
  // fighting strength of one side right now (the same rules as the odds shown before an attack)
  sideStr(bt, s) {
    const S = bt.side[s], j = bt.prov, P = this.P[j];
    const cols = this.sideCols(bt, s), heroes = this.sideHeroes(bt, s), foes = this.sideHeroes(bt, 1 - s);
    const noMagic = this.noMagicAt(j, heroes.concat(foes));
    if (bt.kind === 'assault' && s === 1) {   // defenders of a province: garrison, local militia and columns standing by
      const garr = this.owner[j] === S.k;
      let d = ((garr ? this.troopDef(j, noMagic) : 0) + S.mil) * this.quality(S.k);
      for (const c of cols) d += this.troopDefL(c.k, c.list, j, noMagic) * this.quality(c.k);
      const hb = this.heroBonus(heroes, 'def', false, noMagic);
      return (d * (1 + hb.pct) + hb.flat) * this.defMods(j);
    }
    const town = P.kind === 'city' || P.kind === 'town';
    let v = 0, n = 0;
    if (bt.kind === 'assault') {
      for (const c of cols) { v += this.troopAtk(c.k, c.list, j, noMagic, c.sea) * this.quality(c.k); n += tot(c.list); }
      const hb = this.heroBonus(heroes, 'atk', town, noMagic);
      v = v * (1 + hb.pct) + (n > 0 ? hb.flat : 0);
      if (town && this.T(S.k).munitions) v *= 1 + this.T(S.k).munitions;
      return v;
    }
    // in the open field attack and defence both count, and the side that stood waiting holds the better ground
    for (const c of cols) { v += (this.troopAtk(c.k, c.list, j, noMagic, false, true) + this.troopDefL(c.k, c.list, j, noMagic)) * 0.5 * this.quality(c.k); n += tot(c.list); }
    const hb = this.heroBonus(heroes, s === 0 ? 'atk' : 'def', false, noMagic);
    v = v * (1 + hb.pct) + (n > 0 ? hb.flat : 0);
    if (S.hold) v *= X.TERRAIN_DEF[P.t] || 1;
    return v;
  },
  addSeen(S, list) { for (const [u, n] of list) S.seen[u] = (S.seen[u] || 0) + n; },
  newBattle(kind, j, att, def, pos, at) {
    const luck = () => 1 - LUCK + 2 * LUCK * this.rng();
    const side = (k, cols) => ({ k, cols: cols.map(c => c.id), luck: luck(), acc: 0, lost: 0, lostU: {}, seen: {}, mil: 0, mil0: 0, hold: false, hk: [] });
    const A = side(att[0].k, att), B = side(def.length ? def[0].k : this.owner[j], def);
    const bt = { id: this.nextId++, kind, prov: j, x: pos[0], y: pos[1], at, t0: this.time, end: this.time + BATTLE_S, side: [A, B], log: [], done: false, sa: 0, sd: 0 };
    for (const c of att) this.addSeen(A, c.list);
    for (const c of def) this.addSeen(B, c.list);
    if (kind === 'assault') { B.mil = B.mil0 = this.militia(j); this.addSeen(B, this.comp(j)); }
    else B.hold = def[0].state === 'halt';
    for (const c of att.concat(def)) { c.state = 'battle'; c.bt = bt.id; }
    A.hk = this.sideHeroes(bt, 0).map(h => h.key); B.hk = this.sideHeroes(bt, 1).map(h => h.key);
    bt.n0 = [this.sideUnits(bt, 0), this.sideUnits(bt, 1)];
    bt.sa = this.sideStr(bt, 0); bt.sd = this.sideStr(bt, 1);
    this.battles.push(bt);
    this.blog(bt, kind === 'assault' ? `Szturm na ${this.P[j].n}: ${this.fname(A.k)} atakuje.` : `Starcie w polu: ${this.fname(A.k)} i ${this.fname(B.k)}.`);
    this.emit('battleStart', bt);
    return bt;
  },
  joinBattle(bt, c, s) {
    const S = bt.side[s];
    if (S.cols.includes(c.id)) return;
    S.cols.push(c.id); c.state = 'battle'; c.bt = bt.id;
    this.addSeen(S, c.list);
    for (const h of this.colHeroes(c)) if (!S.hk.includes(h.key)) S.hk.push(h.key);
    bt.n0[s] += tot(c.list);
    this.blog(bt, `Posiłki dla: ${this.fname(c.k)} (${tot(c.list)} oddz.)`);
    this.emit('battleJoin', { bt, c, s });
  },
  blog(bt, text) {
    const t = Math.max(0, Math.round(this.time - bt.t0));
    bt.log.push(`${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} ${text}`);
    if (bt.log.length > 30) bt.log.shift();
  },
  sideLoss(bt, s, n) {
    const S = bt.side[s], j = bt.prov, parts = [];
    if (bt.kind === 'assault' && s === 1 && this.owner[j] === S.k && this.army[j] > 0) parts.push([-1, this.army[j]]);
    for (const c of this.sideCols(bt, s)) { const u = tot(c.list); if (u > 0) parts.push([c.id, u]); }
    if (!parts.length) return;
    for (const [id, cnt] of X.split(parts, n, parts)) {
      let lost;
      if (id === -1) lost = this.removeN(j, cnt);
      else { const c = this.colById(id); lost = this.cutList(c.list, cnt); c.list = c.list.filter(e => e[1] > 0); }
      for (const [u, m] of lost) { S.lostU[u] = (S.lostU[u] || 0) + m; S.lost += m; }
    }
    // a column wiped out leaves the battle (its heroes, if any, stay to share the fate of their side)
    for (const c of this.sideCols(bt, s)) if (!c.list.length) { this.pruneHeroes(c); if (!c.heroes.length) { S.cols = S.cols.filter(id => id !== c.id); this.removeCol(c); } }
  },
  battleStep(bt, dt) {
    const A = bt.side[0], B = bt.side[1];
    if (!this.hostile(A.k, B.k) || !this.cs[A.k].alive || !this.cs[B.k].alive) return this.endBattle(bt, -1);   // peace, or a side is gone
    if (bt.kind === 'assault' && this.owner[bt.prov] !== B.k) return this.endBattle(bt, -1);
    A.cols = A.cols.filter(id => this.colById(id)); B.cols = B.cols.filter(id => this.colById(id));
    const nA = this.sideUnits(bt, 0), nB = this.sideUnits(bt, 1);
    let SA = this.sideStr(bt, 0), SB = this.sideStr(bt, 1);
    bt.sa = SA; bt.sd = SB;
    if (nA <= 0) return this.endBattle(bt, 1);
    if (nB <= 0 && (bt.kind !== 'assault' || SB < SA * 0.5)) return this.endBattle(bt, 0);
    const drag = s => this.sideHeroes(bt, s).some(h => this.H(h).dragnipur && !this.wounded(h));
    const lmA = (this.T(A.k).lossMul || 1) * (drag(1) ? 1.3 : 1), lmB = (this.T(B.k).lossMul || 1) * (drag(0) ? 1.3 : 1);
    const fA = Math.min(0.5, ATTRITION * dt * SB * B.luck / Math.max(SA, 1e-3)) * lmA;
    const fB = Math.min(0.5, ATTRITION * dt * SA * A.luck / Math.max(SB, 1e-3)) * lmB;
    A.acc += fA * nA; B.acc += fB * nB;
    if (bt.kind === 'assault') B.mil *= 1 - Math.min(1, fB);
    const la = Math.floor(A.acc), lb = Math.floor(B.acc);
    if (la > 0) { A.acc -= la; this.sideLoss(bt, 0, la); }
    if (lb > 0) { B.acc -= lb; this.sideLoss(bt, 1, lb); }
    const el = this.time - bt.t0, prevEl = el - dt;
    // every half a minute: the losses so far (only when something changed since the last line)
    if (Math.floor(el / 30) > Math.floor(prevEl / 30) && el < BATTLE_S - 1 && A.lost + B.lost > (bt.logged || 0)) {
      bt.logged = A.lost + B.lost;
      this.blog(bt, `straty dotąd: ${this.sname(A.k)} −${A.lost}, ${this.sname(B.k)} −${B.lost}`);
    }
    if (this.time >= bt.end) {
      SA = this.sideStr(bt, 0) * A.luck; SB = this.sideStr(bt, 1) * B.luck;
      this.endBattle(bt, this.sideUnits(bt, 0) > 0 && SA > SB ? 0 : 1);
    }
  },
  // w: the winning side (0 attackers, 1 defenders) or -1 (the fight broke off)
  endBattle(bt, w, opts = {}) {
    if (bt.done) return;
    bt.done = true; bt.win = w; bt.endAt = this.time;
    const j = bt.prov, A = bt.side[0], B = bt.side[1], res = { fates: [], took: false };
    // the forces of both sides as the fighting stops (for the report)
    bt.fin = [0, 1].map(s => {
      const m = {};
      for (const c of this.sideCols(bt, s)) for (const [u, n] of c.list) m[u] = (m[u] || 0) + n;
      if (bt.kind === 'assault' && s === 1 && this.owner[j] === B.k) for (const [u, n] of this.comp(j)) m[u] = (m[u] || 0) + n;
      return m;
    });
    if (w >= 0 && !opts.noFates) {
      const where = this.P[j].n;
      for (const h of this.sideHeroes(bt, 1 - w)) res.fates.push([h.key, this.heroFate(h, this.hf(h, 'poległ', 'poległa', 'polegli') + (w === 0 ? ' w obronie: ' : ' w bitwie: ') + where)]);
    }
    if (bt.kind === 'assault' && w === 0 && this.owner[j] === B.k) {
      // the province falls; what is left of the garrison flees to the nearest own land
      const surv = this.comp(j), gh = this.heroesAt(j, B.k);
      this.clearProv(j);
      const esc = tot(surv) || gh.length ? this.newCol(B.k, { a: j }, surv, gh) : null;
      this.conquer(j, A.k, B.k);
      res.took = true;
      if (esc && !esc.gone) this.rout(esc);
      this.emit('captured', { j, k: A.k, from: B.k });
    }
    for (let s = 0; s < 2; s++) for (const c of this.sideCols(bt, s)) { c.tired = this.time; if (w === 1 - s) this.rout(c); else this.resume(c); }
    const war = this.wars[this.key(A.k, B.k)];
    if (war) { war.lost[A.k] = (war.lost[A.k] || 0) + A.lost; war.lost[B.k] = (war.lost[B.k] || 0) + B.lost; }
    bt.res = res;
    this.blog(bt, w < 0 ? 'Walka ustaje.' : w === 0 ? (bt.kind === 'assault' ? `${this.P[j].n} zdobyte: ${this.fname(A.k)}.` : `Zwycięstwo: ${this.fname(A.k)}.`) : (bt.kind === 'assault' ? `Obrona ${this.P[j].n} wytrzymała.` : `Zwycięstwo: ${this.fname(B.k)}.`));
    this.emit('battleEnd', bt);
  },
  // k pulls its troops out of a battle; they lose a tenth to the pursuit. A garrison that leaves gives up the province.
  retreat(bt, k) {
    if (!bt || bt.done) return false;
    let any = false;
    for (let s = 0; s < 2; s++) {
      const S = bt.side[s];
      for (const c of this.sideCols(bt, s)) {
        if (c.k !== k) continue;
        for (const [u, m] of this.cutList(c.list, Math.floor(tot(c.list) * PURSUIT))) { S.lostU[u] = (S.lostU[u] || 0) + m; S.lost += m; }
        c.list = c.list.filter(e => e[1] > 0);
        S.cols = S.cols.filter(id => id !== c.id);
        this.rout(c); any = true;
      }
      const j = bt.prov;
      if (bt.kind === 'assault' && s === 1 && S.k === k && this.owner[j] === k && (this.army[j] > 0 || this.heroesAt(j, k).length)) {
        const lost = this.removeN(j, Math.floor(this.army[j] * PURSUIT));
        for (const [u, m] of lost) { S.lostU[u] = (S.lostU[u] || 0) + m; S.lost += m; }
        const surv = this.comp(j), gh = this.heroesAt(j, k);
        this.clearProv(j);
        const c = this.newCol(k, { a: j }, surv, gh);
        c.state = 'battle'; c.bt = bt.id; S.cols.push(c.id);
        if (this.sideUnits(bt, 0) > 0) this.endBattle(bt, 0, { noFates: true });   // the attackers march in
        else { S.cols = S.cols.filter(id => id !== c.id); this.rout(c); }
        any = true;
      }
    }
    if (any) this.blog(bt, `${this.fname(k)} wycofuje się z pola bitwy.`);
    return any;
  },
  // where a marching column will end up (to tell an army that heads for a battle from one that passes by)
  colGoal(c) {
    if (c.stop) { const A = this.P[c.stop.a].l, B = this.P[c.stop.b].l; return [A[0] + (B[0] - A[0]) * c.stop.t, A[1] + (B[1] - A[1]) * c.stop.t]; }
    if (c.dest >= 0) return this.P[c.dest].l;
    return this.colPos(c);
  },
  // columns that wait near a battle, or march to it, join their side; hostile columns that meet start a new battle
  contacts() {
    const act = [];
    for (const c of this.cols) if ((c.state === 'march' || c.state === 'halt') && c.list.length && tot(c.list) > 0) act.push(c);
    const live = this.battles.filter(b => !b.done);
    const near = (p, bt) => Math.abs(p[0] - bt.x) <= JOIN_R && Math.abs(p[1] - bt.y) <= JOIN_R && Math.hypot(p[0] - bt.x, p[1] - bt.y) <= JOIN_R;
    if (live.length) for (const c of act) {
      const p = this.colPos(c);
      for (const bt of live) {
        if (!near(p, bt) || (c.state === 'march' && !near(this.colGoal(c), bt))) continue;
        const s = this.sideFor(bt, c.k);
        if (s >= 0) { this.joinBattle(bt, c, s); break; }
      }
    }
    for (let i = 0; i < act.length; i++) {
      const a = act[i]; if (a.state === 'battle' || a.gone) continue;
      const [ax, ay] = this.colPos(a);
      for (let j = i + 1; j < act.length; j++) {
        const b = act[j];
        if (b.state === 'battle' || b.gone || !this.hostile(a.k, b.k) || this.graceFor(a.k, b.k) || this.graceFor(b.k, a.k)) continue;
        const [bx, by] = this.colPos(b);
        if (Math.abs(ax - bx) > CONTACT_R || Math.abs(ay - by) > CONTACT_R || Math.hypot(ax - bx, ay - by) > CONTACT_R) continue;
        let att = a, def = b;
        if (a.state === 'halt' && b.state !== 'halt') { att = b; def = a; }
        const p1 = this.colPos(att), p2 = this.colPos(def);
        this.newBattle('field', this.colProv(def), [att], [def], [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2], { a: def.a, b: def.b, t: def.t });
        break;
      }
    }
  },

  // ---------------------------------------------------------------- the clock
  step(dt) {
    this.time += dt;
    for (let i = 0; i < this.N; i++) if (this.locked[i] > 0 && this.time >= this.trainUntil[i]) { this.lockT.fill(0, i * this.UT, (i + 1) * this.UT); this.locked[i] = 0; }
    for (const c of this.cols.slice()) {
      if (c.gone) continue;
      if (c.state === 'march' || c.state === 'rout') this.stepCol(c, dt);
      else if (c.state === 'halt' && c.b < 0 && tot(c.list) && this.hostile(c.k, this.owner[c.a])) this.assault(c, c.a);   // a war broke out
    }
    for (const c of this.cols) if (c.heroes.length) { const p = this.colProv(c); for (const h of this.colHeroes(c)) h.loc = p; }
    this.contacts();
    for (const bt of this.battles) if (!bt.done) this.battleStep(bt, dt);
    if (this.battles.length && this.battles.some(b => b.done && this.time - b.endAt > 60)) this.battles = this.battles.filter(b => !b.done || this.time - b.endAt <= 60);
    if (this.ai) for (let k = 0; k < this.K; k++) {
      if (this.time < this.tactT[k]) continue;
      this.tactT[k] = this.time + TACT_S;
      if (k !== this.player && k !== this.INACTIVE && k !== this.WILD && this.cs[k].alive && !this.passive(k)) this.ai.tactics(this, k);
    }
    while (this.time >= (this.turn + 1) * MONTH_S) this.monthTick();
  },
  monthTick() {
    this.offers = this.offers || [];
    if (this.ai) this.ai.month(this);
    this.endTurnEconomy();
    const evs = this.runEvents(), card = this.drawCard();
    this.pending.push({ month: this.month(), evs, card });
    this.emit('month', this.turn);
  },
  advance(sec) { const end = this.time + sec; while (this.time < end - 1e-9) this.step(Math.min(STEP, end - this.time)); },
  skipMonth() { const t = this.turn; for (let s = 0; s < 4000 && this.turn === t; s++) this.step(Math.min(STEP, Math.max(1e-4, (t + 1) * MONTH_S - this.time))); },

  // ---------------------------------------------------------------- fog of war: what k (and its allies) can see
  vision(k) {
    const v = this._vis || (this._vis = new Uint8Array(this.N));
    v.fill(0);
    for (let i = 0; i < this.N; i++) if (this.friend(k, this.owner[i])) v[i] = 1;
    for (const c of this.cols) if (this.friend(k, c.k)) v[this.colProv(c)] = 1;
    for (const bt of this.battles) if (!bt.done && (this.friend(k, bt.side[0].k) || this.friend(k, bt.side[1].k))) v[bt.prov] = 1;
    return v;
  },
  colSeen(c, k, vis) {
    if (this.friend(k, c.k) || vis[this.colProv(c)]) return true;
    const bt = c.bt && this.battles.find(b => b.id === c.bt);
    return !!bt && (this.friend(k, bt.side[0].k) || this.friend(k, bt.side[1].k));
  },
  // chance that a stack beats a province's defence (strengths times luck on both sides)
  oddsRatio(r) {
    let w = 0; const n = 20;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (r * (1 - LUCK + 2 * LUCK * (i + 0.5) / n) > 1 - LUCK + 2 * LUCK * (j + 0.5) / n) w++;
    return w / (n * n);
  },
  colAtk(c, j) {
    const hs = this.colHeroes(c), noMagic = this.noMagicAt(j, hs), P = this.P[j];
    const town = P.kind === 'city' || P.kind === 'town', hb = this.heroBonus(hs, 'atk', town, noMagic);
    return this.troopAtk(c.k, c.list, j, noMagic, false) * this.quality(c.k) * (1 + hb.pct) + (tot(c.list) ? hb.flat : 0);
  },

  // ---------------------------------------------------------------- save / load
  saveField() {
    const ids = L => L.map(([u, n]) => [this.U[u].id, n]);
    const idObj = o => Object.fromEntries(Object.entries(o).map(([u, n]) => [this.U[u].id, n]));
    const lk = [];
    for (let x = 0; x < this.lockT.length; x++) if (this.lockT[x]) lk.push([Math.floor(x / this.UT), this.U[x % this.UT].id, this.lockT[x]]);
    const tu = [];
    for (let i = 0; i < this.N; i++) if (this.locked[i] > 0) tu.push([i, Math.round(this.trainUntil[i] * 10) / 10]);
    return {
      time: this.time, nextId: this.nextId, lk, tu,
      cols: this.cols.map(c => ({ id: c.id, k: c.k, list: ids(c.list), heroes: c.heroes, a: c.a, b: c.b, t: c.t, path: c.path, stop: c.stop, dest: c.dest, state: c.state, bt: c.bt, sea: c.sea, tired: c.tired || 0 })),
      battles: this.battles.filter(b => !b.done).map(b => ({ ...b, side: b.side.map(s => ({ ...s, lostU: idObj(s.lostU), seen: idObj(s.seen) })) })),
    };
  },
  loadField(s) {
    this.initField();
    if (!s) return;
    const ux = id => this.uidx[id];
    const back = L => L.map(([id, n]) => [ux(id), n]).filter(e => e[0] !== undefined && e[1] > 0);
    const backObj = o => { const r = {}; for (const [id, n] of Object.entries(o || {})) { const u = ux(id); if (u !== undefined) r[u] = n; } return r; };
    this.time = s.time; this.nextId = s.nextId || 1;
    for (const [i, id, n] of s.lk || []) { const u = ux(id); if (u === undefined) continue; const m = Math.min(n, this.ut[i * this.UT + u]); this.lockT[i * this.UT + u] = m; this.locked[i] += m; }
    for (const [i, t] of s.tu || []) this.trainUntil[i] = t;
    for (const c of s.cols || []) {
      const col = { ...c, list: back(c.list), sp: 1, tired: typeof c.tired === 'number' ? c.tired : c.tired ? this.time : 0 };
      col.sp = this.speedOf(col.list, col.heroes.length); this.cols.push(col);
    }
    for (const b of s.battles || []) this.battles.push({ ...b, side: b.side.map(x => ({ ...x, lostU: backObj(x.lostU), seen: backObj(x.seen) })) });
    this.tactT = Float64Array.from({ length: this.K }, () => this.time + 2 + this.rng() * TACT_S);
  },
};

export function installField(Game, helpers) {
  X = helpers;
  Object.assign(Game.prototype, Field);
}
