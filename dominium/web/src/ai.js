// Dominium AI: diplomacy (war, peace, alliances), recruitment and army movement for every computer-run country.
import { COST } from './game.js';

export function runAI(G) {
  const order = [];
  for (let k = 0; k < G.K; k++) if (k !== G.player && G.cs[k].alive) order.push(k);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(G.rng() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  G.offers = G.offers || [];
  const cadj = G.countryNeighbours();
  G.cachePower();
  for (const k of order) if (G.cs[k].alive) aiTurn(G, k, cadj);
  G._pow = null;
}

function aiTurn(G, k, cadj) {
  const c = G.cs[k], rng = G.rng;
  diplomacy(G, k, cadj);
  const provs = G.provincesOf(k); if (!provs.length) return;
  const enemies = G.enemiesOf(k);
  const atWar = enemies.length > 0;
  const enemySet = new Set(enemies);
  // ---------------- frontier and distance field
  const isFront = new Uint8Array(G.N);
  const front = [];
  for (const i of provs) {
    for (const j of G.adj[i]) if (enemySet.has(G.owner[j])) { isFront[i] = 1; front.push(i); break; }
  }
  // ---------------- recruitment
  const e = G.economy(k);
  const share = atWar ? 0.85 : 0.55;
  const want = Math.floor(e.income * share / COST.upkeep) - e.units;
  const reserve = e.income * (atWar ? 0.5 : 2);
  if (want > 0 && c.gold > reserve + COST.recruit) {
    let n = Math.min(want, Math.floor((c.gold - reserve) / COST.recruit), Math.floor(c.manpower));
    if (n > 0) {
      const spots = atWar && front.length ? front : borderProvinces(G, k, provs);
      const list = spots.length ? spots : [c.capital >= 0 ? c.capital : provs[0]];
      // spread over the most threatened spots
      const scored = list.map(i => [threat(G, i, k), i]).sort((a, b) => b[0] - a[0]).slice(0, 6);
      let left = n;
      scored.forEach(([t, i], idx) => {
        const part = idx === scored.length - 1 ? left : Math.ceil(n / scored.length);
        left -= G.recruit(k, i, Math.min(part, left));
      });
    }
  }
  // ---------------- attacks
  if (atWar) {
    const q = c.quality;
    const fronts = front.slice().sort((a, b) => G.movable(b) - G.movable(a));
    for (const f of fronts) {
      if (G.owner[f] !== k) continue;
      const targets = G.adj[f].filter(j => enemySet.has(G.owner[j]))
        .map(j => [value(G, j) / Math.max(G.defense(j), 0.5), j]).sort((a, b) => b[0] - a[0]);
      for (const [, t] of targets) {
        const avail = G.movable(f) - garrison(G, f, k, enemySet);
        if (avail <= 0) break;
        const need = Math.ceil(G.defense(t) / q * 1.25) + 1;
        if (avail >= need) G.move(f, t, Math.min(avail, Math.ceil(need * 1.5)));
      }
    }
  }
  // ---------------- reinforce: move interior units one step toward the front (or borders at peace)
  const goal = atWar && front.length ? front.filter(i => G.owner[i] === k) : borderProvinces(G, k, G.provincesOf(k));
  if (!goal.length) return;
  const dist = new Int32Array(G.N).fill(-1);
  const queue = [];
  for (const g of goal) { dist[g] = 0; queue.push(g); }
  for (let h = 0; h < queue.length; h++) {
    const a = queue[h];
    for (const b of G.adj[a]) if (dist[b] < 0 && G.owner[b] === k) { dist[b] = dist[a] + 1; queue.push(b); }
  }
  const mine = G.provincesOf(k);
  for (const i of mine) {
    if (dist[i] <= 0) continue;
    const m = G.movable(i); if (m <= 0) continue;
    const keep = i === c.capital ? Math.ceil(G.army[i] * 0.3) : (atWar ? 0 : Math.floor(G.army[i] * 0.5));
    const n = m - keep; if (n <= 0) continue;
    let best = -1;
    for (const j of G.adj[i]) if (G.owner[j] === k && dist[j] >= 0 && dist[j] < dist[i] && (best < 0 || G.army[j] < G.army[best])) best = j;
    if (best >= 0 && (atWar || rng() < 0.35)) G.move(i, best, n);
  }
}

function garrison(G, i, k, enemySet) {
  let threatUnits = 0;
  for (const j of G.adj[i]) if (enemySet.has(G.owner[j])) threatUnits = Math.max(threatUnits, G.army[j]);
  return Math.min(G.army[i], Math.ceil(threatUnits * 0.3) + (i === G.cs[k].capital ? 2 : 0));
}

function threat(G, i, k) {
  let t = 0;
  for (const j of G.adj[i]) { const o = G.owner[j]; if (o !== k) t += G.army[j] * (G.atWar(k, o) ? 3 : 0.5); }
  return t + (i === G.cs[k].capital ? 5 : 0);
}

function value(G, j) {
  const o = G.owner[j];
  return 1 + G.P[j].g / 2e4 + (G.cs[o].capital === j ? 6 : 0) + (G.coreOf[j] !== o ? 1.5 : 0);
}

function borderProvinces(G, k, provs) {
  const r = [];
  for (const i of provs) for (const j of G.adj[i]) if (G.owner[j] !== k) { r.push(i); break; }
  return r;
}

function diplomacy(G, k, cadj) {
  const c = G.cs[k], rng = G.rng;
  const enemies = G.enemiesOf(k);
  // peace
  for (const e of enemies) {
    if (!G.acceptsPeace(k, e)) continue;
    if (e === G.player) {
      if (!G.offers.some(o => o.type === 'peace' && o.from === k) && rng() < 0.5) G.offers.push({ type: 'peace', from: k });
    } else if (G.acceptsPeace(e, k)) G.makePeace(k, e);
  }
  // war
  if (G.turn >= 3 && enemies.length === 0 && rng() < c.aggr * 0.0075) {
    const myPow = G.power(k);
    const cands = [...cadj[k]].filter(o => G.cs[o].alive && !G.allied(k, o) && G.truceLeft(k, o) === 0 && !G.atWar(k, o)
        && !(o === G.player && G.turn < 12))
      .map(o => [allianceBlocPower(G, o) / Math.max(myPow, 1), G.relation(k, o), o])
      .filter(([r, rel]) => r < 0.5 && rel < 10)
      .sort((a, b) => (a[0] + a[1] / 150) - (b[0] + b[1] / 150));
    if (cands.length) G.declareWar(k, cands[0][2]);
  }
  // alliances
  if (c.allies.length < 3 && rng() < 0.03) {
    const cands = [...cadj[k]].filter(o => G.cs[o].alive && !G.allied(k, o) && !G.atWar(k, o)).sort((a, b) => G.relation(k, b) - G.relation(k, a));
    const o = cands[0];
    if (o !== undefined && G.relation(k, o) > 25) {
      if (o === G.player) { if (!G.offers.some(x => x.type === 'alliance' && x.from === k)) G.offers.push({ type: 'alliance', from: k }); }
      else if (G.acceptsAlliance(o, k)) G.formAlliance(k, o);
    }
  }
}

function allianceBlocPower(G, o) {
  let p = G.power(o);
  for (const a of G.cs[o].allies) p += G.power(a) * 0.6;
  return p;
}
