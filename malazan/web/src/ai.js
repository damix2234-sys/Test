// Computer-run factions. Once a month (runAI): diplomacy, recruitment, walls, warren magic and assassins. Every half a
// minute of game time (aiTactics): orders for marching columns – attacks on neighbouring provinces, help for provinces
// that enemy columns march on, reinforcements for battles that go badly, troops moved from the interior to the front,
// stray columns brought home, and heroes led towards the chapter goal. The computer sees everything (no fog of war).
import { COST, SPELLS, DIFF } from './game.js';

export function runAI(G) {
  const order = [];
  for (let k = 0; k < G.K; k++) if (k !== G.player && k !== G.INACTIVE && G.cs[k].alive && !G.passive(k)) order.push(k);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(G.rng() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  G.offers = G.offers || [];
  G.cachePower();
  for (const k of order) if (G.cs[k].alive) aiMonth(G, k);
  G._pow = null;
}

function frontier(G, k, provs, enemySet) {
  const front = [], wildFront = [];
  for (const i of provs) {
    let f = false, w = false;
    for (const j of G.adj[i]) { const o = G.owner[j]; if (enemySet.has(o)) f = true; else if (o === G.WILD) w = true; }
    if (f) front.push(i); else if (w) wildFront.push(i);
  }
  return { front, wildFront };
}

// distance (in steps) of every province to the nearest goal province not yet held: the AI pushes toward its chapter goal
function goalDist(G, k, goalProv) {
  const hostileGoals = [...goalProv].filter(i => G.owner[i] !== k && G.active[i]);
  if (!hostileGoals.length) return null;
  const gd = new Int32Array(G.N).fill(99), q = [];
  for (const i of hostileGoals) { gd[i] = 0; q.push(i); }
  for (let h = 0; h < q.length; h++) { const a = q[h]; for (const b of G.adj[a]) if (gd[b] > gd[a] + 1) { gd[b] = gd[a] + 1; q.push(b); } }
  return gd;
}

function aiMonth(G, k) {
  const c = G.cs[k], rng = G.rng, T = G.T(k);
  if (!c.monster) diplomacy(G, k);
  const provs = G.provincesOf(k); if (!provs.length) return;
  const enemies = G.enemiesOf(k).filter(e => G.cs[e].alive);
  const enemySet = new Set(enemies);
  const atWar = enemies.length > 0;
  const goalProv = G.aiGoalProvinces(k);
  const g = G.goalOf(k);
  const killKey = g && g.type === 'kill' ? g.hero : null;
  const gd = goalDist(G, k, goalProv);
  const { front, wildFront } = frontier(G, k, provs, enemySet);
  // ---------------- recruitment
  if (!T.noRecruit) {
    const e = G.economy(k), cost = G.mixCost(k), upk = COST.upkeep * (T.upkeepMul || 1);
    const share = atWar ? 0.9 : 0.6;
    const want = upk > 0 ? Math.floor(e.income * share / upk) - e.units : 0;
    const reserve = e.income * (atWar ? 0.5 : 2);
    if (want > 0 && c.gold > reserve + cost) {
      const n = Math.min(want, Math.floor((c.gold - reserve) / cost), Math.floor(c.manpower));
      if (n > 0) {
        const spots = front.length ? front : wildFront.length ? wildFront : borderProvinces(G, k, provs);
        const list = spots.length ? spots : [c.capital >= 0 ? c.capital : provs[0]];
        const scored = list.map(i => [threat(G, i, k) + (goalProv.has(i) ? 6 : 0) + (gd ? 30 / (1 + gd[i]) : 0), i]).sort((a, b) => b[0] - a[0]).slice(0, 5);
        let left = n;
        scored.forEach(([, i], idx) => { const part = idx === scored.length - 1 ? left : Math.ceil(n / scored.length); left -= G.recruit(k, i, Math.min(part, left)); });
      }
    }
  }
  // ---------------- fortifications: walls for a threatened capital or goal province when the treasury allows
  if (!c.monster && rng() < 0.5) {
    const reserve = G.economy(k).income * 3 + 20;
    const spots = [c.capital, ...goalProv].filter(i => i >= 0 && G.owner[i] === k && G.fort[i] < 2 && threat(G, i, k) > 12)
      .sort((a, b) => threat(G, b, k) - threat(G, a, k));
    for (const i of spots) { if (c.gold < reserve + G.fortCost(i)) break; G.buildFort(k, i); }
  }
  // ---------------- magic
  for (const h of G.heroesOf(k)) {
    if (!G.mageOk(h) || G.spellBlocked(h)) continue;
    if (c.moc >= SPELLS.heal.cost && G.heroesAt(h.loc, k).some(x => G.wounded(x))) { G.cast(h, 'heal', h.loc); continue; }
    if (c.moc >= SPELLS.strike.cost) {
      const ts = G.spellTargets(h, 'strike').filter(j => !G.graceFor(k, G.owner[j])).map(j => [G.army[j] * (goalProv.has(j) ? 1.5 : 1) * (touches(G, j, k) ? 1.5 : 1), j]).sort((a, b) => b[0] - a[0]);
      if (ts.length && G.army[ts[0][1]] >= 6 && (c.moc >= 8 || rng() < 0.6)) G.cast(h, 'strike', ts[0][1]);
    }
  }
  // ---------------- assassins
  for (const h of G.heroesOf(k)) {
    if (!G.assassinReady(h)) continue;
    const ts = G.assassinTargets(h).filter(t => !G.graceFor(k, t.f)).map(t => [heroValue(G, t) * G.assassinChance(h, t) * (t.key === killKey ? 4 : 1), t]).sort((a, b) => b[0] - a[0]);
    if (ts.length && ts[0][0] > 0.1 && rng() < 0.6) G.assassinate(h, ts[0][1]);
  }
}

export function aiTactics(G, k) {
  const c = G.cs[k];
  const provs = G.provincesOf(k);
  const myCols = G.cols.filter(x => x.k === k);
  if (!provs.length) return;
  const enemies = G.enemiesOf(k).filter(e => G.cs[e].alive), enemySet = new Set(enemies), atWar = enemies.length > 0;
  const goalProv = G.aiGoalProvinces(k), g = G.goalOf(k);
  const destroyF = g && g.type === 'destroy' ? G.fidx[g.faction] : -1, killKey = g && g.type === 'kill' ? g.hero : null;
  const gd = goalDist(G, k, goalProv);
  // where our columns are going, and which of our provinces enemy columns march on
  const sent = new Map(), incoming = new Map();
  for (const col of G.cols) {
    if (col.k === k) {
      const t = col.state === 'march' ? col.dest : col.state === 'battle' && col.b < 0 ? col.a : -1;
      if (t >= 0) sent.set(t, (sent.get(t) || 0) + G.colUnits(col));
    } else if (col.state === 'march' && col.dest >= 0 && G.owner[col.dest] === k && G.hostile(k, col.k)) {
      incoming.set(col.dest, (incoming.get(col.dest) || 0) + G.colAtk(col, col.dest));
    }
  }
  const { front, wildFront } = frontier(G, k, provs, enemySet);
  // what must stay at home when troops leave to defend a neighbour or to help a battle: a goal place the faction
  // already holds keeps more than half of its garrison, the capital a quarter
  const reserve = i => goalProv.has(i) ? Math.ceil(G.army[i] * 0.55) : i === c.capital ? Math.ceil(G.army[i] * 0.25) : 0;
  // ---------------- 1. defence: troops from the neighbours for a province an enemy column marches on
  for (const [i, att] of incoming) {
    let need = Math.ceil((att * 1.25 - G.defense(i)) / Math.max(0.1, G.quality(k) * G.defMods(i))) - (sent.get(i) || 0);
    if (need <= 0) continue;
    const srcs = G.adj[i].filter(j => G.owner[j] === k && !incoming.has(j) && G.movable(j) > 0).sort((a, b) => G.movable(b) - G.movable(a));
    for (const j of srcs) {
      if (need <= 0) break;
      const n = Math.min(G.movable(j) - reserve(j), need + 2);
      if (n <= 0) continue;
      if (G.marchOut(k, j, n, [], { node: i })) { need -= n; sent.set(i, (sent.get(i) || 0) + n); }
    }
  }
  // ---------------- 2. attacks: enemies at war and unclaimed wild lands next to the frontier
  const sources = [...front, ...wildFront].sort((a, b) => G.movable(b) - G.movable(a));
  for (const f of sources) {
    if (G.owner[f] !== k || incoming.has(f)) continue;
    const tg = G.adj[f].filter(j => G.hostile(k, G.owner[j]) && (enemySet.has(G.owner[j]) || G.owner[j] === G.WILD) && !G.graceFor(k, G.owner[j]))
      .map(j => [(value(G, j, k, goalProv, destroyF, killKey) + (gd ? 6 / (1 + gd[j]) : 0)) / Math.max(G.defense(j), 0.5), j]).sort((a, b) => b[0] - a[0]);
    for (const [, t] of tg) {
      if (G.owner[f] !== k) break;
      const avail = G.movable(f) - garrison(G, f, k, enemySet, goalProv);
      if (avail <= 0) break;
      const wild = G.owner[t] === G.WILD;
      const heroes = G.heroesAt(f, k).filter(h => !G.wounded(h) && G.H(h).type !== 'assassin' && G.H(h).type !== 'schemer');
      const margin = wild ? 1.15 : G.owner[t] === G.player ? (DIFF[G.diff] || DIFF[1]).margin : 1.25;
      const need = needed(G, f, t, heroes, margin), have = sent.get(t) || 0;
      if (have >= need || need - have > avail) continue;
      const n = Math.min(avail, Math.ceil((need - have) * (wild ? 1.8 : 1.5)));
      const go = n >= G.army[f] * 0.5 ? heroes.map(h => h.key) : [];
      if (G.marchOut(k, f, n, go, { node: t })) sent.set(t, have + n);
    }
  }
  // ---------------- 3. battles that go badly get help from nearby garrisons that can still make it
  for (const bt of G.battles) {
    if (bt.done) continue;
    const s = bt.side[0].k === k ? 0 : bt.side[1].k === k ? 1 : -1;
    if (s < 0) continue;
    const mine = s === 0 ? bt.sa : bt.sd, theirs = s === 0 ? bt.sd : bt.sa, left = bt.end - G.time;
    if (mine > theirs * 1.25 || mine < theirs * 0.45 || left < 25) continue;   // fine as it is, or beyond saving
    const cand = [];
    for (const i of provs) {
      if (i === bt.prov || G.movable(i) < 3 || incoming.has(i)) continue;
      const l = G.P[i].l, d = Math.hypot(l[0] - bt.x, l[1] - bt.y);
      if (d < 12) cand.push([d, i]);
    }
    cand.sort((a, b) => a[0] - b[0]);
    let n2 = 0;
    for (const [, i] of cand.slice(0, 4)) {
      const n = Math.floor((G.movable(i) - reserve(i)) * 0.75);
      if (n < 2) continue;
      const r = G.route(k, { a: i, b: -1, t: 0 }, bt.at, {});
      if (!r || G.routeTime({ a: i, b: -1, t: 0 }, r, 1) > left - 5) continue;
      if (G.marchOut(k, i, n, [], bt.at) && ++n2 >= 2) break;
    }
  }
  // ---------------- 4. the interior sends troops (and idle heroes) to the nearest front province
  let goal = front.filter(i => G.owner[i] === k);
  if (!goal.length) goal = wildFront.filter(i => G.owner[i] === k);
  if (!goal.length) goal = borderProvinces(G, k, provs);
  if (gd && goal.length > 1) { const m = Math.min(...goal.map(i => gd[i])); goal = goal.filter(i => gd[i] <= m + 1); }
  for (const i of goalProv) if (G.owner[i] === k && !goal.includes(i)) goal.push(i);
  if (goal.length) {
    const dist = new Int32Array(G.N).fill(-1), near = new Int32Array(G.N).fill(-1), q = [];
    for (const x of goal) { dist[x] = 0; near[x] = x; q.push(x); }
    for (let h = 0; h < q.length; h++) { const a = q[h]; for (const b of G.adj[a]) if (dist[b] < 0 && G.owner[b] === k) { dist[b] = dist[a] + 1; near[b] = near[a]; q.push(b); } }
    for (const i of provs) {
      if (dist[i] <= 0 || G.time - G.aiSent[i] < 60 || incoming.has(i)) continue;
      const m = G.movable(i);
      const keep = i === c.capital ? Math.ceil(G.army[i] * 0.3) : (atWar ? 0 : Math.floor(G.army[i] * 0.5));
      const n = m - keep;
      const hs = G.heroesAt(i, k);
      if (n < Math.max(2, G.army[i] * 0.2)) {
        if (n <= 0 && hs.length && G.army[i] === 0 && G.marchOut(k, i, 0, hs.map(h => h.key), { node: near[i] })) G.aiSent[i] = G.time;
        continue;
      }
      if (G.rng() > (atWar ? 0.7 : 0.1)) continue;
      const heroes = n >= G.army[i] * 0.5 ? hs.map(h => h.key) : [];
      if (G.marchOut(k, i, n, heroes, { node: near[i] })) G.aiSent[i] = G.time;
    }
  }
  // ---------------- 5. columns left standing in the field go home
  for (const col of myCols) if (!col.gone && col.state === 'halt') G.orderCol(col, { pred: j => G.owner[j] === k });
  // ---------------- 6. chapter goal: lead a hero to a place
  if (g && g.type === 'reach') march(G, k, g);
}

// smallest stack that should beat the defence by the given margin (attack strength is linear in the number of units)
function needed(G, f, t, heroes, margin) {
  const a1 = G.attack(f, t, 1, heroes), a2 = G.attack(f, t, 2, heroes), per = Math.max(0.01, a2 - a1), flat = a1 - per;
  return Math.max(1, Math.ceil((G.defense(t, heroes) * margin - flat) / per) + 1);
}

function march(G, k, g) {
  const h = G.heroByKey(g.hero), at = G.placeProv(g.place);
  if (!G.heroUp(h) || h.f !== k || at < 0) return;
  if (h.col) { const col = G.colById(h.col); if (col && col.state === 'halt') G.orderCol(col, { node: at }); return; }
  if (h.loc === at) return;
  const from = h.loc;
  const r = G.route(k, { a: from, b: -1, t: 0 }, { node: at }, {});
  if (!r) return;
  const mates = G.heroesAt(from, k), n = Math.floor(G.movable(from) * 0.85);
  const first = r.nodes.find(j => G.hostile(k, G.owner[j]));
  if (first !== undefined && (G.graceFor(k, G.owner[first]) || G.winChance(from, first, n, mates) < 0.6)) return;
  G.marchOut(k, from, n, mates.map(x => x.key), { node: at });
}

function heroValue(G, t) {
  const S = G.H(t);
  return 0.4 + (S.atk || 0) + (S.def || 0) + (S.magic || 0) / 8 + (S.type === 'ascendant' ? 0.6 : 0);
}

function touches(G, j, k) { for (const x of G.adj[j]) if (G.owner[x] === k) return true; return false; }

// troops that stay behind when a province attacks: a share of the strongest enemy stack next door; a goal place keeps
// more than half of its garrison as well (an empty neighbour today can be a full one in a minute of game time)
function garrison(G, i, k, enemySet, goalProv) {
  let t = 0;
  for (const j of G.adj[i]) if (enemySet.has(G.owner[j])) t = Math.max(t, G.army[j]);
  const keep = goalProv.has(i) ? Math.max(Math.ceil(t * 0.8) + 3, Math.ceil(G.army[i] * 0.55)) : Math.ceil(t * 0.3);
  return Math.min(G.army[i], keep + (i === G.cs[k].capital ? 2 : 0));
}

function threat(G, i, k) {
  let t = 0;
  for (const j of G.adj[i]) { const o = G.owner[j]; if (o !== k && o !== G.WILD) t += G.army[j] * (G.atWar(k, o) ? 3 : 0.4); }
  return t + (i === G.cs[k].capital ? 5 : 0);
}

function value(G, j, k, goalProv, destroyF, killKey) {
  const o = G.owner[j], P = G.P[j];
  let v = 1 + P.w / 120 + (P.kind === 'city' ? 2 : P.kind === 'town' ? 0.8 : 0) + (o !== G.WILD && G.cs[o].capital === j ? 5 : 0);
  if (goalProv.has(j)) v += 8;
  if (o === destroyF) v += 3;
  if (killKey && G.heroesAt(j).some(h => h.key === killKey)) v += 6;
  if (o === G.WILD) v *= 0.6;
  return v;
}

function borderProvinces(G, k, provs) {
  const r = [];
  for (const i of provs) for (const j of G.adj[i]) if (G.owner[j] !== k) { r.push(i); break; }
  return r;
}

function diplomacy(G, k) {
  const c = G.cs[k], rng = G.rng;
  const enemies = G.enemiesOf(k);
  for (const e of enemies) {
    if (!G.cs[e].alive || G.peaceImpossible(k, e) || !G.acceptsPeace(k, e)) continue;
    if (e === G.player) { if (!G.offers.some(o => o.type === 'peace' && o.from === k) && rng() < 0.5) G.offers.push({ type: 'peace', from: k }); }
    else if (G.acceptsPeace(e, k)) G.makePeace(k, e);
  }
  const real = enemies.filter(e => G.cs[e].alive && !G.cs[e].monster);
  if (G.turn >= 3 && real.length === 0 && rng() < c.aggr * 0.006) {
    const myPow = G.power(k), cadj = G.countryNeighbours()[k];
    const cands = [...cadj].filter(o => o !== G.WILD && o !== G.INACTIVE && G.cs[o].alive && !G.passive(o) && !G.cs[o].monster && !G.allied(k, o)
        && G.truceLeft(k, o) === 0 && !G.atWar(k, o) && !(o === G.player && G.turn < 10))
      .map(o => [blocPower(G, o) / Math.max(myPow, 1), G.relation(k, o), o])
      .filter(([r, rel]) => r < 0.6 && rel < 5)
      .sort((a, b) => (a[0] + a[1] / 150) - (b[0] + b[1] / 150));
    if (cands.length) G.declareWar(k, cands[0][2]);
  }
  if (c.allies.length < 3 && rng() < 0.04) {
    const cadj = G.countryNeighbours()[k];
    const cands = [...cadj].filter(o => o !== G.WILD && o !== G.INACTIVE && G.cs[o].alive && !G.passive(o) && !G.cs[o].monster && !G.allied(k, o) && !G.atWar(k, o))
      .sort((a, b) => G.relation(k, b) - G.relation(k, a));
    const o = cands[0];
    if (o !== undefined && G.relation(k, o) > 25) {
      if (o === G.player) { if (!G.offers.some(x => x.type === 'alliance' && x.from === k)) G.offers.push({ type: 'alliance', from: k }); }
      else if (G.acceptsAlliance(o, k)) G.formAlliance(k, o);
    }
  }
}

function blocPower(G, o) {
  let p = G.power(o);
  for (const a of G.cs[o].allies) p += G.power(a) * 0.6;
  return p;
}
