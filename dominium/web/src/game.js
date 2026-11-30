// Dominium game rules: turns (months), economy, manpower, armies, battles, conquest, wars, truces, alliances, relations.
export const MONTHS = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];
export const START_YEAR = 2026;
export const COST = { recruit: 30, upkeep: 1.5, taxShare: 0.025 };

function rnd(rng) { return rng(); }
export function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

export class Game {
  constructor(data, seed = Date.now() % 1e9) {
    this.D = data; this.P = data.provinces; this.C = data.countries;
    this.N = this.P.length; this.K = this.C.length;
    this.seed = seed; this.rng = mulberry32(seed);
    // neighbour lists (land + sea) as arrays
    this.adj = this.P.map(p => p.nb.concat(p.sea));
    this.coreOf = Int16Array.from(this.P.map(p => p.c));
    this.log = []; this.listeners = [];
  }

  // ---------------------------------------------------------------- new game
  newGame(playerIdx) {
    const N = this.N, K = this.K;
    this.turn = 0; this.player = playerIdx;
    this.owner = Int16Array.from(this.P.map(p => p.c));
    this.army = new Int32Array(N); this.locked = new Int32Array(N);
    this.held = new Int16Array(N);              // turns under current owner (integration of conquests)
    for (let i = 0; i < N; i++) this.held[i] = 999;
    this.cs = this.C.map((c, k) => {
      const income = c.gdp * COST.taxShare / 12;
      const q = this.qualityOf(c);
      return {
        gold: Math.round(income * 4 + 40), manpower: Math.round(this.mpCap(c.pop) * 0.5), alive: true,
        capital: c.capital, quality: q, aggr: 0.4 + this.rng() * 0.9, relations: {}, allies: [], truce: {},
      };
    });
    this.wars = {};          // key "a|b" (a<b) -> {start, took: {a: n, b: n}}
    // starting armies, spread by population with a capital bias
    for (let k = 0; k < K; k++) {
      const c = this.C[k], provs = this.provincesOf(k);
      const income = c.gdp * COST.taxShare / 12;
      let units = Math.round(Math.min(4 * Math.pow(c.pop / 1e6, 0.85), income / COST.upkeep * 0.55)) + 2;
      const w = provs.map(i => Math.sqrt(this.P[i].p + 1) * (i === c.capital ? 3 : 1));
      const tot = w.reduce((a, b) => a + b, 0);
      let left = units;
      provs.forEach((i, j) => { const u = Math.floor(units * w[j] / tot); this.army[i] = u; left -= u; });
      this.army[c.capital] += left;
    }
    // neighbour relations: mild random spread
    const cadj = this.countryNeighbours();
    for (let k = 0; k < K; k++) for (const o of cadj[k]) {
      if (this.cs[k].relations[o] === undefined) {
        const v = Math.round((this.rng() - 0.45) * 40);
        this.cs[k].relations[o] = v; this.cs[o].relations[k] = v;
      }
    }
    this.log = [];
    this.emit('start');
  }

