// Game rules: chapters (scenarios), months as turns, economy, manpower, Moc (magic power), armies, terrain, battles with heroes,
// warren magic, assassinations, the Deck of Dragons, chapter events, goals, wars, truces and alliances.
import { FACTIONS, HEROES, CHAPTERS, CARDS, UCLASS, UNITS, MIXES } from './lore.js';

export const COST = { recruit: 12, upkeep: 0.3, inc: 0.04 };
export const TERRAIN_DEF = { plains: 1, forest: 1.15, hills: 1.25, mountains: 1.5, desert: 1.1, steppe: 1, swamp: 1.2, jungle: 1.25, tundra: 1.1, ice: 1.4 };
export const TERRAIN_PL = { plains: 'równiny', forest: 'lasy', hills: 'wzgórza', mountains: 'góry', desert: 'pustynia', steppe: 'step', swamp: 'mokradła',
  jungle: 'dżungla', tundra: 'tundra', ice: 'lodowiec' };
export const SPELLS = {
  strike: { name: 'Uderzenie grotą', cost: 4, range: 2, icon: '⚡', desc: 'Mag uderza mocą groty w wrogą armię odległą o najwyżej 2 prowincje.' },
  travel: { name: 'Podróż grotą', cost: 6, range: 8, icon: '🌀', desc: 'Mag otwiera przejście przez grotę i przenosi oddziały do własnej prowincji odległej o najwyżej 8 kroków.' },
  heal: { name: 'Uzdrowienie', cost: 3, range: 0, icon: '✚', desc: 'Leczy rannych bohaterów w prowincji maga i stawia na nogi część rannych żołnierzy.' },
};
export const FKEYS = [...Object.keys(FACTIONS), 'inactive'];
export const MOC_CAP = 30;
// difficulty: the player's income and manpower, the months before the computer starts attacking the player, and how
// much stronger than the defence an AI stack must be before it attacks one of the player's provinces
export const DIFF = [
  { name: 'Łatwy', inc: 1.3, mp: 1.35, grace: 3, margin: 1.6 },
  { name: 'Normalny', inc: 1.0, mp: 1.0, grace: 1, margin: 1.3 },
  { name: 'Trudny', inc: 0.9, mp: 0.9, grace: 0, margin: 1.1 },
];
const HERO_DEATH = 0.12, WOUND_TURNS = 3, MAX_HERO_PCT = 1.0;
export const UKEYS = Object.keys(UNITS);
const UT = UKEYS.length;
const OPEN = new Set(['plains', 'steppe', 'desert']), ROUGH = new Set(['forest', 'jungle', 'swamp', 'mountains']), HIGH = new Set(['hills', 'mountains', 'forest', 'jungle']);
export const FORT_COST = [35, 70, 120], FORT_DEF = 0.2, FORT_MAX = 3;
export const total = list => { let t = 0; for (const e of list) t += e[1]; return t; };
// share n out over [[u, weight], ...] by largest remainder; caps (same order, [[u, max], ...]) limit each share
export function split(weights, n, caps) {
  const out = weights.map(([u]) => [u, 0]);
  let left = Math.max(0, Math.round(n));
  for (let pass = 0; pass < 8 && left > 0; pass++) {
    let W = 0;
    weights.forEach(([, w], j) => { if (w > 0 && (!caps || out[j][1] < caps[j][1])) W += w; });
    if (W <= 0) break;
    const fr = []; let given = 0;
    weights.forEach(([, w], j) => {
      if (w <= 0 || (caps && out[j][1] >= caps[j][1])) return;
      const exact = left * w / W, room = caps ? caps[j][1] - out[j][1] : Infinity, g = Math.min(Math.floor(exact), room);
      out[j][1] += g; given += g;
      if (g < room) fr.push([exact - Math.floor(exact), j]);
    });
    left -= given;
    fr.sort((a, b) => b[0] - a[0]);
    for (const [, j] of fr) { if (left <= 0) break; if (!caps || out[j][1] < caps[j][1]) { out[j][1]++; left--; } }
  }
  return out.filter(([, c]) => c > 0);
}

