// Headless balance test: every chapter is played by the AI alone for 40 months of the real-time clock (each month is
// simulated second by second: marches, battles, the AI's tactics every 30 s and its monthly plans); prints who reaches
// their goal and when.
import fs from 'fs';
import { Game } from '../src/game.js';
import { runAI, aiTactics } from '../src/ai.js';
import { CHAPTERS } from '../src/lore.js';

const data = JSON.parse(fs.readFileSync(new URL('../src/data/map.json', import.meta.url)));
const only = process.argv[2];
const runs = +(process.argv[3] || 6);
const MONTHS = 40;
for (const ch of CHAPTERS) {
  if (only && only !== ch.id) continue;
  const tally = {};
  let snap = null;
  for (let r = 0; r < runs; r++) {
    const G = new Game(data, 1000 + r);
    G.newGame(ch.id, ch.playable[0], 777 + r * 13);
    G.player = G.INACTIVE;            // everybody is run by the AI
    G.ai = { month: runAI, tactics: aiTactics };
    const res = {};
    const stats = t => ch.playable.concat(Object.keys(ch.armies).filter(f => !ch.playable.includes(f))).map(f => {
      const k = G.fidx[f]; const e = G.economy(k);
      return `${f}:${e.provs}p/${e.units}u/${Math.round(G.cs[k].gold)}g`;
    }).join(' ');
    const lines = [`m0 ${stats()}`];
    for (let m = 0; m < MONTHS; m++) {
      G.skipMonth(); G.pending = []; G.offers = [];
      for (const f of ch.playable) {
        if (res[f]) continue;
        const s = G.goalStatus(G.fidx[f]).state;
        if (s) res[f] = `${s}@${G.month()}`;
      }
      if ((m + 1) % 10 === 0) lines.push(`m${m + 1} ${stats()}`);
    }
    for (const f of ch.playable) { const v = res[f] || '-'; (tally[f] ||= []).push(v); }
    if (r === 0) snap = lines;
    if (r === 0) {
      const dead = G.heroes.filter(h => h.dead).map(h => h.key);
      snap.push('dead heroes: ' + dead.join(','));
      snap.push('events: ' + Object.keys(G.fired).map(i => `${ch.events[i].type}@${ch.events[i].turn}`).join(' '));
      snap.push('wars: ' + Object.keys(G.wars).map(k => k.split('|').map(x => G.F[x].key).join('-')).join(' '));
    }
  }
  console.log(`\n== ${ch.n}. ${ch.title}`);
  for (const l of snap) console.log('  ' + l);
  for (const [f, v] of Object.entries(tally)) console.log(`  ${f.padEnd(12)} ${v.join(' ')}`);
}