  // ---------------------------------------------------------------- queries
  qualityOf(c) { const pc = c.gdp * 1e6 / Math.max(c.pop, 1); return 0.75 + 0.5 * Math.min(1, Math.max(0, (Math.log10(Math.max(pc, 1)) - 3) / 1.8)); }
  mpCap(pop) { return pop / 1e6 * 12 + 6; }
  provincesOf(k) { const r = []; for (let i = 0; i < this.N; i++) if (this.owner[i] === k) r.push(i); return r; }
  date() { return `${MONTHS[this.turn % 12]} ${START_YEAR + Math.floor(this.turn / 12)}`; }
  key(a, b) { return a < b ? `${a}|${b}` : `${b}|${a}`; }
  atWar(a, b) { return !!this.wars[this.key(a, b)]; }
  enemiesOf(k) { const r = []; for (const key in this.wars) { const [a, b] = key.split('|').map(Number); if (a === k) r.push(b); else if (b === k) r.push(a); } return r; }
  allied(a, b) { return this.cs[a].allies.includes(b); }
  relation(a, b) { return this.cs[a].relations[b] || 0; }
  addRelation(a, b, v) { const r = Math.max(-100, Math.min(100, this.relation(a, b) + v)); this.cs[a].relations[b] = r; this.cs[b].relations[a] = r; }
  truceLeft(a, b) { return Math.max(0, (this.cs[a].truce[b] || 0) - this.turn); }
  militia(i) { return 1 + this.P[i].p / 1e6 * 0.6; }
  provIncome(i) {
    const k = this.owner[i], core = this.coreOf[i] === k;
    const integ = core ? 1 : Math.min(1, 0.35 + this.held[i] / 36);
    return this.P[i].g * COST.taxShare / 12 * integ;
  }
  economy(k) {
    let inc = 0, mp = 0, units = 0, provs = 0, pop = 0;
    for (let i = 0; i < this.N; i++) if (this.owner[i] === k) {
      inc += this.provIncome(i); mp += this.P[i].p; units += this.army[i]; provs++; pop += this.P[i].p;
    }
    const upkeep = units * COST.upkeep;
    return { income: inc, upkeep, net: inc - upkeep, mpRegen: mp / 1e6 * 0.6, mpCap: this.mpCap(mp), units, provs, pop };
  }
  countryNeighbours() {
    const s = Array.from({ length: this.K }, () => new Set());
    for (let i = 0; i < this.N; i++) { const a = this.owner ? this.owner[i] : this.P[i].c; for (const j of this.adj[i]) { const b = this.owner ? this.owner[j] : this.P[j].c; if (a !== b) s[a].add(b); } }
    return s;
  }
  borders(a, b) { for (let i = 0; i < this.N; i++) if (this.owner[i] === a) for (const j of this.adj[i]) if (this.owner[j] === b) return true; return false; }
  power(k) { if (this._pow) return this._pow[k]; const e = this.economy(k); return e.units * this.cs[k].quality; }
  cachePower() {
    const u = new Float64Array(this.K);
    for (let i = 0; i < this.N; i++) u[this.owner[i]] += this.army[i];
    for (let k = 0; k < this.K; k++) u[k] *= this.cs[k].quality;
    this._pow = u;
  }
  defense(i) {
    const k = this.owner[i];
    let d = (this.army[i] + this.militia(i)) * this.cs[k].quality * 1.25;
    if (this.cs[k].capital === i) d *= 1.3;
    return d;
  }
  winChance(units, from, to) {   // rough odds for the UI
    const a = units * this.cs[this.owner[from]].quality, d = this.defense(to);
    const r = a / Math.max(d, 0.01);
    return Math.max(0, Math.min(1, (r - 0.67) / (1.5 - 0.67)));
  }