export function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const norm = s => String(s).replace(/'/g, '’');

export class Game {
  constructor(data, seed = Date.now() % 1e9) {
    this.D = data; this.P = data.provinces; this.N = this.P.length;
    if (!data._norm) { this.P.forEach(p => { p.n = norm(p.n); }); data.places.forEach(pl => { pl[0] = norm(pl[0]); }); data._norm = true; }
    this.F = FKEYS.map(key => key === 'inactive'
      ? { key, name: 'Poza rozdziałem', short: '—', color: '#3b3a35', emblem: ['star', '#222', '#555'], passive: true, traits: {}, desc: '' }
      : { key, ...FACTIONS[key] });
    this.K = this.F.length;
    this.fidx = Object.fromEntries(FKEYS.map((k, i) => [k, i]));
    this.INACTIVE = this.fidx.inactive; this.WILD = this.fidx.wild;
    this.placeMap = new Map();
    this.P.forEach((p, i) => { if (!this.placeMap.has(p.n)) this.placeMap.set(p.n, i); });
    data.places.forEach(pl => this.placeMap.set(pl[0], pl[5]));
    this.fullAdj = this.P.map(p => p.nb.concat(p.sea));
    this.seed = seed; this.rng = mulberry32(seed);
    this.log = []; this.listeners = [];
    this.adj = this.fullAdj; this.active = new Uint8Array(this.N).fill(1);
    this.UT = UT;
    this.U = UKEYS.map(id => ({ id, ...UNITS[id], C: UCLASS[UNITS[id].c] }));
    this.uidx = Object.fromEntries(UKEYS.map((id, u) => [id, u]));
  }

  // ---------------------------------------------------------------- setup
  chapter(id) { return CHAPTERS.find(c => c.id === id); }
  placeProv(name) { const v = this.placeMap.get(norm(name)); return v === undefined ? -1 : v; }
  newGame(chapterId, playerKey, seed = Date.now() % 1e9, diff = 1) {
    const ch = this.chapter(chapterId), N = this.N, P = this.P, fx = this.fidx;
    this.ch = ch; this.chId = ch.id; this.turn = 0; this.player = fx[playerKey]; this.diff = diff; this.dOn = false;
    this.seed = seed; this.rng = mulberry32(seed); const rng = this.rng;
    this.active = Uint8Array.from(P.map(p => ch.focus.includes(p.k) ? 1 : 0));
    this.adj = this.fullAdj.map((l, i) => this.active[i] ? l.filter(j => this.active[j]) : []);
    this.owner = new Int16Array(N);
    for (let i = 0; i < N; i++) this.owner[i] = this.active[i] ? this.WILD : this.INACTIVE;
    const assigned = new Uint8Array(N);
    for (let i = 0; i < N; i++) if (this.active[i]) { const f = ch.owners[P[i].tag]; if (f) { this.owner[i] = fx[f]; assigned[i] = 1; } }
    for (let i = 0; i < N; i++) if (this.active[i] && !assigned[i]) for (const t of P[i].tg) { const f = ch.owners[t]; if (f) { this.owner[i] = fx[f]; break; } }
    const taken = new Uint8Array(N);
    for (const [place, f, n, opts] of ch.areas || []) {
      const root = this.placeProv(place); if (root < 0 || !this.active[root]) continue;
      let cnt = 0;
      for (const v of this.bfsOrder(root, 40)) {
        if (cnt >= n) break;
        if (taken[v] || (opts && opts.skipRoot && v === root)) continue;
        if ((opts && opts.over) || this.owner[v] === this.WILD) { this.owner[v] = fx[f]; taken[v] = 1; cnt++; }
      }
    }
    this.army = new Int32Array(N); this.locked = new Int32Array(N);
    this.ut = new Int32Array(N * UT); this.lockT = new Int32Array(N * UT);
    this.fort = new Uint8Array(N); this.fortT = new Int16Array(N).fill(-1);
    this.held = new Int16Array(N).fill(999);
    this.cs = this.F.map((f, k) => ({
      gold: 0, manpower: 0, moc: 4, alive: false, capital: -1, relations: {}, allies: [], truce: {}, buffs: [], qb: 0, whirl: false,
      monster: !!f.monster, aggr: 0.5 + rng() * 0.8, name: (ch.names && ch.names[f.key]) || f.name,
    }));
    this.setupMixes();
    for (let i = 0; i < N; i++) if (this.owner[i] !== this.INACTIVE) this.cs[this.owner[i]].alive = true;
    for (let k = 0; k < this.K; k++) if (this.cs[k].alive && k !== this.WILD) this.cs[k].capital = this.pickCapital(k);
    for (const [f, place] of Object.entries(ch.capitals || {})) { const i = this.placeProv(place); if (i >= 0 && this.owner[i] === fx[f]) this.cs[fx[f]].capital = i; }
    this.wars = {};
    this.sworn = {}; this.chWars = {};
    for (const [a, b] of ch.sworn || []) this.sworn[this.key(fx[a], fx[b])] = 1;
    for (const [a, b] of ch.wars || []) { this.startWar(fx[a], fx[b]); this.chWars[this.key(fx[a], fx[b])] = 1; this.setRelation(fx[a], fx[b], -50); }
    for (const [a, b] of ch.alliances || []) this.formAlliance(fx[a], fx[b], true);
    for (const [a, b, v] of ch.relations || []) this.setRelation(fx[a], fx[b], v);
    for (const f of ch.whirlwind || []) this.cs[fx[f]].whirl = true;
    for (let k = 0; k < this.K; k++) if (this.cs[k].monster && this.cs[k].alive) this.monsterWars(k);
    // mild random relations between neighbours that have no history
    const cadj = this.countryNeighbours();
    for (let k = 0; k < this.K; k++) for (const o of cadj[k]) {
      if (this.cs[k].relations[o] === undefined) { const v = Math.round((rng() - 0.45) * 30); this.setRelation(k, o, v); }
    }
    // heroes
    this.heroes = [];
    for (const [key, place, fo] of ch.heroes) this.addHero(key, place, fo);
    // starting armies: weighted by population, capital, goal places and the front line
    const goalProv = new Set();
    for (const g of Object.values(ch.goals)) for (const p of (g.places || []).concat(g.place ? [g.place] : [])) goalProv.add(this.placeProv(p));
    const left = { ...ch.armies };
    for (const [place, f, n] of ch.stacks || []) {   // main armies placed as in the books
      const k = fx[f]; if (!this.cs[k].alive) continue;
      const at = this.nearestOwned(this.placeProv(place), k); if (at < 0) continue;
      const u = Math.min(n, left[f] || 0); this.addMix(at, k, u); left[f] = (left[f] || 0) - u;
    }
    for (let k = 0; k < this.K; k++) {
      const units = (left[this.F[k].key] || 0); if (units <= 0 || !this.cs[k].alive) continue;
      this.distribute(k, units, goalProv);
    }
    for (let k = 0; k < this.K; k++) if (this.cs[k].alive && k !== this.WILD) {
      // normalise the economy to the chapter's armies: rich realms grow, but cannot outspend everybody tenfold;
      // poor ones get outside support (home treasury, patrons, plunder) so their chapter army stays affordable
      const e0 = this.economy(k), T = (e0.upkeep * 1.8 + 12) * (this.T(k).incomeMul || 1);
      if (e0.income > T) this.cs[k].im = T / e0.income;
      this.cs[k].sub = Math.max(0, Math.round(e0.upkeep * 0.95 - e0.income * (this.cs[k].im || 1)));
      const e = this.economy(k);
      this.cs[k].gold = Math.round(e.income * 5 + 25);
      this.cs[k].manpower = Math.round(e.mpCap * 0.5);
    }
    this.dOn = true;   // the difficulty modifiers apply from here on (not to the economy normalisation above)
    const e = this.economy(this.player); if (this.cs[this.player]) this.cs[this.player].manpower = Math.round(e.mpCap * 0.5);
    this.fired = {}; this.log = []; this.result = null; this.offers = [];
    this.emit('start');
  }
  bfsOrder(root, limit = 1e9) {
    const seen = new Set([root]), q = [root];
    for (let h = 0; h < q.length && q.length < limit * 4; h++) for (const j of this.adj[q[h]]) if (!seen.has(j)) { seen.add(j); q.push(j); }
    return q;
  }
  dist(from, maxD, pass = () => true) {   // BFS distances over active provinces; pass(j) decides whether j can be crossed
    const d = new Map([[from, 0]]), q = [from];
    for (let h = 0; h < q.length; h++) {
      const a = q[h], da = d.get(a); if (da >= maxD) continue;
      for (const b of this.adj[a]) if (!d.has(b)) { d.set(b, da + 1); if (pass(b)) q.push(b); }
    }
    return d;
  }
  pickCapital(k) {
    let best = -1, bs = -1;
    for (let i = 0; i < this.N; i++) if (this.owner[i] === k) {
      const s = this.P[i].w + (this.P[i].kind === 'city' ? 250 : this.P[i].kind === 'town' ? 60 : 0);
      if (s > bs) { bs = s; best = i; }
    }
    return best;
  }
  distribute(k, units, goalProv) {
    const provs = this.provincesOf(k); if (!provs.length) return;
    const cap = this.cs[k].capital;
    const w = provs.map(i => {
      let x = Math.sqrt(this.P[i].p + 1) * (i === cap ? 3 : 1) * (goalProv.has(i) ? 2 : 1);
      for (const j of this.adj[i]) if (this.atWar(k, this.owner[j])) { x *= 1.8; break; }
      return x;
    });
    const tot = w.reduce((a, b) => a + b, 0);
    let left = units;
    provs.forEach((i, j) => { const u = Math.floor(units * w[j] / tot); this.addMix(i, k, u); left -= u; });
    this.addMix(cap >= 0 ? cap : provs[0], k, left);
  }
  // every faction's troop mix for this chapter; the strength, cost and upkeep of its unit types are normalised so that the
  // chapter's starting mix averages to 1 (the faction's overall power still comes from its quality)
  setupMixes() {
    const over = MIXES[this.chId] || {};
    for (let k = 0; k < this.K; k++) {
      const key = this.F[k].key, c = this.cs[k], o = over[key];
      let mix = o ? Object.entries(o).map(([id, w]) => [this.uidx[id], w]) : this.U.map((x, u) => [u, x.f === key ? x.w : 0]).filter(([, w]) => w > 0);
      if (!mix.length) mix = [[this.uidx.wild_mil, 1]];
      let W = 0, a = 0, d = 0, co = 0, up = 0;
      for (const [u, w] of mix) { const C = this.U[u].C; W += w; a += w * C.atk; d += w * C.def; co += w * C.cost; up += w * C.upk; }
      c.mix = mix; c.na = W / a; c.nd = W / d; c.nc = W / co; c.nu = up > 0 ? W / up : 0;
      const rmix = mix.filter(([u]) => this.U[u].c !== 'mon');
      let rW = 0, rc = 0; for (const [u, w] of rmix) { rW += w; rc += w * this.U[u].C.cost; }
      c.rmix = rmix.length ? rmix : mix; c.rcf = rW ? rc / rW * c.nc : 1;
    }
  }
  nearestOwned(start, f) {
    if (start >= 0 && this.owner[start] === f) return start;
    if (start >= 0) for (const v of this.bfsOrder(start)) if (this.owner[v] === f) return v;
    return this.cs[f].capital;
  }
  addHero(key, place, fo) {
    const H = HEROES[key]; if (!H) return null;
    const f = this.fidx[fo || H.f];
    let h = this.heroes.find(x => x.key === key);
    const loc = this.nearestOwned(this.placeProv(place), f);
    if (loc < 0) return null;
    if (h) { if (h.dead || h.gone) return null; h.loc = loc; h.f = f; return h; }
    h = { key, f, loc, wound: 0, dead: false, gone: false, cd: 0, cast: -1, moved: -1, atkB: 0 };
    this.heroes.push(h);
    return h;
  }

  // ---------------------------------------------------------------- queries
  fname(k) { return this.cs ? this.cs[k].name : this.F[k].name; }
  // short name for tight places (top bar, buttons, small realms on the map): a chapter's own short name wins
  sname(k) { const n = this.fname(k), F = this.F[k]; return n !== F.name && n.length <= 14 ? n : (F.short || n); }
  T(k) { return this.F[k].traits || {}; }
  passive(k) { return !!this.F[k].passive; }
  bsum(k, f) { let s = 0; for (const b of this.cs[k].buffs) if (b[f]) s += b[f]; return s; }
  bmul(k, f) { let s = 1; for (const b of this.cs[k].buffs) if (b[f]) s *= b[f]; return s; }
  quality(k) { return (this.T(k).quality || 1) + this.cs[k].qb + this.bsum(k, 'q'); }
  recruitCost(k) { return COST.recruit * (this.T(k).recruitCost || 1) * this.bmul(k, 'rc'); }
  provincesOf(k) { const r = []; for (let i = 0; i < this.N; i++) if (this.owner[i] === k) r.push(i); return r; }
  provincesCount(k) { let n = 0; for (let i = 0; i < this.N; i++) if (this.owner[i] === k) n++; return n; }
  month() { return this.turn + 1; }
  date() { return `Miesiąc ${this.turn + 1}`; }
  key(a, b) { return a < b ? `${a}|${b}` : `${b}|${a}`; }
  atWar(a, b) { return !!this.wars[this.key(a, b)]; }
  hostile(a, b) { return a !== b && (b === this.WILD || a === this.WILD || this.atWar(a, b)); }
  enemiesOf(k) { const r = []; for (const key in this.wars) { const [a, b] = key.split('|').map(Number); if (a === k) r.push(b); else if (b === k) r.push(a); } return r; }
  allied(a, b) { return this.cs[a].allies.includes(b); }
  isSworn(a, b) { return !!this.sworn[this.key(a, b)]; }
  relation(a, b) { return this.cs[a].relations[b] || 0; }
  setRelation(a, b, v) { this.cs[a].relations[b] = v; this.cs[b].relations[a] = v; }
  addRelation(a, b, v) { this.setRelation(a, b, Math.max(-100, Math.min(100, this.relation(a, b) + v))); }
  truceLeft(a, b) { return Math.max(0, (this.cs[a].truce[b] || 0) - this.turn); }
  militia(i) { return (1 + Math.min(8, this.P[i].p / 100000)) * (this.owner[i] === this.WILD ? 1.25 : 1); }
  integration(i) { return Math.min(1, 0.4 + this.held[i] / 24); }
  provIncome(i) { const k = this.owner[i]; return this.P[i].w * COST.inc * this.integration(i) * (this.T(k).incomeMul || 1) * this.bmul(k, 'inc') * (this.cs[k].im || 1); }
  economy(k) {
    let inc = 0, pop = 0, units = 0, provs = 0, upw = 0, mages = 0;
    for (let i = 0; i < this.N; i++) if (this.owner[i] === k) {
      inc += this.provIncome(i); pop += this.P[i].p; units += this.army[i]; provs++;
      if (this.army[i]) { const b = i * UT; for (let u = 0; u < UT; u++) { const c = this.ut[b + u]; if (c) { upw += c * this.U[u].C.upk; if (this.U[u].c === 'mag') mages += c; } } }
    }
    const T = this.T(k), mp = T.mpMul || 1;
    const upkeep = T.noUpkeep ? 0 : upw * (this.cs[k].nu || 0) * COST.upkeep * (T.upkeepMul || 1);
    let mocRegen = (T.mocBase || 0) + mages * 0.1;
    for (const h of this.heroesOf(k)) if (!this.wounded(h)) mocRegen += (HEROES[h.key].magic || 0) * 0.3;
    const sub = provs ? (this.cs[k].sub || 0) : 0;
    const D = k === this.player && this.dOn ? DIFF[this.diff || 0] || DIFF[1] : null;
    if (D) inc *= D.inc;
    const dm = D ? D.mp : 1;
    return { income: inc + sub, sub, upkeep, net: inc + sub - upkeep, mpRegen: pop / 1e6 * 2 * mp * dm, mpCap: (pop / 1e6 * 20 * mp + 10) * dm, units, provs, pop, mocRegen };
  }
  countryNeighbours() {
    const s = Array.from({ length: this.K }, () => new Set());
    for (let i = 0; i < this.N; i++) { const a = this.owner[i]; if (a === this.INACTIVE) continue; for (const j of this.adj[i]) { const b = this.owner[j]; if (a !== b) s[a].add(b); } }
    return s;
  }
  power(k) { if (this._pow) return this._pow[k]; let u = 0; for (let i = 0; i < this.N; i++) if (this.owner[i] === k) u += this.army[i]; return u * this.quality(k); }
  cachePower() {
    const u = new Float64Array(this.K);
    for (let i = 0; i < this.N; i++) u[this.owner[i]] += this.army[i];
    for (let k = 0; k < this.K; k++) u[k] *= this.quality(k);
    this._pow = u;
  }

  // ---------------------------------------------------------------- troops: every province holds a mix of unit types
  uc(i, u) { return this.ut[i * UT + u]; }
  comp(i) { const r = [], b = i * UT; for (let u = 0; u < UT; u++) if (this.ut[b + u] > 0) r.push([u, this.ut[b + u]]); return r; }
  movComp(i) { const r = [], b = i * UT; for (let u = 0; u < UT; u++) { const m = this.ut[b + u] - this.lockT[b + u]; if (m > 0) r.push([u, m]); } return r; }
  addU(i, u, n, lock = false) {
    n = Math.round(n); if (n <= 0) return;
    this.ut[i * UT + u] += n; this.army[i] += n;
    if (lock) { this.lockT[i * UT + u] += n; this.locked[i] += n; }
  }
  addList(i, list, lock = false) { for (const [u, c] of list) this.addU(i, u, c, lock); }
  addMix(i, k, n, lock = false) { if (n > 0) this.addList(i, split(this.cs[k].mix, n), lock); }
  clearProv(i) { const b = i * UT; this.ut.fill(0, b, b + UT); this.lockT.fill(0, b, b + UT); this.army[i] = 0; this.locked[i] = 0; }
  syncLock(i) {
    const b = i * UT; let l = 0;
    for (let u = 0; u < UT; u++) { if (this.lockT[b + u] > this.ut[b + u]) this.lockT[b + u] = this.ut[b + u]; l += this.lockT[b + u]; }
    this.locked[i] = l;
  }
  // casualties in a province: sturdier troops (higher defence) lose fewer; returns what was lost
  removeN(i, n, weighted = true) {
    n = Math.min(Math.round(n), this.army[i]); if (n <= 0) return [];
    const cm = this.comp(i), b = i * UT;
    const lost = split(cm.map(([u, c]) => [u, weighted ? c / this.U[u].C.def : c]), n, cm);
    for (const [u, c] of lost) { this.ut[b + u] -= c; this.army[i] -= c; }
    this.syncLock(i);
    return lost;
  }
  // casualties among troops in the field (mutates the list)
  cutList(L, n) {
    if (n <= 0) return [];
    const lost = split(L.map(([u, c]) => [u, c / this.U[u].C.def]), n, L), m = new Map(lost);
    for (const e of L) e[1] -= m.get(e[0]) || 0;
    return lost;
  }
  // troops leaving a province: the given list (clipped to what can still move) or a proportional share of the movable troops
  takeMove(i, n, list) {
    const mv = this.movComp(i), b = i * UT;
    let out;
    if (list) { const m = new Map(mv); out = list.map(([u, c]) => [u, Math.max(0, Math.min(Math.round(c), m.get(u) || 0))]).filter(([, c]) => c > 0); }
    else out = split(mv, Math.min(n, this.movable(i)), mv);
    for (const [u, c] of out) { this.ut[b + u] -= c; this.army[i] -= c; }
    return out;
  }
  share(i, n) {   // fractional proportional share of the movable troops (for odds and AI estimates)
    let base = this.movComp(i);
    if (!base.length) base = this.comp(i);
    if (!base.length) base = this.cs[this.owner[i]].mix;
    const tot = total(base) || 1;
    return base.map(([u, c]) => [u, c * n / tot]);
  }
  mainUnit(i) {   // the troop type that gives a stack its face on the map
    let best = -1, bc = 0; const b = i * UT;
    for (let u = 0; u < UT; u++) { const c = this.ut[b + u] * (1 + 0.15 * this.U[u].C.atk); if (c > bc) { bc = c; best = u; } }
    return best;
  }
  troopAtk(k, list, to, noMagic, sea) {
    const P = this.P[to], town = P.kind === 'city' || P.kind === 'town', open = OPEN.has(P.t), rough = ROUGH.has(P.t);
    let s = 0;
    for (const [u, c] of list) {
      const U = this.U[u], cl = U.c;
      let m = U.C.atk;
      if (cl === 'cav') m *= open ? 1.25 : rough ? 0.75 : 1;
      else if (cl === 'sap' && town) m *= 1.7;
      else if (cl === 'mag' && noMagic) m *= 0.5;
      if (sea && cl !== 'fly') m *= 0.8;
      s += c * m;
    }
    return s * this.cs[k].na;
  }
  troopDef(i, noMagic) {
    const k = this.owner[i], P = this.P[i], town = P.kind === 'city' || P.kind === 'town', high = HIGH.has(P.t), b = i * UT;
    let s = 0;
    for (let u = 0; u < UT; u++) {
      const c = this.ut[b + u]; if (!c) continue;
      const U = this.U[u], cl = U.c;
      let m = U.C.def;
      if (cl === 'hvy' && town) m *= 1.2;
      else if (cl === 'rng' && (high || town)) m *= 1.2;
      else if (cl === 'mag' && noMagic) m *= 0.5;
      s += c * m;
    }
    return s * this.cs[k].nd;
  }
  unitCost(k, u) { return this.recruitCost(k) * this.U[u].C.cost * this.cs[k].nc; }
  unitUpkeep(k, u) { return this.T(k).noUpkeep ? 0 : COST.upkeep * (this.T(k).upkeepMul || 1) * this.U[u].C.upk * (this.cs[k].nu || 0); }
  unitStr(k, u) { return { atk: this.U[u].C.atk * this.cs[k].na * this.quality(k), def: this.U[u].C.def * this.cs[k].nd * this.quality(k) }; }
  mixCost(k) { return this.recruitCost(k) * (this.cs[k].rcf || 1); }
  recruitable(k) {   // what faction k can raise: its chapter mix plus every type it already fields (never monsters)
    const key = this.F[k].key, set = new Set(this.cs[k].mix.map(([u]) => u));
    for (let i = 0; i < this.N; i++) if (this.owner[i] === k && this.army[i]) for (const [u] of this.comp(i)) set.add(u);
    return [...set].filter(u => this.U[u].c !== 'mon' && this.U[u].f === key);
  }
  fortCost(i) { return this.fort[i] >= FORT_MAX ? Infinity : FORT_COST[this.fort[i]]; }
  canFort(k, i) { return this.owner[i] === k && this.fort[i] < FORT_MAX && this.fortT[i] !== this.turn && this.cs[k].gold >= this.fortCost(i); }
  buildFort(k, i) {
    if (!this.canFort(k, i)) return false;
    this.cs[k].gold -= this.fortCost(i); this.fort[i]++; this.fortT[i] = this.turn;
    this.emit('fort', { i, k, level: this.fort[i] });
    return true;
  }

  // ---------------------------------------------------------------- heroes
  H(h) { return HEROES[h.key]; }
  heroByKey(key) { return this.heroes.find(h => h.key === key); }
  heroUp(h) { return h && !h.dead && !h.gone; }
  wounded(h) { return h.wound > this.turn; }
  heroesOf(k) { return this.heroes.filter(h => h.f === k && this.heroUp(h)); }
  heroesAt(i, k) { return this.heroes.filter(h => h.loc === i && this.heroUp(h) && (k === undefined || h.f === k)); }
  canHeroMove(h) { return this.heroUp(h) && h.moved !== this.turn; }
  noMagicAt(i, heroes) { return !!this.P[i].ot || heroes.some(h => this.H(h).otataral && this.heroUp(h)); }
  heroBonus(list, side, siege, noMagic) {
    let pct = 0, flat = 0, drag = false;
    for (const h of list) {
      if (!this.heroUp(h) || this.wounded(h)) continue;
      const S = this.H(h);
      pct += (S[side] || 0) + (side === 'atk' ? h.atkB : 0);
      if (siege && side === 'atk') pct += S.siege || 0;
      if (S.magic && !noMagic) { pct += 0.02 * S.magic; flat += 0.8 * S.magic; }
      if (S.dragnipur) drag = true;
    }
    return { pct: Math.max(-0.5, Math.min(MAX_HERO_PCT, pct)), flat, drag };
  }
  heroFate(h, why) {   // a hero on the losing side of a battle (or hit by an assassin)
    const S = this.H(h);
    const death = this.rng() < (S.hardy ? HERO_DEATH / 2 : HERO_DEATH);
    if (death && S.reborn) { h.atkB += 0.06; h.wound = this.turn + 2; this.note(`${S.name} ginie… i powstaje znów, silniejszy niż przedtem.`, [h.f]); return 'reborn'; }
    if (death && !S.immortal) { this.killHero(h, why); return 'dead'; }
    h.wound = this.turn + 1 + WOUND_TURNS;
    return 'wounded';
  }
  killHero(h, why) {
    if (!this.heroUp(h)) return;
    h.dead = true;
    this.note(`${this.H(h).name} ginie${why ? ' – ' + why : ''}.`, [h.f]);
    this.emit('heroDead', h);
  }

  // ---------------------------------------------------------------- battle math (shared by battles, odds and the AI)
  defMods(i) {
    const k = this.owner[i], P = this.P[i], T = this.T(k);
    let m = (TERRAIN_DEF[P.t] || 1) * 1.25;
    if (P.kind === 'city') m *= 1.3 + (T.cityDef || 0); else if (P.kind === 'town') m *= 1.15 + (T.cityDef || 0) * 0.4;
    if (this.cs[k].capital === i) m *= 1.15;
    if (this.fort[i]) m *= 1 + FORT_DEF * this.fort[i];
    if (this.cs[k].whirl && (P.tag === 'raraku' || P.tg.includes('raraku'))) m *= 1 + (T.whirlwind || 0.4);
    return m;
  }
  defense(i, attackers = []) {
    const k = this.owner[i], dh = this.heroesAt(i, k);
    const noMagic = this.noMagicAt(i, dh.concat(attackers));
    const b = this.heroBonus(dh, 'def', false, noMagic);
    return ((this.troopDef(i, noMagic) + this.militia(i)) * this.quality(k) * (1 + b.pct) + b.flat) * this.defMods(i);
  }
  attack(from, to, n, heroes = [], list = null) {
    const A = this.owner[from], P = this.P[to], T = this.T(A);
    const town = P.kind === 'city' || P.kind === 'town';
    const noMagic = this.noMagicAt(to, heroes.concat(this.heroesAt(to, this.owner[to])));
    const b = this.heroBonus(heroes, 'atk', town, noMagic);
    const L = list || this.share(from, n), cnt = total(L);
    let a = this.troopAtk(A, L, to, noMagic, !this.P[from].nb.includes(to)) * this.quality(A) * (1 + b.pct) + (cnt > 0 ? b.flat : 0);
    if (town && T.munitions) a *= 1 + T.munitions;                // Moranth munitions against walls
    return a;
  }
  winChance(from, to, n, heroes = [], list = null) {
    const r = this.attack(from, to, n, heroes, list) / Math.max(this.defense(to, heroes), 0.01);
    return Math.max(0, Math.min(1, (r - 0.67) / (1.5 - 0.67)));
  }

  // ---------------------------------------------------------------- actions (shared by player and AI)
  recruit(k, i, n, u = -1) {   // u: unit type index, or -1 for the faction's usual mix (the AI)
    const c = this.cs[k], T = this.T(k);
    if (this.owner[i] !== k || n <= 0 || T.noRecruit) return 0;
    if (u >= 0 && (this.U[u].f !== this.F[k].key || this.U[u].c === 'mon')) return 0;
    const cost = u >= 0 ? this.unitCost(k, u) : this.mixCost(k);
    n = Math.min(n, Math.floor(c.gold / cost), Math.floor(c.manpower));
    if (n <= 0) return 0;
    c.gold -= n * cost; c.manpower -= n;
    if (u >= 0) this.addU(i, u, n, true); else this.addList(i, split(c.rmix, n), true);
    return n;
  }
  movable(i) { return Math.max(0, this.army[i] - this.locked[i]); }
  canMove(from, to) {
    const k = this.owner[from];
    if (from === to || !this.adj[from].includes(to)) return false;
    const t = this.owner[to];
    return t === k || this.hostile(k, t);
  }
  move(from, to, n, heroKeys = [], list = null) {   // list: [[unitType, count], ...] to send exactly those troops
    const k = this.owner[from];
    if (list) n = total(list);
    n = Math.max(0, Math.min(n, this.movable(from)));
    const heroes = heroKeys.map(x => this.heroByKey(x)).filter(h => h && h.f === k && h.loc === from && this.canHeroMove(h));
    if (!this.canMove(from, to)) return null;
    const t = this.owner[to];
    if (t === k) {
      if (n <= 0 && !heroes.length) return null;
      const L = n > 0 ? this.takeMove(from, n, list) : [];
      this.addList(to, L, true);
      for (const h of heroes) { h.loc = to; h.moved = this.turn; }
      return { type: 'move', n: total(L), heroes: heroes.map(h => h.key) };
    }
    if (n <= 0) return null;
    return this.battle(from, to, n, heroes, list);
  }
  battle(from, to, n, heroes, list = null) {
    const A = this.owner[from], B = this.owner[to], rng = this.rng;
    const dh = this.heroesAt(to, B);
    const L = this.takeMove(from, n, list);
    n = total(L);
    if (n <= 0) return null;
    const sent = L.map(e => e.slice());
    const att = this.attack(from, to, n, heroes, L) * (0.8 + rng() * 0.4);
    const def = this.defense(to, heroes) * (0.8 + rng() * 0.4);
    const dragA = heroes.some(h => this.H(h).dragnipur && !this.wounded(h)), dragB = dh.some(h => this.H(h).dragnipur && !this.wounded(h));
    const lmA = (this.T(A).lossMul || 1) * (dragB ? 1.3 : 1), lmB = (this.T(B).lossMul || 1) * (dragA ? 1.3 : 1);
    const defUnits = this.army[to], defComp = this.comp(to);
    for (const h of heroes) h.moved = this.turn;
    let res; const fates = [];
    if (att > def) {
      const lossA = Math.max(0, Math.min(n - 1, Math.round(n * 0.35 * def / att * lmA)));
      const lostA = this.cutList(L, lossA);
      const retreat = Math.floor(defUnits * 0.25);
      const back = this.adj[to].filter(j => this.owner[j] === B && j !== to);
      const bj = back.length ? back[Math.floor(rng() * back.length)] : -1;
      let fled = [];
      if (retreat > 0 && bj >= 0) { fled = split(defComp, retreat, defComp); this.addList(bj, fled); }
      for (const h of dh) {
        const f = this.heroFate(h, 'poległ w obronie: ' + this.P[to].n); fates.push([h.key, f]);
        if (this.heroUp(h)) { h.loc = bj >= 0 ? bj : this.refuge(to, B); if (h.loc < 0) this.killHero(h, 'pojmany'); }
      }
      const fm = new Map(fled), lostB = defComp.map(([u, c]) => [u, c - (fm.get(u) || 0)]).filter(([, c]) => c > 0);
      this.clearProv(to);
      this.addList(to, L, true);
      for (const h of heroes) h.loc = to;
      this.conquer(to, A, B);
      res = { type: 'win', lossA, lossB: defUnits - total(fled), lostA, lostB, fled: total(fled) };
    } else {
      const lossA = Math.min(n, Math.round(n * (0.4 + rng() * 0.3) * lmA));
      const lossB = Math.min(defUnits, Math.round(defUnits * 0.35 * att / Math.max(def, 0.01) * lmB));
      const lostA = this.cutList(L, lossA);
      this.addList(from, L, true);   // the survivors fall back, spent for this month
      const lostB = this.removeN(to, lossB);
      for (const h of heroes) fates.push([h.key, this.heroFate(h, 'poległ w ataku na: ' + this.P[to].n)]);
      res = { type: 'loss', lossA, lossB: total(lostB), lostA, lostB };
    }
    Object.assign(res, { from, to, a: A, b: B, n, fates, heroes: heroes.map(h => h.key), sent, defComp, defHeroes: dh.map(h => h.key) });
    const w = this.wars[this.key(A, B)];
    if (w) { w.lost[A] = (w.lost[A] || 0) + res.lossA; w.lost[B] = (w.lost[B] || 0) + res.lossB; }
    this.emit('battle', res);
    return res;
  }
  refuge(i, k) { for (const v of this.bfsOrder(i)) if (v !== i && this.owner[v] === k) return v; return -1; }
  conquer(i, A, B) {
    this.owner[i] = A; this.held[i] = 0;
    if (this.fort[i] > 0) this.fort[i]--;   // the walls suffer in the assault
    const w = this.wars[this.key(A, B)];
    if (w) w.took[A] = (w.took[A] || 0) + 1;
    if (B !== this.WILD && this.cs[B].capital === i) {
      this.cs[B].gold = Math.round(this.cs[B].gold * 0.7);
      this.cs[B].capital = this.pickCapital(B);
      const tag = `${this.turn}|${A}|${B}`;
      if (this._capMsg !== tag) { this._capMsg = tag; this.note(`${this.fname(A)}: zdobyto ${this.P[i].n} – siedzibę władzy wroga (${this.fname(B)})!`, [A, B]); }
    }
    if (this.cs[A].capital < 0) this.cs[A].capital = i;
    if (!this.cs[A].alive) this.cs[A].alive = true;
    if (B !== this.WILD && !this.provincesCount(B)) this.eliminate(B, A);
    this.emit('owner', i);
  }
  eliminate(B, by) {
    const c = this.cs[B]; c.alive = false; c.capital = -1;
    for (const e of this.enemiesOf(B)) delete this.wars[this.key(B, e)];
    for (let k = 0; k < this.K; k++) this.cs[k].allies = this.cs[k].allies.filter(x => x !== B);
    c.allies = [];
    for (const h of this.heroesOf(B)) { h.dead = true; }
    this.note(`${this.fname(B)} przestaje istnieć – pokonane przez: ${this.fname(by)}.`, [B, by]);
    this.emit('eliminated', { f: B, by });
  }

  // ---------------------------------------------------------------- magic
  mageOk(h) { return this.heroUp(h) && !this.wounded(h) && (this.H(h).magic || 0) > 0; }
  spellBlocked(h) {
    if (!this.mageOk(h)) return 'Mag jest ranny lub niedostępny.';
    if (h.cast === this.turn) return 'Ten mag rzucił już czar w tym miesiącu.';
    if (this.noMagicAt(h.loc, this.heroesAt(h.loc).filter(x => x !== h))) return 'Otataral tłumi tu magię.';
    return null;
  }
  spellTargets(h, sp) {
    const k = h.f;
    if (sp === 'heal') return [h.loc];
    if (sp === 'strike') {
      const d = this.dist(h.loc, SPELLS.strike.range);
      return [...d.keys()].filter(j => j !== h.loc && this.army[j] > 0 && this.owner[j] !== this.WILD && this.atWar(k, this.owner[j]) && !this.noMagicAt(j, this.heroesAt(j)));
    }
    if (sp === 'travel') {
      const d = this.dist(h.loc, SPELLS.travel.range);
      return [...d.keys()].filter(j => j !== h.loc && this.owner[j] === k && !this.noMagicAt(j, this.heroesAt(j)));
    }
    return [];
  }
  cast(h, sp, target, opts = {}) {
    const S = SPELLS[sp], k = h.f, c = this.cs[k], H = this.H(h);
    if (this.spellBlocked(h) || c.moc < S.cost || !this.spellTargets(h, sp).includes(target)) return null;
    c.moc -= S.cost; h.cast = this.turn;
    const res = { sp, h: h.key, target };
    if (sp === 'strike') {
      const kill = Math.min(Math.floor(this.army[target] * 0.5), Math.round(2 + 0.9 * H.magic));
      res.lost = this.removeN(target, kill); res.kill = total(res.lost);
      this.note(`${H.name} uderza mocą groty w ${this.P[target].n}: ginie ${kill} oddz. (${this.fname(this.owner[target])}).`, [k, this.owner[target]]);
    } else if (sp === 'travel') {
      const n = Math.min(this.movable(h.loc), opts.n !== undefined ? opts.n : 8 + 2 * H.magic, 8 + 2 * H.magic);
      const others = (opts.heroes || []).map(x => this.heroByKey(x)).filter(x => x && x.f === k && x.loc === h.loc && x !== h && this.canHeroMove(x));
      const L = this.takeMove(h.loc, n, null);
      this.addList(target, L, true);
      for (const x of [h, ...others]) { x.loc = target; x.moved = this.turn; }
      res.n = total(L);
    } else if (sp === 'heal') {
      const healed = this.heroesAt(target, k).filter(x => this.wounded(x));
      for (const x of healed) x.wound = 0;
      const add = Math.round(2 + 0.6 * H.magic);
      this.addMix(target, k, add, true);
      res.add = add; res.healed = healed.map(x => x.key);
    }
    this.emit('spell', res);
    return res;
  }

  // ---------------------------------------------------------------- assassins
  assassinReady(h) { return this.heroUp(h) && !this.wounded(h) && this.H(h).type === 'assassin' && h.cd <= this.turn; }
  assassinTargets(h) {
    const d = this.dist(h.loc, 2);
    return this.heroes.filter(t => this.heroUp(t) && t.f !== h.f && this.atWar(h.f, t.f) && d.has(t.loc));
  }
  assassinChance(h, t) {
    const T = this.H(t);
    let c = (this.H(h).skill || 0.3) + 0.15;
    if (T.type === 'assassin') c -= 0.25;
    if (T.type === 'ascendant') c -= 0.3;
    if (T.immortal) c -= 0.1;
    if (this.P[t.loc].kind === 'city') c -= 0.05;
    return Math.max(0.05, Math.min(0.85, c));
  }
  assassinate(h, t) {
    if (!this.assassinReady(h) || !this.assassinTargets(h).includes(t)) return null;
    h.cd = this.turn + 4;
    const A = this.H(h), T = this.H(t), ok = this.rng() < this.assassinChance(h, t);
    const res = { h: h.key, t: t.key, ok };
    if (ok) {
      if (T.immortal || T.type === 'ascendant') { t.wound = this.turn + 5; res.fate = 'wounded'; this.note(`${A.name} rani w zamachu: ${T.name}.`, [h.f, t.f]); }
      else { res.fate = 'dead'; this.killHero(t, `zamach: ${A.name}`); }
    } else {
      const r = this.rng();
      if (r < 0.12 && !A.immortal) { res.self = 'dead'; this.killHero(h, `nieudany zamach na: ${T.name}`); }
      else if (r < 0.45) { res.self = 'wounded'; h.wound = this.turn + 1 + WOUND_TURNS; }
      this.note(`Zamach na: ${T.name} nie powiódł się.`, [h.f, t.f]);
    }
    this.emit('assassin', res);
    return res;
  }

  // ---------------------------------------------------------------- diplomacy
  startWar(a, b) {
    if (a === b || this.atWar(a, b)) return;
    this.wars[this.key(a, b)] = { start: this.turn, took: {}, lost: {}, att: a };
    this.cs[a].allies = this.cs[a].allies.filter(x => x !== b); this.cs[b].allies = this.cs[b].allies.filter(x => x !== a);
  }
  monsterWars(k) {
    for (let o = 0; o < this.K; o++) if (o !== k && o !== this.WILD && o !== this.INACTIVE && this.cs[o].alive) { this.startWar(k, o); this.setRelation(k, o, -100); }
  }
  canDeclareWar(a, b) {
    return a !== b && !this.atWar(a, b) && this.cs[a].alive && this.cs[b].alive && b !== this.WILD && b !== this.INACTIVE && this.truceLeft(a, b) === 0;
  }
  declareWar(a, b, silent = false) {
    if (!this.canDeclareWar(a, b)) return false;
    if (this.allied(a, b)) this.breakAlliance(a, b);
    this.startWar(a, b);
    this.addRelation(a, b, -60);
    this.note(`${this.fname(a)} wypowiada wojnę: ${this.fname(b)}.`, [a, b]);
    if (!silent) for (const al of this.cs[b].allies.slice()) {
      if (al === a || this.allied(al, a) || this.atWar(al, a)) continue;
      if (al === this.player) { this.emit('allyCall', { ally: b, attacker: a }); continue; }
      if (this.relation(al, b) > -10) {
        this.startWar(al, a); this.addRelation(al, a, -40);
        this.note(`${this.fname(al)} dotrzymuje sojuszu i staje do wojny przeciw: ${this.fname(a)}.`, [al, a]);
      }
    }
    for (const al of this.cs[b].allies) this.addRelation(al, a, -15);
    this.emit('war', { a, b });
    return true;
  }
  joinWar(k, enemy) {
    if (this.atWar(k, enemy)) return;
    this.startWar(k, enemy); this.addRelation(k, enemy, -40);
    this.note(`${this.fname(k)} przystępuje do wojny przeciw: ${this.fname(enemy)}.`, [k, enemy]);
  }
  warScore(a, b) { const w = this.wars[this.key(a, b)]; if (!w) return 0; return (w.took[a] || 0) - (w.took[b] || 0); }
  peaceImpossible(a, b) { return this.isSworn(a, b) || (this.chWars[this.key(a, b)] && this.turn < 20) || this.cs[a].monster || this.cs[b].monster || this.goalAgainst(a, b) || this.goalAgainst(b, a); }
  goalAgainst(a, b) {   // does a's chapter goal require fighting b to the end?
    if (a === this.player) return false;
    const g = this.ch.goals[this.F[a].key]; if (!g) return false;
    if (g.type === 'destroy') return this.fidx[g.faction] === b;
    if (g.type === 'kill') { const h = this.heroByKey(g.hero); return !!h && h.f === b && this.heroUp(h); }
    return false;
  }
  makePeace(a, b) {
    const key = this.key(a, b); if (!this.wars[key] || this.peaceImpossible(a, b)) return false;
    delete this.wars[key];
    this.cs[a].truce[b] = this.turn + 15; this.cs[b].truce[a] = this.turn + 15;
    this.addRelation(a, b, 20);
    this.note(`Pokój: ${this.fname(a)} i ${this.fname(b)}.`, [a, b]);
    this.emit('peace', { a, b });
    return true;
  }
  acceptsPeace(b, a) {
    const w = this.wars[this.key(a, b)]; if (!w || this.peaceImpossible(a, b)) return false;
    const s = this.warScore(b, a), dur = this.turn - w.start;
    const pa = this.power(a), pb = this.power(b);
    const lost = w.lost[b] || 0, armyB = Math.max(1, pb / Math.max(this.quality(b), 0.1));
    const exhaustion = lost / (armyB + lost);
    if (s <= -2) return true;
    if (s <= 0 && pb < pa * 0.7) return true;
    if (exhaustion > 0.5 && s <= 1) return true;
    const goal = Math.max(2, Math.round(this.provincesCount(a) * 0.25));
    if (s >= goal && dur >= 3) return this.rng() < 0.6;
    if (dur > 12 && s <= 1) return this.rng() < 0.35;
    if (dur > 20) return this.rng() < 0.6;
    return false;
  }
  acceptsAlliance(b, a) {
    if (this.atWar(a, b) || this.allied(a, b) || this.cs[a].monster || this.cs[b].monster || this.passive(b)) return false;
    const r = this.relation(a, b);
    const common = this.enemiesOf(a).some(e => e !== this.WILD && this.enemiesOf(b).includes(e));
    return r >= 35 || (r >= 10 && common) || (r >= 20 && this.power(a) > this.power(b) * 1.5);
  }
  formAlliance(a, b, silent = false) {
    if (this.allied(a, b)) return;
    if (this.atWar(a, b)) delete this.wars[this.key(a, b)];
    this.cs[a].allies.push(b); this.cs[b].allies.push(a); this.addRelation(a, b, 15);
    if (!silent) this.note(`Sojusz: ${this.fname(a)} i ${this.fname(b)}.`, [a, b]);
  }
  breakAlliance(a, b) {
    if (!this.allied(a, b)) return;
    this.cs[a].allies = this.cs[a].allies.filter(x => x !== b); this.cs[b].allies = this.cs[b].allies.filter(x => x !== a);
    this.addRelation(a, b, -30);
    this.note(`${this.fname(a)} zrywa sojusz: ${this.fname(b)}.`, [a, b]);
  }
  gift(a, b, amount) {
    const c = this.cs[a]; amount = Math.min(amount, Math.floor(c.gold)); if (amount <= 0) return 0;
    c.gold -= amount; this.cs[b].gold += amount;
    const ref = Math.max(this.economy(b).income, 1);
    this.addRelation(a, b, Math.min(25, Math.round(30 * amount / (ref * 3))));
    return amount;
  }

  // ---------------------------------------------------------------- turn end
  endTurnEconomy() {
    for (let k = 0; k < this.K; k++) {
      const c = this.cs[k]; if (!c.alive || k === this.INACTIVE) continue;
      const e = this.economy(k);
      c.gold += e.net;
      c.manpower = Math.min(e.mpCap, c.manpower + e.mpRegen);
      c.moc = Math.min(MOC_CAP, c.moc + e.mocRegen);
      if (c.gold < 0) {
        const desert = Math.ceil(-c.gold / COST.upkeep / 6);
        this.shrinkArmy(k, desert); c.gold = Math.min(0, c.gold * 0.5);
        if (k === this.player) this.note('Brak złota na żołd – część oddziałów zdezerterowała!', [k]);
      }
      c.buffs = c.buffs.filter(b => b.until > this.turn + 1);
    }
    for (let i = 0; i < this.N; i++) { this.locked[i] = 0; if (this.held[i] < 999) this.held[i]++; }
    this.lockT.fill(0);
    for (let k = 0; k < this.K; k++) for (const o in this.cs[k].relations) {
      const r = this.cs[k].relations[o]; if (r > 0) this.cs[k].relations[o] = r - 0.25; else if (r < 0) this.cs[k].relations[o] = Math.min(0, r + 0.3);
    }
    this.turn++;
  }
  shrinkArmy(k, n) {
    const provs = this.provincesOf(k).filter(i => this.army[i] > 0).sort((a, b) => this.army[b] - this.army[a]);
    for (const i of provs) { if (n <= 0) break; const d = Math.min(n, Math.ceil(this.army[i] * 0.3)); this.removeN(i, d, false); n -= d; }
  }

  // ---------------------------------------------------------------- chapter events
  runEvents() {
    const out = [], fx = this.fidx;
    (this.ch.events || []).forEach((e, idx) => {
      if (this.fired[idx] || this.month() < e.turn) return;
      this.fired[idx] = 1;
      const f = e.f ? fx[e.f] : -1;
      let ok = true;
      switch (e.type) {
        case 'war': {
          const a = fx[e.a], b = fx[e.b];
          if (e.aiOnly && (a === this.player || b === this.player)) { ok = false; break; }
          ok = this.declareWar(a, b);
          break;
        }
        case 'spawn': ok = this.spawn(e); break;
        case 'whirlwind': ok = this.cs[f].alive; if (ok) this.cs[f].whirl = true; break;
        case 'reinforce': {
          ok = this.cs[f].alive; if (!ok) break;
          let at = this.placeProv(e.place); if (at < 0 || this.owner[at] !== f) at = this.cs[f].capital;
          if (e.u && this.uidx[e.u] !== undefined) this.addU(at, this.uidx[e.u], e.units); else this.addMix(at, f, e.units);
          this.cs[f].sub = (this.cs[f].sub || 0) + Math.round(e.units * COST.upkeep * (this.T(f).upkeepMul || 1) * 0.8 * 10) / 10;   // reinforcements come with their own supplies
          if (e.hero) this.addHero(e.hero, this.P[at].n, e.f);
          break;
        }
        case 'betray': {
          ok = this.cs[f].alive; if (!ok) break;
          for (const v of e.vs.map(x => fx[x])) { if (!this.cs[v].alive) continue; if (this.allied(f, v)) this.breakAlliance(f, v); this.cs[f].truce[v] = 0; this.cs[v].truce[f] = 0; this.startWar(f, v); this.setRelation(f, v, -80); }
          if (e.ally && this.cs[fx[e.ally]].alive) this.formAlliance(f, fx[e.ally], true);
          break;
        }
        case 'buff': ok = this.cs[f].alive; if (ok) this.cs[f].qb += e.quality; break;
        case 'plague': {
          for (let i = 0; i < this.N; i++) if (this.P[i].k === e.continent && this.army[i] > 0) this.removeN(i, Math.round(this.army[i] * e.loss), false);
          if (e.kill) { const h = this.heroByKey(e.kill); if (this.heroUp(h)) { h.dead = true; this.emit('heroDead', h); } }
          break;
        }
        case 'econ': ok = this.cs[f].alive; if (ok) { this.cs[f].gold = Math.min(this.cs[f].gold, e.gold); this.cs[f].buffs.push({ until: this.turn + e.turns, inc: e.mul }); } break;
        case 'heroLeave': { const h = this.heroByKey(e.hero); ok = this.heroUp(h); if (ok) { h.gone = true; if (f >= 0) this.cs[f].qb += e.quality || 0; } break; }
        case 'heroDie': { const h = this.heroByKey(e.hero); ok = this.heroUp(h); if (ok) { h.dead = true; this.emit('heroDead', h); } break; }
      }
      if (ok) { out.push({ kind: 'event', text: e.text, f: f >= 0 ? f : undefined, type: e.type }); this.note(e.text, f >= 0 ? [f, this.player] : [this.player], true); }
    });
    return out;
  }
  spawn(e) {
    const f = this.fidx[e.f], root = this.placeProv(e.place); if (root < 0 || !this.active[root]) return false;
    const friends = new Set((e.allies || []).map(x => this.fidx[x]));
    const picks = [];
    for (const v of this.bfsOrder(root)) {
      if (picks.length >= (e.n || 1)) break;
      if (friends.has(this.owner[v]) && this.owner[v] !== f) continue;
      if (v !== root && this.owner[v] !== this.WILD && this.cs[this.owner[v]].capital === v) continue;
      picks.push(v);
    }
    if (!picks.length) return false;
    const c = this.cs[f];
    c.alive = true; c.monster = !!(this.F[f].monster || e.monster);
    for (const v of picks) {
      const B = this.owner[v];
      for (const h of this.heroesAt(v, B)) { h.loc = this.refuge(v, B); if (h.loc < 0) h.dead = true; }
      this.owner[v] = f; this.held[v] = 0; this.clearProv(v); this.fort[v] = 0;
      if (B !== this.WILD && B !== f) { if (this.cs[B].capital === v) this.cs[B].capital = this.pickCapital(B); if (!this.provincesCount(B)) this.eliminate(B, f); }
    }
    this.addMix(picks[0], f, Math.round(e.units * (picks.length > 1 ? 0.7 : 1)));
    for (let j = 1; j < picks.length; j++) this.addMix(picks[j], f, Math.round(e.units * 0.3 / (picks.length - 1)));
    c.capital = picks[0];
    if (e.hero) this.addHero(e.hero, this.P[picks[0]].n, e.f);
    if (c.monster) this.monsterWars(f);
    for (const a of friends) if (this.cs[a].alive) this.formAlliance(f, a, true);
    for (const w of (e.wars || []).map(x => this.fidx[x])) if (this.cs[w].alive) this.startWar(f, w);
    this.emit('owner', picks[0]);
    return true;
  }

  // ---------------------------------------------------------------- the Deck of Dragons
  drawCard() {
    if (this.month() % 5 !== 0) return null;
    const rng = this.rng, card = CARDS[Math.floor(rng() * CARDS.length)];
    const pool = [];
    for (let k = 0; k < this.K; k++) if (this.cs[k].alive && !this.passive(k) && !this.cs[k].monster && k !== this.player) pool.push(k);
    const f = (rng() < 0.4 || !pool.length) && this.cs[this.player].alive ? this.player : pool[Math.floor(rng() * pool.length)];
    if (f === undefined) return null;
    const c = this.cs[f], e = this.economy(f);
    let out = '';
    const big = this.provincesOf(f).filter(i => this.army[i] > 0).sort((a, b) => this.army[b] - this.army[a]);
    switch (card.effect) {
      case 'darkness': c.buffs.push({ until: this.turn + 3, q: 0.15 }); out = 'Armie zyskują +15% siły przez 3 miesiące.'; break;
      case 'heal': {
        const hs = this.heroesOf(f).filter(h => this.wounded(h)); hs.forEach(h => { h.wound = 0; });
        const add = Math.max(2, Math.round(e.units * 0.08)); if (c.capital >= 0) this.addMix(c.capital, f, add);
        out = `${hs.length ? 'Ranni bohaterowie wracają do zdrowia. ' : ''}W stolicy staje ${add} nowych oddz.`; break;
      }
      case 'plague': { let lost = 0; for (const i of big.slice(0, 3)) { const d = Math.round(this.army[i] * 0.12); this.removeN(i, d, false); lost += d; } out = `Zaraza zabiera ${lost} oddz.`; break; }
      case 'scheme': {
        if (c.allies.length) { const o = c.allies[Math.floor(rng() * c.allies.length)]; this.breakAlliance(f, o); out = `Sojusz z: ${this.fname(o)} rozpada się.`; }
        else { const nb = [...this.countryNeighbours()[f]].filter(o => o !== this.WILD && o !== this.INACTIVE); if (nb.length) { const o = nb[Math.floor(rng() * nb.length)]; this.addRelation(f, o, -30); out = `Stosunki z: ${this.fname(o)} gwałtownie się psują.`; } else out = 'Intryga nie znajduje ofiary.'; }
        break;
      }
      case 'assassinate': {
        const hs = this.heroesOf(f).filter(h => !this.wounded(h));
        if (hs.length) { const h = hs[Math.floor(rng() * hs.length)]; h.wound = this.turn + 5; out = `${this.H(h).name} zostaje ciężko ranny.`; } else out = 'Nóż trafia w pustkę.';
        break;
      }
      case 'hounds': { let lost = 0; for (const i of big.slice(0, 2)) { const d = Math.min(this.army[i], 6); this.removeN(i, d); lost += d; } out = `Ogary rozszarpują ${lost} oddz.`; break; }
      case 'luck': if (rng() < 0.5) { const g = Math.round(e.income * 4 + 10); c.gold += g; out = `Szczęście: skarbiec rośnie o ${g} złota.`; } else { const g = Math.round(Math.max(0, c.gold) * 0.5); c.gold -= g; out = `Pech: przepada ${g} złota.`; } break;
      case 'earth': if (rng() < 0.6) { c.buffs.push({ until: this.turn + 4, inc: 1.3 }); out = 'Ziemia rodzi obficie: +30% dochodu przez 4 miesiące.'; } else { c.buffs.push({ until: this.turn + 4, inc: 0.8 }); out = 'Ziemia drży: −20% dochodu przez 4 miesiące.'; } break;
      case 'throne': { for (let i = 0; i < this.N; i++) if (this.owner[i] === f && this.held[i] < 24) this.held[i] = 24; c.manpower = Math.min(e.mpCap, c.manpower + 10); out = 'Zdobyte ziemie przyjmują nową władzę; przybywa poborowych.'; break; }
      case 'crown': { const g = Math.round(e.income * 3 + 15); c.gold += g; out = `Skarbiec rośnie o ${g} złota.`; break; }
      case 'sceptre': c.buffs.push({ until: this.turn + 4, rc: 0.7 }); out = 'Rekrutacja tańsza o 30% przez 4 miesiące.'; break;
      case 'orb': c.moc = Math.min(MOC_CAP, c.moc + 10); out = 'Magowie zyskują 10 punktów Mocy.'; break;
    }
    const r = { kind: 'card', card, f, out };
    this.note(`Talia Smoków: ${card.name} – ${this.fname(f)}. ${out}`, [f], true);
    return r;
  }

  // ---------------------------------------------------------------- goals
  graceFor(k, target) { return target === this.player && k !== this.player && this.turn < (DIFF[this.diff] || DIFF[1]).grace; }
  goalOf(k) { return this.ch.goals[this.F[k].key]; }
  goalStatus(k = this.player) {
    const g = this.goalOf(k); if (!g) return { state: null, lines: [] };
    if (!this.cs[k].alive) return { state: 'lose', lines: [{ text: 'Twoja frakcja upadła', ok: false }] };
    const own = p => this.owner[this.placeProv(p)];
    const lines = []; let state = null;
    if (g.type === 'hold') {
      for (const p of g.places) lines.push({ text: p, ok: own(p) === k });
      if (lines.every(l => l.ok)) state = 'win';
    } else if (g.type === 'survive') {
      const allowed = [k]; if (g.keepFaction) allowed.push(this.fidx[g.keepFaction]);
      for (const p of g.places) lines.push({ text: p, ok: allowed.includes(own(p)) });
      lines.push({ text: `Miesiąc ${Math.min(this.month(), g.until)} z ${g.until}`, ok: this.month() > g.until });
      if (lines.slice(0, -1).some(l => !l.ok)) state = 'lose';
      else if (this.month() > g.until) state = 'win';
    } else if (g.type === 'reach') {
      const h = this.heroByKey(g.hero), at = this.placeProv(g.place);
      const alive = this.heroUp(h);
      lines.push({ text: `${HEROES[g.hero].name} żyje`, ok: alive });
      lines.push({ text: `${HEROES[g.hero].name} w: ${g.place}`, ok: alive && h.loc === at && this.owner[at] === k });
      for (const p of g.keep || []) lines.push({ text: `${p} w Twoich rękach`, ok: own(p) === k });
      if (!alive) state = 'lose'; else if (lines.every(l => l.ok)) state = 'win';
    } else if (g.type === 'kill') {
      const h = this.heroByKey(g.hero);
      const dead = !h || h.dead;
      lines.push({ text: `${HEROES[g.hero].name} nie żyje`, ok: dead });
      if (dead) state = 'win';
    } else if (g.type === 'destroy') {
      const f = this.fidx[g.faction];
      lines.push({ text: `${this.fname(f)} pokonane`, ok: !this.cs[f].alive });
      if (!this.cs[f].alive) state = 'win';
    }
    return { state, lines };
  }
  aiGoalProvinces(k) {
    const g = this.goalOf(k); const s = new Set(); if (!g) return s;
    for (const p of (g.places || []).concat(g.place ? [g.place] : [])) { const i = this.placeProv(p); if (i >= 0) s.add(i); }
    if (g.type === 'kill') { const h = this.heroByKey(g.hero); if (this.heroUp(h)) s.add(h.loc); }
    return s;
  }

  // ---------------------------------------------------------------- messages / events
  note(text, who = [], important = false) { this.log.push({ turn: this.turn, text, who }); if (this.log.length > 300) this.log.shift(); this.emit('note', { text, who, important }); }
  on(f) { this.listeners.push(f); }
  emit(t, d) { for (const f of this.listeners) f(t, d); }

  // ---------------------------------------------------------------- save / load
  save() {
    const ut = [];
    for (let x = 0; x < this.ut.length; x++) if (this.ut[x]) ut.push([Math.floor(x / UT), UKEYS[x % UT], this.ut[x]]);
    return JSON.stringify({ v: 1, ch: this.chId, seed: this.seed, turn: this.turn, player: this.F[this.player].key, diff: this.diff, owner: Array.from(this.owner),
      army: Array.from(this.army), ut, fort: Array.from(this.fort), held: Array.from(this.held), cs: this.cs, wars: this.wars, heroes: this.heroes, fired: this.fired,
      log: this.log.slice(-80), rs: Math.floor(this.rng() * 1e9) });
  }
  load(str) {
    const s = JSON.parse(str); if (s.v !== 1 || s.owner.length !== this.N || !this.chapter(s.ch)) return false;
    const ch = this.chapter(s.ch);
    this.ch = ch; this.chId = ch.id; this.seed = s.seed; this.rng = mulberry32(s.rs || s.seed); this.turn = s.turn; this.player = this.fidx[s.player];
    this.diff = s.diff === undefined ? 1 : s.diff; this.dOn = true;
    this.active = Uint8Array.from(this.P.map(p => ch.focus.includes(p.k) ? 1 : 0));
    this.adj = this.fullAdj.map((l, i) => this.active[i] ? l.filter(j => this.active[j]) : []);
    this.owner = Int16Array.from(s.owner); this.held = Int16Array.from(s.held);
    this.locked = new Int32Array(this.N); this.cs = s.cs; this.wars = s.wars; this.heroes = s.heroes; this.fired = s.fired || {}; this.log = s.log || [];
    this.setupMixes();
    this.army = new Int32Array(this.N); this.ut = new Int32Array(this.N * UT); this.lockT = new Int32Array(this.N * UT);
    this.fort = s.fort ? Uint8Array.from(s.fort) : new Uint8Array(this.N); this.fortT = new Int16Array(this.N).fill(-1);
    if (s.ut) { for (const [i, id, c] of s.ut) { const u = this.uidx[id]; if (u !== undefined) this.addU(i, u, c); else this.addMix(i, this.owner[i], c); } }
    else s.army.forEach((c, i) => { if (c > 0) this.addMix(i, this.owner[i], c); });
    this.sworn = {}; for (const [a, b] of ch.sworn || []) this.sworn[this.key(this.fidx[a], this.fidx[b])] = 1;
    this.chWars = {}; for (const [a, b] of ch.wars || []) this.chWars[this.key(this.fidx[a], this.fidx[b])] = 1;
    this.result = null; this.offers = [];
    this.emit('start'); return true;
  }
}
