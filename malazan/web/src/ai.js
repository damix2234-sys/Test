// Computer-run factions: diplomacy, recruitment, warren magic, assassins, chapter goals and army / hero movement.
import { COST, SPELLS, DIFF } from './game.js';

export function runAI(G) {
  const order = [];
  for (let k = 0; k < G.K; k++) if (k !== G.player && k !== G.INACTIVE && G.cs[k].alive && !G.passive(k)) order.push(k);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(G.rng() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  G.offers = G.offers || [];
  G.cachePower();
  for (const k of order) if (G.cs[k].alive) aiTurn(G, k);
  G._pow = null;
}

function aiTurn(G, k) {
  const c = G.cs[k], rng = G.rng, T = G.T(k);
  if (!c.monster) diplomacy(G, k);
  const provs = G.provincesOf(k); if (!provs.length) return;
  const enemies = G.enemiesOf(k).filter(e => G.cs[e].alive);
  const enemySet = new Set(enemies);
  const atWar = enemies.length > 0;
  const goalProv = G.aiGoalProvinces(k);
  const g = G.goalOf(k);
  const destroyF = g && g.type === 'destroy' ? G.fidx[g.faction] : -1;
  const killKey = g && g.type === 'kill' ? g.hero : null;
  // distance of every province to the nearest goal province not yet held (the AI pushes toward its chapter goal)
  let gd = null;
  const hostileGoals = [...goalProv].filter(i => G.owner[i] !== k && G.active[i]);
  if (hostileGoals.length) {
    gd = new Int32Array(G.N).fill(99); const q = [];
    for (const i of hostileGoals) { gd[i] = 0; q.push(i); }
    for (let h = 0; h < q.length; h++) { const a = q[h]; for (const b of G.adj[a]) if (gd[b] > gd[a] + 1) { gd[b] = gd[a] + 1; q.push(b); } }
  }
  // ---------------- frontier
  const front = [], wildFront = [];
  for (const i of provs) {
    let f = false, w = false;
    for (const j of G.adj[i]) { const o = G.owner[j]; if (enemySet.has(o)) f = true; else if (o === G.WILD) w = true; }
    if (f) front.push(i); else if (w) wildFront.push(i);
  }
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
  // ---------------- chapter goal: lead a hero to a place
  if (g && g.type === 'reach') march(G, k, g);
  // ---------------- attacks (enemies at war, and unclaimed wild lands)
  const sources = [...front, ...wildFront].sort((a, b) => G.movable(b) - G.movable(a));
  for (const f of sources) {
    if (G.owner[f] !== k) continue;
    const tg = G.adj[f].filter(j => G.hostile(k, G.owner[j]) && (enemySet.has(G.owner[j]) || G.owner[j] === G.WILD) && !G.graceFor(k, G.owner[j]))
      .map(j => [(value(G, j, k, goalProv, destroyF, killKey) + (gd ? 6 / (1 + gd[j]) : 0)) / Math.max(G.defense(j), 0.5), j]).sort((a, b) => b[0] - a[0]);
    for (const [, t] of tg) {
      if (G.owner[f] !== k) break;
      const avail = G.movable(f) - garrison(G, f, k, enemySet, goalProv);
      if (avail <= 0) break;
      const heroes = G.heroesAt(f, k).filter(h => G.canHeroMove(h) && !G.wounded(h) && G.H(h).type !== 'assassin' && G.H(h).type !== 'schemer');
      const need = needed(G, f, t, heroes, G.owner[t] === G.WILD ? 1.15 : G.owner[t] === G.player ? (DIFF[G.diff] || DIFF[1]).margin : 1.25);
      if (need > avail) continue;
      const n = Math.min(avail, Math.ceil(need * 1.5));
      const go = n >= G.army[f] * 0.5 ? heroes : [];
      G.move(f, t, n, go.map(h => h.key));
    }
  }
  // ---------------- reinforce: interior units (and idle heroes) move one step toward the front
  const mine = G.provincesOf(k);
  let goal = front.filter(i => G.owner[i] === k);
  if (!goal.length) goal = wildFront.filter(i => G.owner[i] === k);
  if (!goal.length) goal = borderProvinces(G, k, mine);
  if (gd && goal.length > 1) { const m = Math.min(...goal.map(i => gd[i])); goal = goal.filter(i => gd[i] <= m + 1); }
  for (const i of goalProv) if (G.owner[i] === k && !goal.includes(i)) goal.push(i);
  if (!goal.length) return;
  const dist = new Int32Array(G.N).fill(-1), queue = [];
  for (const q of goal) { dist[q] = 0; queue.push(q); }
  for (let h = 0; h < queue.length; h++) { const a = queue[h]; for (const b of G.adj[a]) if (dist[b] < 0 && G.owner[b] === k) { dist[b] = dist[a] + 1; queue.push(b); } }
  for (const i of mine) {
    if (dist[i] <= 0) continue;
    const m = G.movable(i); if (m <= 0) continue;
    const keep = i === c.capital ? Math.ceil(G.army[i] * 0.3) : (atWar ? 0 : Math.floor(G.army[i] * 0.5));
    const n = m - keep; if (n <= 0) continue;
    const best = stepDown(G, i, k, dist);
    if (best >= 0 && (atWar || rng() < 0.35)) {
      const heroes = n >= G.army[i] * 0.5 ? G.heroesAt(i, k).filter(h => G.canHeroMove(h)).map(h => h.key) : [];
      G.move(i, best, n, heroes);
    }
  }
  for (const h of G.heroesOf(k)) {
    if (!G.canHeroMove(h) || G.owner[h.loc] !== k || dist[h.loc] <= 0) continue;
    const best = stepDown(G, h.loc, k, dist);
    if (best >= 0) G.move(h.loc, best, 0, [h.key]);
  }
}

function stepDown(G, i, k, dist) {
  let best = -1;
  for (const j of G.adj[i]) if (G.owner[j] === k && dist[j] >= 0 && dist[j] < dist[i] && (best < 0 || G.army[j] < G.army[best])) best = j;
  return best;
}

// smallest stack that should beat the defence by the given margin (attack strength is linear in the number of units)
function needed(G, f, t, heroes, margin) {
  const a1 = G.attack(f, t, 1, heroes), a2 = G.attack(f, t, 2, heroes), per = Math.max(0.01, a2 - a1), flat = a1 - per;
  return Math.max(1, Math.ceil((G.defense(t, heroes) * margin - flat) / per) + 1);
}

function march(G, k, g) {
  const h = G.heroByKey(g.hero), at = G.placeProv(g.place);
  if (!G.heroUp(h) || h.f !== k || h.loc === at || !G.canHeroMove(h) || at < 0) return;
  const prev = new Map([[h.loc, -1]]), q = [h.loc];
  for (let i = 0; i < q.length && !prev.has(at); i++) for (const j of G.adj[q[i]]) if (!prev.has(j) && (G.owner[j] === k || G.hostile(k, G.owner[j]))) { prev.set(j, q[i]); q.push(j); }
  if (!prev.has(at)) return;
  let step = at; while (prev.get(step) !== h.loc) step = prev.get(step);
  const from = h.loc, mates = G.heroesAt(from, k).filter(x => G.canHeroMove(x)).map(x => x.key);
  if (G.owner[step] === k) G.move(from, step, Math.floor(G.movable(from) * 0.85), mates);
  else if (G.hostile(k, G.owner[step]) && !G.graceFor(k, G.owner[step]) && G.winChance(from, step, G.movable(from), mates.map(x => G.heroByKey(x))) >= 0.6) G.move(from, step, G.movable(from), mates);
}

function heroValue(G, t) {
  const S = G.H(t);
  return 0.4 + (S.atk || 0) + (S.def || 0) + (S.magic || 0) / 8 + (S.type === 'ascendant' ? 0.6 : 0);
}

function touches(G, j, k) { for (const x of G.adj[j]) if (G.owner[x] === k) return true; return false; }

function garrison(G, i, k, enemySet, goalProv) {
  let t = 0;
  for (const j of G.adj[i]) if (enemySet.has(G.owner[j])) t = Math.max(t, G.army[j]);
  const keep = goalProv.has(i) ? Math.ceil(t * 0.6) + 2 : Math.ceil(t * 0.3);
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