  // ---------------------------------------------------------------- actions (shared by player and AI)
  recruit(k, i, n) {
    const c = this.cs[k];
    if (this.owner[i] !== k || n <= 0) return 0;
    n = Math.min(n, Math.floor(c.gold / COST.recruit), Math.floor(c.manpower));
    if (n <= 0) return 0;
    c.gold -= n * COST.recruit; c.manpower -= n; this.army[i] += n; this.locked[i] += n;
    return n;
  }
  movable(i) { return Math.max(0, this.army[i] - this.locked[i]); }
  canMove(from, to) {
    const k = this.owner[from];
    if (!this.adj[from].includes(to)) return false;
    const t = this.owner[to];
    return t === k || this.atWar(k, t);
  }
  move(from, to, n) {
    const k = this.owner[from];
    n = Math.min(n, this.movable(from));
    if (n <= 0 || !this.canMove(from, to)) return null;
    const t = this.owner[to];
    if (t === k) { this.army[from] -= n; this.army[to] += n; this.locked[to] += n; return { type: 'move' }; }
    return this.battle(from, to, n);
  }
  battle(from, to, n) {
    const A = this.owner[from], B = this.owner[to], rng = this.rng;
    const att = n * this.cs[A].quality * (0.8 + rng() * 0.4);
    const def = this.defense(to) * (0.8 + rng() * 0.4);
    const defUnits = this.army[to];
    this.army[from] -= n;
    let res;
    if (att > def) {
      const lossA = Math.min(n - 1, Math.round(n * 0.35 * def / att));
      // part of the defenders retreat to a neighbouring own province
      const retreat = Math.floor(defUnits * 0.25);
      const back = this.adj[to].filter(j => this.owner[j] === B && j !== to);
      if (retreat > 0 && back.length) { const j = back[Math.floor(rng() * back.length)]; this.army[j] += retreat; }
      this.army[to] = n - lossA; this.locked[to] = this.army[to];
      this.conquer(to, A, B);
      res = { type: 'win', lossA, lossB: defUnits - (back.length ? retreat : 0) };
    } else {
      const lossA = Math.round(n * (0.4 + rng() * 0.3));
      const lossB = Math.min(defUnits, Math.round(defUnits * 0.35 * att / Math.max(def, 0.01)));
      this.army[from] += n - lossA; this.army[to] -= lossB;
      res = { type: 'loss', lossA, lossB };
    }
    res.from = from; res.to = to; res.a = A; res.b = B;
    const w = this.wars[this.key(A, B)];
    if (w) { w.lost = w.lost || {}; w.lost[A] = (w.lost[A] || 0) + res.lossA; w.lost[B] = (w.lost[B] || 0) + res.lossB; }
    this.emit('battle', res);
    return res;
  }
  conquer(i, A, B) {
    this.owner[i] = A; this.held[i] = 0;
    const w = this.wars[this.key(A, B)];
    if (w) w.took[A] = (w.took[A] || 0) + 1;
    if (this.cs[B].capital === i) {
      const rest = this.provincesOf(B);
      this.cs[B].gold = Math.round(this.cs[B].gold * 0.7);
      if (rest.length) {
        let best = rest[0]; for (const r of rest) if (this.P[r].p > this.P[best].p) best = r;
        this.cs[B].capital = best;
      }
      const tag = `${this.turn}|${A}|${B}`;
      if (this._capMsg !== tag) { this._capMsg = tag; this.note(`${this.C[A].name} zdobywa stolicę państwa ${this.C[B].name}!`, [A, B]); }
    }
    if (this.coreOf[i] === A && this.cs[A].capital < 0) this.cs[A].capital = i;
    if (!this.provincesOf(B).length) this.eliminate(B, A);
    this.emit('owner', i);
  }
  eliminate(B, by) {
    const c = this.cs[B]; c.alive = false; c.capital = -1;
    for (const e of this.enemiesOf(B)) delete this.wars[this.key(B, e)];
    for (let k = 0; k < this.K; k++) this.cs[k].allies = this.cs[k].allies.filter(x => x !== B);
    c.allies = [];
    this.note(`${this.C[B].name} przestaje istnieć – podbite przez państwo ${this.C[by].name}.`, [B, by]);
  }
  declareWar(a, b, silent = false) {
    if (a === b || this.atWar(a, b) || !this.cs[a].alive || !this.cs[b].alive) return false;
    if (this.truceLeft(a, b) > 0) return false;
    if (this.allied(a, b)) this.breakAlliance(a, b);
    this.wars[this.key(a, b)] = { start: this.turn, took: {}, lost: {}, att: a };
    this.addRelation(a, b, -60);
    this.note(`${this.C[a].name} wypowiada wojnę państwu ${this.C[b].name}.`, [a, b]);
    // defensive alliances: allies of the defender join (unless also allied to the attacker)
    if (!silent) for (const al of this.cs[b].allies.slice()) {
      if (al === a || this.allied(al, a) || this.atWar(al, a)) continue;
      const willing = al === this.player ? false : (this.relation(al, b) > -10);
      if (willing) {
        this.wars[this.key(al, a)] = { start: this.turn, took: {}, lost: {}, att: a };
        this.addRelation(al, a, -40);
        this.note(`${this.C[al].name} dotrzymuje sojuszu i przystępuje do wojny przeciw: ${this.C[a].name}.`, [al, a]);
      } else if (al === this.player) {
        this.emit('allyCall', { ally: b, attacker: a });
      }
    }
    // relations: others dislike aggressors a little
    for (const al of this.cs[b].allies) this.addRelation(al, a, -15);
    this.emit('war', { a, b });
    return true;
  }
  joinWar(k, enemy) {
    if (this.atWar(k, enemy)) return;
    this.wars[this.key(k, enemy)] = { start: this.turn, took: {}, lost: {}, att: enemy };
    this.addRelation(k, enemy, -40);
    this.note(`${this.C[k].name} przystępuje do wojny przeciw: ${this.C[enemy].name}.`, [k, enemy]);
  }
  warScore(a, b) {   // from a's point of view
    const w = this.wars[this.key(a, b)]; if (!w) return 0;
    return (w.took[a] || 0) - (w.took[b] || 0);
  }
  makePeace(a, b) {
    const key = this.key(a, b); if (!this.wars[key]) return false;
    delete this.wars[key];
    this.cs[a].truce[b] = this.turn + 18; this.cs[b].truce[a] = this.turn + 18;
    this.addRelation(a, b, 20);
    this.note(`Pokój między państwami ${this.C[a].name} i ${this.C[b].name}.`, [a, b]);
    this.emit('peace', { a, b });
    return true;
  }
  // would AI country b accept peace with a?
  acceptsPeace(b, a) {   // would b accept peace with a now?
    const s = this.warScore(b, a), w = this.wars[this.key(a, b)]; if (!w) return false;
    const dur = this.turn - w.start;
    const pa = this.power(a), pb = this.power(b);
    // war exhaustion: losses relative to the army b fields
    const lost = (w.lost && w.lost[b]) || 0, armyB = Math.max(1, pb / Math.max(this.cs[b].quality, 0.1));
    const exhaustion = lost / (armyB + lost);
    if (s <= -2) return true;
    if (s <= 0 && pb < pa * 0.8) return true;
    if (exhaustion > 0.45 && s <= 1) return true;
    // a satisfied winner settles after taking some land
    const goal = Math.max(2, Math.round(this.provincesCount(a) * 0.25));
    if (s >= goal && dur >= 3) return this.rng() < 0.7;
    if (s >= 2 && dur >= 6) return this.rng() < 0.5;
    if (dur > 10 && s <= 1) return this.rng() < 0.4;
    if (dur > 18) return this.rng() < 0.75;
    return false;
  }
  provincesCount(k) { let n = 0; for (let i = 0; i < this.N; i++) if (this.owner[i] === k) n++; return n; }
  acceptsAlliance(b, a) {
    if (this.atWar(a, b) || this.allied(a, b)) return false;
    const r = this.relation(a, b);
    const common = this.enemiesOf(a).some(e => this.enemiesOf(b).includes(e));
    return r >= 35 || (r >= 10 && common) || (r >= 20 && this.power(a) > this.power(b) * 1.5);
  }
  formAlliance(a, b) {
    if (this.allied(a, b)) return;
    this.cs[a].allies.push(b); this.cs[b].allies.push(a); this.addRelation(a, b, 15);
    this.note(`Sojusz: ${this.C[a].name} i ${this.C[b].name}.`, [a, b]);
  }
  breakAlliance(a, b) {
    this.cs[a].allies = this.cs[a].allies.filter(x => x !== b); this.cs[b].allies = this.cs[b].allies.filter(x => x !== a);
    this.addRelation(a, b, -30);
    this.note(`${this.C[a].name} zrywa sojusz z państwem ${this.C[b].name}.`, [a, b]);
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
    const eco = this.C.map((c, k) => this.cs[k].alive ? this.economy(k) : null);
    for (let k = 0; k < this.K; k++) {
      const e = eco[k], c = this.cs[k]; if (!e) continue;
      c.gold += e.net;
      c.manpower = Math.min(e.mpCap, c.manpower + e.mpRegen);
      if (c.gold < 0) {    // unpaid armies desert
        const desert = Math.ceil(-c.gold / COST.upkeep / 6);
        this.shrinkArmy(k, desert); c.gold = Math.min(0, c.gold * 0.5);
        if (k === this.player) this.note('Brak pieniędzy na żołd – część wojska zdezerterowała!', [k]);
      }
    }
    for (let i = 0; i < this.N; i++) { this.locked[i] = 0; if (this.held[i] < 999) this.held[i]++; }
    // relations drift toward 0, slowly; neighbours at war sink
    for (let k = 0; k < this.K; k++) for (const o in this.cs[k].relations) {
      const r = this.cs[k].relations[o]; if (r > 0) this.cs[k].relations[o] = r - 0.25; else if (r < 0) this.cs[k].relations[o] = Math.min(0, r + 0.35);
    }
    this.turn++;
  }
  shrinkArmy(k, n) {
    const provs = this.provincesOf(k).filter(i => this.army[i] > 0).sort((a, b) => this.army[b] - this.army[a]);
    for (const i of provs) { if (n <= 0) break; const d = Math.min(n, Math.ceil(this.army[i] * 0.3)); this.army[i] -= d; n -= d; }
  }

  // ---------------------------------------------------------------- messages / events
  note(text, who = []) { this.log.push({ turn: this.turn, text, who }); if (this.log.length > 300) this.log.shift(); this.emit('note', { text, who }); }
  on(f) { this.listeners.push(f); }
  emit(t, d) { for (const f of this.listeners) f(t, d); }

  // ---------------------------------------------------------------- save / load
  save() {
    return JSON.stringify({ v: 1, seed: this.seed, turn: this.turn, player: this.player, owner: Array.from(this.owner), army: Array.from(this.army),
      held: Array.from(this.held), cs: this.cs, wars: this.wars, log: this.log.slice(-60), rs: Math.floor(this.rng() * 1e9) });
  }
  load(str) {
    const s = JSON.parse(str); if (s.v !== 1 || s.owner.length !== this.N) return false;
    this.seed = s.seed; this.rng = mulberry32(s.rs || s.seed); this.turn = s.turn; this.player = s.player;
    this.owner = Int16Array.from(s.owner); this.army = Int32Array.from(s.army); this.held = Int16Array.from(s.held);
    this.locked = new Int32Array(this.N); this.cs = s.cs; this.wars = s.wars; this.log = s.log || [];
    this.emit('start'); return true;
  }
}
