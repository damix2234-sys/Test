// User interface: menu, chapter and faction choice, HUD with the clock, province and army panels, recruitment, marching
// orders on the road network, the battle panel with reinforcements and retreat, the fog of war, warren magic, assassins,
// diplomacy, heroes, the Deck of Dragons, chapter events, goals, codex and the flow of time.
import { SPELLS, TERRAIN_PL, TERRAIN_DEF, MOC_CAP, DIFF, FORT_COST, FORT_MAX, FORT_DEF, total } from './game.js';
import { BATTLE_S, STEP, MONTH_S, CL_SPEED } from './field.js';
import { FACTIONS, HEROES, CHAPTERS, CODEX, CREDITS, UCLASS, hform } from './lore.js';
import { runAI, aiTactics } from './ai.js';
import { shieldSVG, symbolSVG, classSVG, classTile } from './emblems.js';

const $ = id => document.getElementById(id);
const fmt = n => Math.round(n).toLocaleString('pl-PL');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sgn = n => (n > 0 ? '+' : n < 0 ? '−' : '') + fmt(Math.abs(n));
// game time as m:ss (h:mm:ss for long spans)
const fmtT = s => {
  s = Math.max(0, Math.round(s));
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return (h ? `${h}:${String(m).padStart(2, '0')}` : `${m}`) + ':' + String(x).padStart(2, '0');
};
const SPEEDS = [0.25, 0.5, 1, 2, 4, 8, 16];
const ICON_PAUSE = '<svg viewBox="0 0 12 12" width="15" height="15" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx=".7" fill="currentColor"/><rect x="7" y="1.5" width="3" height="9" rx=".7" fill="currentColor"/></svg>';
const ICON_PLAY = '<svg viewBox="0 0 12 12" width="15" height="15" aria-hidden="true"><path d="M3 1.3v9.4l7.6-4.7z" fill="currentColor"/></svg>';
const spdTxt = v => v === 0.25 ? '¼×' : v === 0.5 ? '½×' : `${v}×`;
const SAVE = 'malazan_save_v1', PROG = 'malazan_progress_v1', DIFFK = 'malazan_diff_v1', REPK = 'malazan_reports_v1', SPDK = 'malazan_speed_v1';
const KIND_PL = { city: 'miasto', town: 'osada', land: 'kraina', region: 'kraina', island: 'wyspa' };
const TYPE_ICON = { commander: '⚔️', mage: '✨', assassin: '🗡️', ascendant: '👑', schemer: '🎭' };
const TYPE_PL = { commander: 'dowódca', mage: 'mag', assassin: 'skrytobójca', ascendant: 'ascendent', schemer: 'intrygant' };
// what befell a hero in a battle, in the form that agrees with the hero
const fatePL = (key, f) => f === 'dead' ? hform(key, 'poległ', 'poległa', 'polegli') : f === 'wounded' ? hform(key, 'ranny', 'ranna', 'ranni')
  : f === 'reborn' ? hform(key, 'zginął i powstał znów', 'zginęła i powstała znów', 'zginęli i powstali znów') : f;
const woundPL = key => hform(key, 'ranny', 'ranna', 'ranni');
function people(p) { if (p >= 1e6) return (p / 1e6).toFixed(1).replace('.', ',') + ' mln'; if (p >= 1e3) return Math.round(p / 1e3) + ' tys.'; return fmt(p); }
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
function lsDel(k) { try { localStorage.removeItem(k); } catch (e) { } }

export class UI {
  constructor(G, V) {
    this.G = G; this.V = V; this.mode = 'menu'; this.mapMode = 'pol';
    this.sel = -1;            // selected province
    this.selCol = 0;          // selected column (army in the field)
    this.mv = null;           // choosing a goal for a march: { src: {prov} | {col} }
    this.target = null;       // choosing a target for a spell
    this.queue = []; this.turnEvents = []; this.recording = false; this.busy = false;
    this.btRef = null; this.btView = ''; this.btSide = new Map();   // the battle in the panel; my side in each battle
    this.marching = new Set(); this.warned = new Set();
    this.sheetKind = null; this.sheetSig = ''; this.roadSegs = []; this.chipSig = '';
    this.paused = false; this.ownersDirty = false;
    this.lastOv = 0; this.lastUi = 0; this.lastHud = 0; this.lastWarn = 0; this.lastSave = 0;
    const sp = parseFloat(lsGet(SPDK)); this.speed = SPEEDS.includes(sp) ? sp : 1;
    this.diff = Math.max(0, Math.min(2, parseInt(lsGet(DIFFK) || '1', 10) || 0));
    this.reports = lsGet(REPK) !== '0';   // open the battle panel by itself when my troops fight
    G.ai = { month: runAI, tactics: aiTactics };
    V.setIcons(G.F.map(f => shieldSVG(f.emblem, 30)), Object.fromEntries(Object.keys(UCLASS).map(c => [c, classSVG(c, '#f1e4c4', 26)])));
    G.on((t, d) => this.onGame(t, d));
    $('mNew').onclick = () => this.showChapters();
    $('mCont').onclick = () => this.continueGame();
    $('mCodex').onclick = () => this.codex();
    $('mHelp').onclick = () => this.help();
    $('mCred').onclick = () => this.credits();
    $('bEnd').onclick = () => this.skip();
    $('tPause').onclick = () => this.togglePause();
    $('tSpeed').onclick = () => this.speedMenu();
    $('bDip').onclick = () => this.openDiplomacy();
    $('bHero').onclick = () => this.openHeroes();
    $('bGoal').onclick = () => this.goalModal();
    $('bMode').onclick = () => this.cycleMapMode();
    $('bMenu').onclick = () => this.gameMenu();
    $('modal').onclick = e => { if (e.target.id === 'modal' && this.modalDismiss && performance.now() - this.modalAt > 400) this.closeModal(); };
    window.onBack = () => this.back();
    document.addEventListener('visibilitychange', () => { if (document.hidden && this.mode === 'play') this.save(); });
    $('mCont').classList.toggle('hidden', !this.hasSave());
    this.updTime();
    this.menuMap();
  }

  hasSave() { return !!lsGet(SAVE); }
  progress() { try { return JSON.parse(lsGet(PROG) || '{}'); } catch (e) { return {}; } }
  markWon(chId, f) { const p = this.progress(); p[chId] = p[chId] || []; if (!p[chId].includes(f)) p[chId].push(f); lsSet(PROG, JSON.stringify(p)); }
  shield(k, size = 26) { const F = this.G.F[k]; return shieldSVG(F.emblem, size); }
  fshield(key, size = 26) { return shieldSVG(FACTIONS[key].emblem, size); }
  modalOpen() { return !$('modal').classList.contains('hidden'); }

  // ------------------------------------------------------------------ menu map: the whole world, painted terrain only
  menuMap() {
    const G = this.G, V = this.V;
    V.setColors(G.F.map(f => f.color));
    V.setInactive(1023); V.setMode('ter');
    V.setOwners(new Int16Array(G.N).fill(G.WILD));
    V.setLabels(this.continentLabels());
    V.setPlaces(G.D.places, null);
    V.setBadges([]); V.setRoutes([]); V.setBattles([]); V.setRoads(null);
  }
  continentLabels() {
    const G = this.G, V = this.V, out = [];
    for (const [key, name] of Object.entries(G.D.continents)) {
      let A = 0, cx = 0, cy = 0; const mem = [];
      G.P.forEach((p, i) => { if (p.k === key) { A += V.areas[i]; cx += p.l[0] * V.areas[i]; cy += p.l[1] * V.areas[i]; mem.push(i); } });
      if (!A) continue; cx /= A; cy /= A;
      const s = Math.sqrt(A);
      out.push({ text: name, x: cx, y: cy, size: Math.min(1.3 * s / Math.max(name.length, 4), 0.32 * s) });
    }
    return out;
  }

  // ------------------------------------------------------------------ screens
  showMenu() {
    this.mode = 'menu'; this.hideAll(); $('chapters').classList.add('hidden'); $('menu').classList.remove('hidden');
    $('mCont').classList.toggle('hidden', !this.hasSave());
    this.menuMap();
  }
  hideAll() {
    ['top', 'bottom', 'banner', 'sheet', 'side', 'battle', 'speeds'].forEach(id => $(id).classList.add('hidden'));
    $('bchips').innerHTML = ''; this.chipSig = '';
    this.closeModal(); this.sel = -1; this.V.sel = -1; this.selCol = 0; this.mv = null; this.target = null; this.btRef = null; this.sheetKind = null;
  }
  showChapters() {
    this.mode = 'chapters'; this.hideAll(); $('menu').classList.add('hidden');
    const prog = this.progress(), box = $('chapters');
    box.innerHTML = `<header><h2>Kampania · 10 tomów sagi</h2><button class="btn small" id="chBack">Wróć</button></header>
      <div class="grid">${CHAPTERS.map(ch => {
        const won = prog[ch.id] || [];
        return `<div class="ch" data-c="${ch.id}"><div class="bk">${esc(ch.book)}</div><h4>${esc(ch.title)}</h4><p>${esc(ch.intro)}</p>
          <div class="won">${won.length ? won.map(f => this.fshield(f, 18)).join('') + `<span>&nbsp;ukończono ${won.length}/${ch.playable.length}</span>` : `<span>${ch.playable.length} frakcje do wyboru</span>`}</div></div>`;
      }).join('')}</div>`;
    box.classList.remove('hidden');
    $('chBack').onclick = () => this.showMenu();
    box.querySelectorAll('[data-c]').forEach(el => el.onclick = () => this.chapterIntro(el.dataset.c));
    this.menuMap();
  }
  chapterIntro(id) {
    const G = this.G, ch = G.chapter(id);
    this.mode = 'chapter'; $('chapters').classList.add('hidden');
    G.newGame(ch.id, ch.playable[0], 1);
    this.previewMap();
    const [x, y, f] = ch.view; this.V.focus(x, y, this.V.worldZoom(f));
    const won = this.progress()[ch.id] || [];
    this.modal(`<h3>${esc(ch.book)}: ${esc(ch.title)}</h3><p class="lore">${esc(ch.intro)}</p>
      <p style="color:var(--mut);margin:10px 0 0">Poziom trudności:</p>
      <div class="row" id="ciDiff">${DIFF.map((d, i) => `<button class="btn small ${i === this.diff ? 'primary' : ''}" data-d="${i}">${d.name}</button>`).join('')}</div>
      <p style="color:var(--mut);font-size:12.5px;margin:4px 0 0" id="ciDiffTxt"></p>
      <p style="color:var(--mut);margin-top:10px">Wybierz stronę konfliktu:</p>
      ${ch.playable.map(f => `<div class="fac">${this.fshield(f, 34)}<div style="flex:1"><b>${esc((ch.names && ch.names[f]) || FACTIONS[f].name)}</b>${won.includes(f) ? ' <span class="tag ally">UKOŃCZONO</span>' : ''}
        <div class="g">🎯 ${esc(ch.goals[f].text)}</div><div class="d">${esc(FACTIONS[f].desc)}</div>
        <div class="row"><button class="btn primary small" data-f="${f}">Graj tą frakcją</button></div></div></div>`).join('')}
      <div class="row"><button class="btn" id="ciBack">Wróć do listy</button><button class="btn" id="ciMap">Obejrzyj mapę</button></div>`, false);
    document.querySelectorAll('#mbox [data-f]').forEach(b => b.onclick = () => this.startGame(ch.id, b.dataset.f));
    const diffTxt = ['Więcej złota i poboru, a wrogowie dają Ci trzy miesiące na przygotowanie.', 'Zalecany: miesiąc spokoju na start, potem pełna wojna.', 'Mniej złota, wróg atakuje od pierwszego dnia i chętniej ryzykuje.'];
    const setDiff = d => { this.diff = d; lsSet(DIFFK, String(d)); document.querySelectorAll('#ciDiff [data-d]').forEach(b => b.classList.toggle('primary', +b.dataset.d === d)); $('ciDiffTxt').textContent = diffTxt[d]; };
    document.querySelectorAll('#ciDiff [data-d]').forEach(b => b.onclick = () => setDiff(+b.dataset.d));
    setDiff(this.diff);
    $('ciBack').onclick = () => this.showChapters();
    $('ciMap').onclick = () => {
      this.closeModal();
      this.banner(`<b>${esc(ch.title)}</b> – podgląd mapy`, `<button class="btn small primary" id="bkCh">Wybór frakcji</button>`);
      $('bkCh').onclick = () => { $('banner').classList.add('hidden'); this.chapterIntro(id); };
    };
  }
  previewMap() {
    const G = this.G, V = this.V;
    V.setColors(G.F.map(f => f.color)); V.setInactive(G.INACTIVE); V.setMode('pol');
    V.setOwners(G.owner); V.setLabels(this.computeLabels(G.owner)); V.setPlaces(G.D.places, G.active);
    V.setBadges([]); V.setRoutes([]); V.setBattles([]); V.setRoads(null);
  }
  startGame(chId, f) {
    const G = this.G;
    G.newGame(chId, f, (Date.now() % 1e9) | 0, this.diff);
    this.lastStart = [chId, f];
    this.enterPlay();
    const cap = G.cs[G.player].capital, l = cap >= 0 ? G.P[cap].l : [G.ch.view[0], G.ch.view[1]];
    this.V.focus(l[0], l[1], Math.max(this.V.worldZoom(G.ch.view[2]) * 1.6, 9));
    this.save();
    this.goalModal(true);
  }
  continueGame() {
    const s = lsGet(SAVE);
    let ok = false;
    try { ok = !!s && this.G.load(s); } catch (e) { console.error(e); ok = false; }
    if (!ok) { this.toast('Nie udało się wczytać zapisu', 'bad'); return; }
    this.lastStart = [this.G.chId, this.G.F[this.G.player].key];
    this.enterPlay();
    const cap = this.G.cs[this.G.player].capital;
    if (cap >= 0) { const l = this.G.P[cap].l; this.V.focus(l[0], l[1], Math.max(this.V.worldZoom(this.G.ch.view[2]) * 1.6, 9)); }
    this.paused = true; this.updTime();   // a loaded game waits for the player
    this.toast('Gra wczytana – czas stoi. Naciśnij ▶, aby go wznowić.');
  }
  enterPlay() {
    const G = this.G;
    this.mode = 'play'; this.hideAll(); $('menu').classList.add('hidden'); $('chapters').classList.add('hidden');
    $('top').classList.remove('hidden'); $('bottom').classList.remove('hidden');
    this.queue = []; this.turnEvents = []; this.btSide.clear(); this.marching.clear(); this.warned.clear();
    this.paused = false; this.ownersDirty = false; G.pending = []; G.offers = [];
    // my side in battles that were going on when the game was saved
    for (const bt of G.battles) for (let s = 0; s < 2; s++) if (bt.side[s].k === G.player || G.sideCols(bt, s).some(c => c.k === G.player)) this.btSide.set(bt.id, s);
    for (const c of G.cols) if (c.k === G.player && c.state === 'march') this.marching.add(c.id);
    this.buildRoads();
    this.V.setMode(this.mapMode === 'ter' ? 'ter' : 'pol');
    this.updTime();
    this.refresh();
  }
  // the road network: one segment per pair of linked province centres (sea crossings marked)
  buildRoads() {
    const G = this.G, segs = [];
    for (let i = 0; i < G.N; i++) {
      if (!G.active[i]) continue;
      for (const j of G.adj[i]) if (j > i || !G.adj[j].includes(i)) { const A = G.P[i].l, B = G.P[j].l; segs.push([A[0], A[1], B[0], B[1], G.isSea(i, j) ? 1 : 0, i, j]); }
    }
    this.roadSegs = segs;
  }

  // ------------------------------------------------------------------ the clock: called every frame by main.js
  tick(dt, now) {
    if (this.mode !== 'play') return;
    const G = this.G, V = this.V;
    V.anim = now / 1000;
    const run = !this.paused && !this.busy && !this.modalOpen() && G.result !== 'lose';
    if (run) {
      let sim = Math.min(dt, 0.1) * this.speed, guard = 0;
      while (sim > 1e-6 && guard++ < 40) { const s = Math.min(STEP, sim); G.step(s); sim -= s; }
      this.afterTime();
    }
    // the armies on the map: redrawn often enough for smooth marching at the chosen speed
    const iv = run ? Math.max(60, Math.min(400, 250 / this.speed)) : 400;
    if (now - this.lastOv > iv) { this.lastOv = now; this.refreshBadges(); }
    if (now - this.lastUi > 300) { this.lastUi = now; this.liveUpdate(now); }
    if (run && now - this.lastSave > 60000) { this.lastSave = now; this.save(); }
  }
  // consequences of the time that just passed: changes of ownership, the new month, messages waiting in the queue
  afterTime() {
    const G = this.G;
    if (this.ownersDirty) { this.ownersDirty = false; this.refreshOwners(); this.refreshHUD(); if (this.checkEnd()) return; }
    if (G.pending.length) this.monthDone();
    else if (this.queue.length && !this.modalOpen() && !this.recording) this.next();
  }
  monthDone() {
    const G = this.G;
    for (const p of G.pending) {
      for (const e of p.evs) this.queue.push({ type: 'event', ...e });
      if (p.card) this.queue.push({ type: 'card', ...p.card });
    }
    G.pending = [];
    for (const o of G.offers || []) this.queue.push(o);
    G.offers = [];
    this.save(); this.refresh();
    if (!this.recording) { this.toast(`📅 ${G.date()}`, '', 'month'); this.next(); }
  }
  // the panels that follow live events (several times a second)
  liveUpdate(now) {
    const G = this.G;
    this.updClock();
    // the source of the order being prepared: an army that went into battle or was destroyed, a province that was lost
    if (this.mv) {
      const src = this.mv.src, c = src.col ? G.colById(src.col) : null;
      if (src.col && (!c || (c.state !== 'march' && c.state !== 'halt'))) {
        this.cancelMove(false);
        this.toast(!c ? 'Tej armii już nie ma – rozkaz przerwany' : c.state === 'battle' ? '⚔️ Armia weszła do bitwy – rozkaz przerwany' : 'Armia ucieka – rozkaz przerwany', 'bad');
      } else if (!src.col && G.owner[src.prov] !== G.player) { this.cancelMove(false); this.toast(`🔥 ${G.P[src.prov].n} utracona – rozkaz przerwany`, 'bad'); }
    }
    if (now - this.lastHud > 1000) this.refreshHUD();
    if (this.selCol) {
      const c = G.colById(this.selCol);
      if (!c || !G.colSeen(c, G.player, G.vision(G.player))) this.selectCol(0); else if (this.sheetKind === 'col') this.showColumn(c);
    } else if (this.sel >= 0 && this.sheetKind === 'prov') this.showProvince(this.sel, false);
    if (this.btRef) this.renderBattle(false);
    this.renderChips();
    if (now - this.lastWarn > 1000) { this.lastWarn = now; this.warnEnemies(); }
  }
  // enemy armies that cross into my lands are announced once
  warnEnemies() {
    const G = this.G, me = G.player;
    if (this.recording) return;
    const live = new Set();
    for (const c of G.cols) {
      live.add(c.id);
      if (c.k === me || this.warned.has(c.id) || !G.hostile(me, c.k) || !total(c.list) || c.state === 'rout') continue;
      const p = G.colProv(c);
      if (G.owner[p] !== me && !(c.state === 'march' && c.dest >= 0 && G.owner[c.dest] === me && G.friend(me, G.owner[p]))) continue;
      this.warned.add(c.id);
      this.toast(`⚠️ ${G.sname(c.k)}: wroga armia (${fmt(total(c.list))} oddz.) w: ${G.P[p].n}`, 'bad');
    }
    if (this.warned.size > 200) for (const id of [...this.warned]) if (!live.has(id)) this.warned.delete(id);
  }
  togglePause() { this.paused = !this.paused; $('speeds').classList.add('hidden'); this.updTime(); }
  speedMenu() {
    const box = $('speeds');
    if (!box.classList.contains('hidden')) { box.classList.add('hidden'); return; }
    box.innerHTML = `<span>Tempo czasu</span>` + SPEEDS.map(v => `<button class="btn small ${v === this.speed ? 'primary' : ''}" data-v="${v}">${spdTxt(v)}</button>`).join('');
    box.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { this.setSpeed(+b.dataset.v); box.classList.add('hidden'); });
    box.classList.remove('hidden');
  }
  setSpeed(v) { this.speed = v; lsSet(SPDK, String(v)); this.paused = false; this.updTime(); this.toast(`Tempo czasu: ${spdTxt(v)} – miesiąc trwa ${fmtT(MONTH_S / v)}`); }
  updTime() {
    $('tPause').innerHTML = this.paused ? ICON_PLAY : ICON_PAUSE;
    $('tPause').title = this.paused ? 'Wznów czas' : 'Zatrzymaj czas';
    $('tPause').classList.toggle('primary', this.paused);
    $('tSpeed').textContent = spdTxt(this.speed);
    this.updClock();
  }
  updClock() {
    const c = $('hClock'); if (!c) return;
    const G = this.G;
    c.classList.toggle('paused', this.paused);
    $('hBar').style.width = (G.monthFrac() * 100).toFixed(1) + '%';
    $('hLeft').textContent = this.paused ? 'pauza' : fmtT((G.turn + 1) * MONTH_S - G.time);
  }
  // jump straight to the next month: the rest of this one is played out at once
  skip() {
    const G = this.G;
    if (this.busy || G.result === 'lose' || this.mode !== 'play') return;
    if (this.mv) this.cancelMove(false);
    if (this.target) this.cancelTarget();
    $('speeds').classList.add('hidden');
    this.busy = true; $('busy').innerHTML = '<span>Mija miesiąc…</span>'; $('busy').classList.remove('hidden');
    this.turnEvents = []; this.recording = true;
    setTimeout(() => {
      try { G.skipMonth(); } catch (e) { console.error(e); }
      this.recording = false; this.busy = false; $('busy').classList.add('hidden');
      this.ownersDirty = false; this.refreshOwners();
      this.report();
      // a battle of mine still going on: show it
      const live = G.battles.find(b => !b.done && this.involved(b));
      if (live && this.reports && !this.btRef) this.openBattle(live);
      if (G.pending.length) this.monthDone(); else { this.refresh(); this.next(); }
    }, 40);
  }

  // ------------------------------------------------------------------ input
  onTap(sx, sy) {
    const G = this.G, V = this.V;
    if (this.mode !== 'play') return;
    $('speeds').classList.add('hidden');
    if (this.target) {
      const p = V.pick(sx, sy);
      if (p >= 0 && this.target.list.includes(p)) this.spellAt(p); else this.cancelTarget();
      return;
    }
    const hit = V.hitTest(sx, sy);
    if (this.mv) {
      const tg = this.goalAt(sx, sy, hit);
      if (tg) this.moveDialog(this.mv.src, tg); else this.toast('Tam nie da się pomaszerować');
      return;
    }
    if (hit) {
      if (hit.kind === 'battle') { const b = G.battles.find(x => x.id === hit.id); if (b) { this.openBattle(b); return; } }
      if (hit.kind === 'col' && G.colById(hit.id)) { this.selectCol(hit.id); return; }
      if (hit.kind === 'gar' && hit.prov >= 0) { this.select(hit.prov); return; }
    }
    const p = V.pick(sx, sy);
    if (p < 0) { this.select(-1); return; }
    if (!G.active[p]) { this.select(-1); this.toast(`${G.P[p].n} – poza obszarem tego rozdziału`); return; }
    this.select(p);
  }
  // what a tap points at while choosing a goal: a battle, an army, a centre or a point on a road, or a province
  goalAt(sx, sy, hit) {
    const G = this.G, V = this.V, src = this.mv.src;
    if (hit && hit.kind === 'battle') { const bt = G.battles.find(b => b.id === hit.id && !b.done); if (bt) return { kind: 'battle', bt, goal: this.atGoal(bt.at) }; }
    if (hit && hit.kind === 'col') {
      const c = G.colById(hit.id);
      if (c && c.id !== src.col) return { kind: 'col', col: c, goal: c.b < 0 ? { node: c.a } : { a: c.a, b: c.b, t: c.t } };
    }
    // the road network comes before the garrison badges (they cover the roads near the centres): a centre within
    // 10 px, otherwise a point on a road within 12 px, otherwise a centre within 18 px
    if (V.zoom >= 3) {
      let bn = -1, dn = 18, be = null, de = 12;
      for (const s of this.roadSegs) {
        const [ax, ay] = V.mapToScreen(s[0], s[1]), [bx, by] = V.mapToScreen(s[2], s[3]);
        if (Math.max(ax, bx) < sx - 20 || Math.min(ax, bx) > sx + 20 || Math.max(ay, by) < sy - 20 || Math.min(ay, by) > sy + 20) continue;
        const da = Math.hypot(sx - ax, sy - ay), db = Math.hypot(sx - bx, sy - by);
        if (da < dn) { dn = da; bn = s[5]; }
        if (db < dn) { dn = db; bn = s[6]; }
        const vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy;
        if (L2 < 1) continue;
        const t = Math.max(0, Math.min(1, ((sx - ax) * vx + (sy - ay) * vy) / L2));
        const d = Math.hypot(sx - (ax + vx * t), sy - (ay + vy * t));
        if (d < de) { de = d; be = { a: s[5], b: s[6], t }; }
      }
      if (bn >= 0 && dn <= 10) return { kind: 'node', prov: bn, goal: { node: bn } };
      if (be) {
        if (be.t < 0.06) return { kind: 'node', prov: be.a, goal: { node: be.a } };
        if (be.t > 0.94) return { kind: 'node', prov: be.b, goal: { node: be.b } };
        return { kind: 'edge', goal: { a: be.a, b: be.b, t: be.t } };
      }
      if (bn >= 0) return { kind: 'node', prov: bn, goal: { node: bn } };
    }
    if (hit && hit.kind === 'gar' && hit.prov >= 0) return { kind: 'node', prov: hit.prov, goal: { node: hit.prov } };
    const p = V.pick(sx, sy);
    if (p >= 0 && G.active[p]) return { kind: 'node', prov: p, goal: { node: p } };
    return null;
  }
  atGoal(at) { return at.b < 0 ? { node: at.a } : { a: at.a, b: at.b, t: at.t }; }
  back() {
    if (!$('speeds').classList.contains('hidden')) { $('speeds').classList.add('hidden'); return true; }
    if (this.modalOpen()) {
      // a unit card opened from another dialog goes back to that dialog
      if (this.modalUp) { const f = this.modalUp; this.modalUp = null; f(); return true; }
      if (this.modalDismiss !== false) this.closeModal();
      return true;
    }
    if (!$('side').classList.contains('hidden')) { $('side').classList.add('hidden'); return true; }
    if (this.target) { this.cancelTarget(); return true; }
    if (this.mv) { this.cancelMove(); return true; }
    if (this.btRef) { this.closeBattle(); return true; }
    if (!$('sheet').classList.contains('hidden')) { this.select(-1); this.selectCol(0); return true; }
    if (this.mode === 'chapter') { $('banner').classList.add('hidden'); this.showChapters(); return true; }
    if (this.mode === 'chapters') { this.showMenu(); return true; }
    if (this.mode === 'play') { this.gameMenu(); return true; }
    return false;
  }

  // ------------------------------------------------------------------ province panel
  select(p) {
    this.sel = p; this.V.sel = p; this.V.dirty = true;
    if (p >= 0 && this.selCol) { this.selCol = 0; this.refreshBadges(); }
    if (p < 0) { if (this.sheetKind === 'prov') { $('sheet').classList.add('hidden'); this.sheetKind = null; } return; }
    if (!this.fitsBoth() && this.btRef) this.closeBattle();
    this.showProvince(p);
    this.ensureVisible(p, true);
  }
  status(k) {
    const G = this.G, me = G.player;
    if (k === me) return '';
    if (k === G.WILD) return '<span class="tag truce">DZICZ</span>';
    let s = '';
    if (G.cs[k].monster) s += '<span class="tag mon">POTWÓR</span> ';
    if (G.atWar(me, k)) s += '<span class="tag war">WOJNA</span> ';
    else if (G.allied(me, k)) s += '<span class="tag ally">SOJUSZ</span> ';
    else if (G.truceLeft(me, k)) s += `<span class="tag truce">ROZEJM ${G.truceLeft(me, k)}</span> `;
    return s;
  }
  heroChips(list, me) {
    return list.map(h => `<span class="hchip ${this.G.wounded(h) ? 'wnd' : ''} ${h.f !== me ? 'enemy' : ''}" data-h="${h.key}">${TYPE_ICON[HEROES[h.key].type]} ${esc(HEROES[h.key].name)}${this.G.wounded(h) ? ` (${woundPL(h.key)})` : ''}</span>`).join('');
  }
  bindChips(root) { root.querySelectorAll('[data-h]').forEach(el => el.onclick = e => { e.stopPropagation(); this.heroCard(el.dataset.h); }); }
  canStartMove(p) { const G = this.G; return G.movable(p) > 0 || G.heroesAt(p, G.player).some(h => G.canHeroMove(h)); }
  sigil(U, size = 18) { const em = FACTIONS[U.f].emblem; return shieldSVG([U.sym || em[0], em[1], em[2]], size); }
  // troop chips; hidden: only the kinds of troops are known, not their numbers
  troopChips(p, list, lockOf, hidden = false) {
    const G = this.G;
    return `<div class="troops">${list.map(([u, c]) => {
      const U = G.U[u], lk = lockOf ? lockOf(u) : 0;
      return `<span class="tchip" data-u="${u}" data-k="${G.fidx[U.f]}">${classTile(U.c, 22)}${hidden ? '' : `<b>${fmt(c)}</b>`}<span>${esc(U.n)}</span>${lk ? `<i title="szkolą się lub odpoczywają">⏳${fmt(lk)}</i>` : ''}</span>`;
    }).join('')}</div>`;
  }
  bindTroops(root) { root.querySelectorAll('.tchip[data-u]').forEach(el => el.onclick = e => { e.stopPropagation(); this.unitInfo(+el.dataset.u, +el.dataset.k); }); }
  unitInfo(u, k) {
    const G = this.G, U = G.U[u], st = G.unitStr(k, u), back = this.modalBack;
    const own = k === G.player && !G.T(k).noRecruit && U.c !== 'mon';
    this.modal(`<h3>${this.sigil(U, 30)}${classTile(U.c, 30)} ${esc(U.n)}</h3>
      <p style="color:var(--gold2)">${esc(U.C.name)} · ${esc(G.F[k].name)}</p>
      <p class="lore" style="font-size:15px">${esc(U.d)}</p>
      <div class="stats">
        <div class="stat"><b>${st.atk.toFixed(2).replace('.', ',')}</b><span>atak oddziału</span></div>
        <div class="stat"><b>${st.def.toFixed(2).replace('.', ',')}</b><span>obrona oddziału</span></div>
        ${own ? `<div class="stat"><b>${G.unitCost(k, u).toFixed(1).replace('.', ',')}</b><span>koszt (złoto)</span></div>` : ''}
        <div class="stat"><b>${G.unitUpkeep(k, u).toFixed(2).replace('.', ',')}</b><span>żołd / miesiąc</span></div>
        <div class="stat"><b>${Math.round(G.speedOf([[u, 1]], 0) * 100)}%</b><span>tempo marszu</span></div>
      </div>
      <p style="color:var(--mut);font-size:13.5px">${esc(U.C.info)}</p>
      <div class="row"><button class="btn" id="uiOk">${back ? 'Wróć' : 'Zamknij'}</button></div>`);
    this.modalUp = back;
    $('uiOk').onclick = () => { if (back) back(); else this.closeModal(); };
  }
  liveBattleAt(p) { return this.G.battles.find(b => !b.done && b.prov === p && (this.btSide.has(b.id) || this.G.vision(this.G.player)[p])); }
  // force: rebuild the panel; otherwise only when something shown in it changed (the training countdown ticks in place)
  showProvince(p, force = true) {
    const G = this.G, P = G.P[p], k = G.owner[p], me = G.player, mine = k === me;
    const seen = !!G.vision(me)[p];
    const heroes = seen ? G.heroesAt(p) : [];
    const train = mine && G.locked[p] > 0 ? Math.max(0, G.trainUntil[p] - G.time) : 0;
    const bt = this.liveBattleAt(p);
    const sig = [p, k, G.army[p], G.locked[p], heroes.map(h => h.key + G.wounded(h)).join(), G.fort[p], seen, G.turn, Math.floor(G.cs[me].gold), bt ? bt.id : 0].join('|');
    if (!force && sig === this.sheetSig) {
      const t = $('pTrain'); if (t) t.textContent = fmtT(train);
      const b = $('pBt'); if (b && bt) b.textContent = fmtT(bt.end - G.time);
      return;
    }
    this.sheetSig = sig; this.sheetKind = 'prov';
    const s = $('sheet'); s.classList.remove('hidden');
    const cap = k !== G.WILD && G.cs[k].capital === p;
    const mages = mine ? G.heroesAt(p, me).filter(h => G.mageOk(h)) : [];
    const assassins = mine ? G.heroesAt(p, me).filter(h => G.assassinReady(h) && G.assassinTargets(h).length) : [];
    const comp = seen ? G.comp(p) : [];
    s.innerHTML = `<h2>${this.shield(k, 26)}${esc(P.n)}${cap ? ' <span title="siedziba władzy">★</span>' : ''}<button class="x" id="sx">×</button></h2>
      <div class="sub">${esc(G.fname(k))} ${this.status(k)}· ${TERRAIN_PL[P.t] || P.t}, ${KIND_PL[P.kind] || ''}${G.fort[p] ? ` · 🏰 umocnienia ${G.fort[p]}/${FORT_MAX}` : ''}${P.ot ? ' · <span style="color:#e3b26b">otataral – magia nie działa</span>' : ''}${G.held[p] < 24 ? ' · <span style="color:#e3b26b">ziemia świeżo zdobyta</span>' : ''}</div>
      <div class="stats">
        <div class="stat"><b>${people(P.p)}</b><span>ludność</span></div>
        <div class="stat"><b>${k === G.WILD ? '—' : G.provIncome(p).toFixed(1).replace('.', ',')}</b><span>złoto / mies.</span></div>
        <div class="stat"><b>${seen ? fmt(G.army[p]) : '?'}</b><span>oddziały${mine && G.locked[p] ? ` (${G.movable(p)} gotowe)` : ''}</span></div>
        <div class="stat"><b>${seen ? fmt(G.defense(p)) : '?'}</b><span>siła obrony</span></div>
      </div>
      ${train > 0 ? `<div class="sub">⏳ Rekruci i wojska po walce będą gotowe do marszu za <b id="pTrain">${fmtT(train)}</b></div>` : ''}
      ${bt ? `<div class="sub" style="color:#ef8a73">⚔️ Trwa ${bt.kind === 'assault' ? 'szturm' : 'bitwa'} – jeszcze <b id="pBt">${fmtT(bt.end - G.time)}</b></div>` : ''}
      ${comp.length ? this.troopChips(p, comp, mine ? u => G.lockT[p * G.UT + u] : null) : ''}
      ${!seen ? `<div class="sub">🌫️ Wojska nieznane – nie masz tu oczu. Zobaczysz je, gdy dotrze tu Twoja armia.</div>` : ''}
      ${heroes.length ? `<div class="row">${this.heroChips(heroes, me)}</div>` : ''}
      <div class="row" id="pAct"></div>`;
    $('sx').onclick = () => this.select(-1);
    this.bindChips(s); this.bindTroops(s);
    const act = $('pAct');
    const btBtn = bt ? `<button class="btn danger" id="pBattle">⚔️ Bitwa</button>` : '';
    if (mine) {
      const fl = G.fort[p], fortTxt = fl >= FORT_MAX ? '🏰 Mury: maks.' : `🏰 ${fl ? 'Rozbuduj mury' : 'Umocnij'} (${FORT_COST[fl]} zł)`;
      act.innerHTML = `${btBtn}<button class="btn" id="bRec" ${G.T(me).noRecruit ? 'disabled' : ''}>🛡️ Rekrutuj</button>
        <button class="btn primary" id="bMove" ${this.canStartMove(p) ? '' : 'disabled'}>🧭 Wymarsz</button>
        ${mages.length ? `<button class="btn magic" id="bSpell">✨ Czary</button>` : ''}
        ${assassins.length ? `<button class="btn danger" id="bAss">🗡️ Zamach</button>` : ''}
        <button class="btn" id="bFort" ${G.canFort(me, p) ? '' : 'disabled'}>${fortTxt}</button>`;
      $('bRec').onclick = () => this.recruitDialog(p);
      $('bMove').onclick = () => this.startMove({ prov: p });
      if ($('bSpell')) $('bSpell').onclick = () => this.spellDialog(p);
      if ($('bAss')) $('bAss').onclick = () => this.assassinDialog(assassins[0]);
      $('bFort').onclick = () => {
        if (G.buildFort(me, p)) this.toast(`${P.n}: umocnienia poziom ${G.fort[p]} – obrona +${Math.round(FORT_DEF * 100 * G.fort[p])}%`, 'good');
        this.refresh(); this.showProvince(p);
      };
    } else {
      act.innerHTML = btBtn + (k !== G.WILD ? `<button class="btn" id="bCt">${this.shield(k, 18)} ${esc(G.sname(k))}</button>` : '') +
        (G.hostile(me, k) ? `<button class="btn danger" id="bAtt">⚔️ Atakuj</button>` : '');
      if ($('bCt')) $('bCt').onclick = () => this.factionCard(k);
      if ($('bAtt')) $('bAtt').onclick = () => this.pickSource({ kind: 'node', prov: p, goal: { node: p } }, `Atak: ${P.n}`);
    }
    if ($('pBattle')) $('pBattle').onclick = () => this.openBattle(bt);
  }

  // ------------------------------------------------------------------ army (column) panel
  selectCol(id) {
    const G = this.G, c = id ? G.colById(id) : null;
    this.selCol = c ? c.id : 0;
    if (!c) { if (this.sheetKind === 'col') { $('sheet').classList.add('hidden'); this.sheetKind = null; } }
    else {
      this.sel = -1; this.V.sel = -1; this.V.dirty = true;
      if (!this.fitsBoth() && this.btRef) this.closeBattle();
      this.showColumn(c, true);
      const [x, y] = G.colPos(c); this.aim(x, y, true);
    }
    this.refreshBadges();
  }
  colWhere(c) { const G = this.G; return c.b < 0 ? G.P[c.a].n : `${G.P[c.a].n} – ${G.P[c.b].n}`; }
  destName(c) {
    const G = this.G;
    if (c.dest >= 0) return G.P[c.dest].n;
    if (c.stop) return `droga ${G.P[c.stop.a].n} – ${G.P[c.stop.b].n}`;
    return this.colWhere(c);
  }
  colStatus(c) {
    const G = this.G, mine = c.k === G.player;
    if (c.state === 'battle') {
      const bt = G.battles.find(b => b.id === c.bt);
      return `⚔️ W bitwie: ${esc(G.P[bt ? bt.prov : G.colProv(c)].n)}${bt ? ` · jeszcze <b>${fmtT(bt.end - G.time)}</b>` : ''}`;
    }
    if (!mine) return c.state === 'halt' ? `Stoi: ${esc(this.colWhere(c))}` : c.state === 'rout' ? `Ucieka: ${esc(this.colWhere(c))}` : `W marszu: ${esc(this.colWhere(c))}`;
    if (c.state === 'march') return `🧭 Cel: <b>${esc(this.destName(c))}</b> · dotrze za <b>${fmtT(G.colETA(c))}</b>`;
    if (c.state === 'rout') return `🏳️ Odwrót do: <b>${esc(this.destName(c))}</b> · ${fmtT(G.colETA(c))} – w odwrocie armia nie słucha rozkazów`;
    return `✋ Stoi i czeka: ${esc(this.colWhere(c))}${c.b >= 0 ? ' (na drodze)' : ''}`;
  }
  showColumn(c, force = false) {
    const G = this.G, me = G.player, mine = c.k === me, n = total(c.list), hs = G.colHeroes(c);
    const sig = [c.id, c.state, n, hs.map(h => h.key).join(), c.dest, c.stop ? `${c.stop.a}-${c.stop.b}` : ''].join('|');
    if (!force && sig === this.sheetSig) { const e = $('cSt'); if (e) e.innerHTML = this.colStatus(c); return; }
    this.sheetSig = sig; this.sheetKind = 'col';
    const s = $('sheet'); s.classList.remove('hidden');
    s.innerHTML = `<h2>${this.shield(c.k, 26)}${mine ? 'Twoja armia' : `Armia: ${esc(G.sname(c.k))}`} ${this.status(c.k)}<button class="x" id="sx">×</button></h2>
      <div class="sub" id="cSt">${this.colStatus(c)}</div>
      <div class="stats">
        <div class="stat"><b>${fmt(n)}</b><span>oddziały</span></div>
        <div class="stat"><b>${Math.round(c.sp * 100)}%</b><span>tempo marszu</span></div>
        <div class="stat"><b>${esc(G.P[G.colProv(c)].n)}</b><span>położenie</span></div>
      </div>
      ${c.list.length ? this.troopChips(-1, c.list.slice().sort((a, b) => b[1] - a[1])) : '<div class="sub">sami bohaterowie, bez wojska</div>'}
      ${hs.length ? `<div class="row">${this.heroChips(hs, me)}</div>` : ''}
      <div class="row" id="pAct"></div>`;
    $('sx').onclick = () => this.selectCol(0);
    this.bindChips(s); this.bindTroops(s);
    const act = $('pAct');
    if (mine) {
      if (c.state === 'march' || c.state === 'halt') {
        act.innerHTML = `<button class="btn primary" id="cGo">🧭 Nowy cel</button>
          ${c.state === 'march' ? '<button class="btn" id="cStop">✋ Stój</button>' : ''}
          <button class="btn" id="cHome">🏠 Do prowincji</button>`;
        $('cGo').onclick = () => this.startMove({ col: c.id });
        if ($('cStop')) $('cStop').onclick = () => { G.haltCol(c); this.marching.delete(c.id); this.toast('✋ Armia staje i czeka'); this.refreshBadges(); this.afterOrder(c); };
        $('cHome').onclick = () => {
          const r = G.orderCol(c, { pred: j => G.owner[j] === me });
          if (!r) { this.toast('Nie ma drogi do żadnej Twojej prowincji', 'bad'); return; }
          this.marching.add(r.id); this.toast(`🏠 Armia wraca: ${this.destName(r)} · ${fmtT(G.colETA(r))}`); this.refreshBadges(); this.afterOrder(r);
        };
      } else if (c.state === 'battle') {
        act.innerHTML = '<button class="btn danger" id="cBt">⚔️ Bitwa</button>';
      } else act.innerHTML = '<span class="sub">Armia w odwrocie wykona rozkazy dopiero w bezpiecznej prowincji.</span>';
    } else {
      act.innerHTML = `<button class="btn" id="cFac">${this.shield(c.k, 18)} ${esc(G.sname(c.k))}</button>` +
        (c.state === 'battle' ? '<button class="btn danger" id="cBt">⚔️ Bitwa</button>' : G.hostile(me, c.k) ? '<button class="btn danger" id="cAtt">⚔️ Atakuj</button>' : '');
      $('cFac').onclick = () => this.factionCard(c.k);
      if ($('cAtt')) $('cAtt').onclick = () => this.pickSource({ kind: 'col', col: c, goal: c.b < 0 ? { node: c.a } : { a: c.a, b: c.b, t: c.t } }, `Atak na armię: ${G.sname(c.k)}`);
    }
    if ($('cBt')) $('cBt').onclick = () => { const bt = G.battles.find(b => b.id === c.bt); if (bt) this.openBattle(bt); };
  }
  // after an order the panel follows the army (it may have merged into a garrison)
  afterOrder(c) { if (c && !c.gone && this.G.colById(c.id)) this.selectCol(c.id); else this.selectCol(0); }

  recruitDialog(p, sel) {
    const G = this.G, me = G.player, cs = G.cs[me];
    const list = G.recruitable(me);
    if (!list.length) { this.toast('Ta frakcja nie może werbować wojsk'); return; }
    if (sel === undefined || !list.includes(sel)) sel = list.includes(this.lastRec) ? this.lastRec : list[0];
    this.lastRec = sel;
    const U = G.U[sel], cost = G.unitCost(me, sel);
    const max = Math.max(0, Math.min(Math.floor(cs.gold / cost), Math.floor(cs.manpower)));
    const opts = [1, 5, 10, 20].filter(n => n < max);
    this.modal(`<h3>🛡️ Rekrutacja: ${esc(G.P[p].n)}</h3>
      <p style="color:var(--mut);font-size:13.5px;margin-top:0">Skarb: <b style="color:var(--txt)">${fmt(cs.gold)}</b> złota · pobór: <b style="color:var(--txt)">${fmt(cs.manpower)}</b>. Rekruci szkolą się przez minutę (przy tempie 1×), potem mogą wyruszyć. Od razu bronią prowincji.</p>
      <div class="dgrid"><div class="dl"><div class="ulist">${list.map(u => {
        const X = G.U[u], st = G.unitStr(me, u);
        return `<div class="urow ${u === sel ? 'on' : ''}" data-u="${u}">${classTile(X.c, 30)}${this.sigil(X, 22)}<span class="tn">${esc(X.n)}<small>${esc(X.C.name)} · atak ${st.atk.toFixed(1).replace('.', ',')} · obrona ${st.def.toFixed(1).replace('.', ',')}</small></span><b>${G.unitCost(me, u).toFixed(1).replace('.', ',')}</b></div>`;
      }).join('')}</div></div><div class="dr">
      <p class="lore" style="font-size:14px;margin:8px 0 2px">${esc(U.d)}</p>
      <p style="color:var(--mut);font-size:12.5px;margin:2px 0 6px">${esc(U.C.info)} Żołd ${G.unitUpkeep(me, sel).toFixed(2).replace('.', ',')} zł / mies. Tempo marszu ${Math.round(G.speedOf([[sel, 1]], 0) * 100)}%.</p>
      <input type="range" id="rN" min="1" max="${Math.max(1, max)}" value="${Math.max(1, Math.min(10, max))}" ${max ? '' : 'disabled'}>
      <div class="row" style="margin-top:2px">${opts.map(n => `<button class="btn small" data-n="${n}">${n}</button>`).join('')}${max ? `<button class="btn small" data-n="${max}">Maks. ${max}</button>` : '<span style="color:#ef8a73">Brak złota lub poboru</span>'}</div>
      <p id="rInfo"></p>
      <div class="row stick"><button class="btn primary" id="rGo" ${max ? '' : 'disabled'}>Rekrutuj</button><button class="btn" id="rNo">Anuluj</button></div></div></div>`, true, true);
    const on = document.querySelector('#mbox .urow.on'); if (on) on.scrollIntoView({ block: 'nearest' });
    const upd = () => { const n = +$('rN').value; $('rInfo').innerHTML = `${fmt(n)} × ${esc(U.n)} · koszt <b>${fmt(n * cost)}</b> złota · żołd +${(n * G.unitUpkeep(me, sel)).toFixed(1).replace('.', ',')} / mies.`; };
    $('rN').oninput = upd; upd();
    document.querySelectorAll('#mbox [data-n]').forEach(b => b.onclick = () => { $('rN').value = b.dataset.n; upd(); });
    document.querySelectorAll('#mbox .urow').forEach(el => el.onclick = () => this.recruitDialog(p, +el.dataset.u));
    $('rNo').onclick = () => this.closeModal();
    $('rGo').onclick = () => {
      const n = G.recruit(me, p, +$('rN').value, sel);
      this.closeModal();
      if (n) this.toast(`Zrekrutowano ${fmt(n)} × ${U.n} w: ${G.P[p].n} – szkolenie potrwa minutę`, 'good');
      this.refresh(); this.showProvince(p);
    };
  }

  // ------------------------------------------------------------------ marching orders
  startMove(src) {
    const G = this.G, me = G.player;
    if (this.target) this.cancelTarget();
    let label;
    if (src.col) {
      const c = G.colById(src.col); if (!c) return;
      this.selCol = c.id;
      label = `🧭 Nowy cel dla armii (${fmt(total(c.list))} oddz.)`;
    } else {
      const p = src.prov, n = G.movable(p), hs = G.heroesAt(p, me).filter(h => G.canHeroMove(h)).length;
      this.sel = p; this.V.sel = p;
      label = `🧭 Wymarsz z <b>${esc(G.P[p].n)}</b> (${fmt(n)} oddz.${hs ? `, bohaterowie: ${hs}` : ''})`;
    }
    this.mv = { src };
    $('sheet').classList.add('hidden'); this.sheetKind = null;
    if (!this.fitsBoth() && this.btRef) this.closeBattle();
    this.banner(`${label} – wskaż cel: prowincję, miejsce na drodze, armię albo bitwę`, `<button class="btn small" id="bCan">Anuluj</button>`);
    $('bCan').onclick = () => this.cancelMove();
    this.V.setRoads(this.roadSegs);
    if (src.col) { const [x, y] = G.colPos(G.colById(src.col)); this.aim(x, y, true); } else this.ensureVisible(src.prov);
    this.refreshMap();
  }
  // restore: bring back the panel of the army or province the order was meant for
  cancelMove(restore = true) {
    if (!this.mv) return;
    const src = this.mv.src;
    this.mv = null; $('banner').classList.add('hidden'); this.V.setRoads(null); this.V.dirty = true;
    this.refreshMap();
    if (!restore) return;
    if (src.col) { if (this.G.colById(src.col)) this.selectCol(src.col); }
    else if (this.G.owner[src.prov] === this.G.player) this.select(src.prov);
  }
  sideLayout() { return window.matchMedia('(orientation: landscape) and (max-height: 560px)').matches; }
  // a phone held sideways docks the province panel on the left and the battle panel on the right: both stay open only
  // when enough map is left between them
  fitsBoth() { const w = this.V.w; return this.sideLayout() && w - Math.min(w * 0.5, 460) - Math.min(w * 0.42, 400) - 32 >= 260; }
  // bring a map point into the part of the screen that no panel covers
  aim(x, y, keepZoom = true) {
    const V = this.V;
    let L = 0, R = V.w, T = 70, B = V.h - 70;
    const side = this.sideLayout(), sh = $('sheet'), bp = $('battle');
    if (!sh.classList.contains('hidden')) { if (side) L = Math.min(V.w * 0.5, 460) + 16; else B = Math.min(B, sh.getBoundingClientRect().top); }
    if (!bp.classList.contains('hidden')) { if (side) R = V.w - Math.min(V.w * 0.42, 400) - 16; else B = Math.min(B, bp.getBoundingClientRect().top); }
    if (B - T < 80) B = T + 80;
    const [sx, sy] = V.mapToScreen(x, y), mx = (R - L) * 0.12, my = (B - T) * 0.12;
    if (sx >= L + mx && sx <= R - mx && sy >= T + my && sy <= B - my) return;
    if (!keepZoom) V.zoom = Math.max(V.zoom, 9);
    V.clamp();
    V.cx = x - ((L + R) / 2 - V.w / 2) / V.zoom; V.cy = y - ((T + B) / 2 - V.h / 2) / V.zoom;
    V.clamp(); V.dirty = true;
  }
  ensureVisible(p, keepZoom = false) { const l = this.G.P[p].l; this.aim(l[0], l[1], keepZoom); }
  // own garrisons and armies that can reach a goal, the fastest first
  pickSource(tg, title, opts = {}) {
    const G = this.G, me = G.player, rows = [];
    const deadline = tg.kind === 'battle' ? tg.bt.end - G.time : 0;
    for (let i = 0; i < G.N; i++) {
      if (G.owner[i] !== me || (tg.kind === 'node' && tg.prov === i)) continue;
      const mv = G.movComp(i), n = total(mv);
      if (!n) continue;
      const hs = G.heroesAt(i, me).filter(h => G.canHeroMove(h)).length;
      const st = { a: i, b: -1, t: 0 }, mul = G.speedOf(mv, hs), r = G.route(me, st, tg.goal, { mul });
      if (r) rows.push({ src: { prov: i }, name: G.P[i].n, sub: `${fmt(n)} oddz. gotowych${hs ? ` · bohaterowie: ${hs}` : ''}`, eta: G.routeTime(st, r, mul) });
    }
    for (const c of G.cols) {
      if (c.k !== me || (c.state !== 'march' && c.state !== 'halt') || (tg.kind === 'col' && tg.col === c) || !total(c.list)) continue;
      const r = G.route(me, c, tg.goal, { mul: c.sp });
      if (r) rows.push({ src: { col: c.id }, name: `Armia: ${this.colWhere(c)}`, sub: `${fmt(total(c.list))} oddz. · ${c.state === 'march' ? 'w marszu' : 'czeka'}`, eta: G.routeTime(c, r, c.sp) });
    }
    rows.sort((a, b) => a.eta - b.eta);
    const top = rows.slice(0, 14);
    this.modal(`<h3>${tg.kind === 'battle' ? '➕' : '⚔️'} ${esc(title)}</h3>
      <p style="color:var(--mut);font-size:13.5px;margin-top:0">Skąd wyruszyć? Czas marszu przy tempie 1×${deadline ? ` · bitwa potrwa jeszcze <b style="color:var(--txt)">${fmtT(deadline)}</b>` : ''}.</p>
      <div>${top.map((r, x) => `<div class="item" data-x="${x}"><span class="nm">${esc(r.name)}<small>${r.sub}</small></span>${deadline ? (r.eta <= deadline ? '<span class="tag ally">ZDĄŻY</span>' : '<span class="tag truce">ZA DALEKO</span>') : ''}<b class="eta">${fmtT(r.eta)}</b></div>`).join('') || '<p style="color:var(--mut)">Żadne Twoje gotowe wojska nie mogą tam dotrzeć.</p>'}</div>
      <div class="row"><button class="btn" id="psNo">Anuluj</button></div>`);
    $('psNo').onclick = () => this.closeModal();
    document.querySelectorAll('#mbox [data-x]').forEach(el => el.onclick = () => { const r = top[+el.dataset.x]; this.moveDialog(r.src, tg, opts); });
  }
  // the attack on a province as the battle will count it (and the chance to win it)
  assaultOdds(k, list, heroes, j, sea) {
    const G = this.G, P = G.P[j], town = P.kind === 'city' || P.kind === 'town', o = G.owner[j];
    const noMagic = G.noMagicAt(j, heroes.concat(G.heroesAt(j, o)));
    const b = G.heroBonus(heroes, 'atk', town, noMagic);
    let a = G.troopAtk(k, list, j, noMagic, sea) * G.quality(k) * (1 + b.pct) + (total(list) > 0 ? b.flat : 0);
    if (town && G.T(k).munitions) a *= 1 + G.T(k).munitions;
    const d = G.defense(j, heroes);
    return { a, d, quick: G.army[j] <= 0 && a >= 2 * d, p: G.oddsRatio(a / Math.max(d, 0.01)) };
  }
  fieldStr(k, list, heroes, j, hold, attacker) {
    const G = this.G, noMagic = G.noMagicAt(j, heroes);
    let v = (G.troopAtk(k, list, j, noMagic, false, true) + G.troopDefL(k, list, j, noMagic)) * 0.5 * G.quality(k);
    const hb = G.heroBonus(heroes, attacker ? 'atk' : 'def', false, noMagic);
    v = v * (1 + hb.pct) + (total(list) > 0 ? hb.flat : 0);
    if (hold) v *= TERRAIN_DEF[G.P[j].t] || 1;
    return v;
  }
  // src: {prov} a garrison or {col} an army in the field; tg: {kind: node | edge | battle | col, goal, ...}
  moveDialog(src, tg, opts = {}) {
    const G = this.G, me = G.player;
    const col = src.col ? G.colById(src.col) : null, i = col ? -1 : src.prov;
    if (src.col && (!col || (col.state !== 'march' && col.state !== 'halt'))) { this.toast('Ta armia nie przyjmuje teraz rozkazów'); this.cancelMove(); return; }
    if (!col && G.owner[i] !== me) { this.toast('Ta prowincja nie jest już Twoja'); this.cancelMove(); return; }
    if (!col && tg.kind === 'node' && tg.prov === i) { this.toast('Wojska już tu stoją – wskaż inny cel'); return; }
    if (col) G.pruneHeroes(col);
    const avail = col ? col.list.map(e => e.slice()).sort((a, b) => b[1] - a[1]) : G.movComp(i);
    const heroes = col ? G.colHeroes(col) : G.heroesAt(i, me).filter(h => G.canHeroMove(h));
    if (!total(avail) && !heroes.length) { this.toast(col ? 'Ta armia nie ma już żołnierzy' : 'Brak gotowych oddziałów w tej prowincji – rekruci jeszcze się szkolą'); return; }
    const start = col ? { a: col.a, b: col.b, t: col.t } : { a: i, b: -1, t: 0 };
    const vis = G.vision(me), kind = tg.kind;
    let icon = '🧭', title = '', foe = '', hostile = false, tp = -1, go = 'Wymarsz', odds = false;
    if (kind === 'node') {
      tp = tg.prov; const o = G.owner[tp], P = G.P[tp];
      if (o === me) { icon = '➡️'; title = `Przemarsz: ${P.n}`; }
      else if (G.friend(me, o)) { icon = '➡️'; title = `Marsz do: ${P.n} (sojusznik)`; }
      else if (G.hostile(me, o)) {
        hostile = true; icon = '⚔️'; title = `Atak: ${P.n}`; go = 'Atakuj';
        const where = `${TERRAIN_PL[P.t] || P.t}${P.kind === 'city' ? ', miasto' : P.kind === 'town' ? ', osada' : ''}${G.fort[tp] ? `, umocnienia ${G.fort[tp]}` : ''}`;
        if (vis[tp]) {
          const dc = G.comp(tp), dh = G.heroesAt(tp, o); odds = true;
          foe = `<div class="foe">${this.shield(o, 20)} <b>${esc(G.fname(o))}</b> · ${fmt(G.army[tp])} oddz. · ${where}
            ${dc.length ? this.troopChips(tp, dc) : '<div style="color:var(--mut);font-size:13px">bez wojska – broni się tylko miejscowa ludność</div>'}
            ${dh.length ? `<div class="row" style="margin-top:4px">${this.heroChips(dh, me)}</div>` : ''}</div>`;
        } else foe = `<div class="foe">${this.shield(o, 20)} <b>${esc(G.fname(o))}</b> · ${where}<div style="color:var(--mut);font-size:13px">🌫️ Siły obrońców są nieznane – zobaczysz je, gdy Twoja armia stanie u bram.</div></div>`;
      } else { this.toast(`${P.n}: ziemie neutralne – najpierw wypowiedz wojnę`); return; }
    } else if (kind === 'edge') {
      icon = '🚩'; title = `Postój na drodze: ${G.P[tg.goal.a].n} – ${G.P[tg.goal.b].n}`; go = 'Wymarsz';
    } else if (kind === 'battle') {
      const bt = tg.bt;
      if (G.sideFor(bt, me) < 0) { this.toast('Ta bitwa Cię nie dotyczy'); return; }
      icon = '➕'; title = `Posiłki: ${G.P[bt.prov].n}`; go = 'Wyślij posiłki';
      foe = `<div class="foe">⚔️ ${this.shield(bt.side[0].k, 18)} ${fmt(G.sideUnits(bt, 0))} oddz. przeciw ${this.shield(bt.side[1].k, 18)} ${fmt(G.sideUnits(bt, 1))} oddz. · bitwa potrwa jeszcze ${fmtT(bt.end - G.time)}</div>`;
    } else if (kind === 'col') {
      const c = tg.col;
      if (c.k === me) { icon = '🤝'; title = 'Dołącz do armii'; }
      else if (G.hostile(me, c.k)) {
        hostile = true; odds = true; icon = '⚔️'; title = `Atak na armię: ${G.sname(c.k)}`; go = 'Atakuj';
        foe = `<div class="foe">${this.shield(c.k, 20)} <b>${esc(G.fname(c.k))}</b> · ${fmt(total(c.list))} oddz. · ${c.state === 'halt' ? 'stoi na pozycji' : 'w marszu'}${this.troopChips(-1, c.list)}</div>`;
      } else { this.toast('Nie jesteście w stanie wojny'); return; }
    }
    const needTroops = hostile || kind === 'battle';
    const init = needTroops || col ? 1 : 0.5;
    const srcName = col ? `armia (${esc(this.colWhere(col))})` : esc(G.P[i].n);
    this.modal(`<h3>${icon} ${esc(title)}</h3>
      <p style="margin-top:0">Z: <b>${srcName}</b> · gotowe: <b>${fmt(total(avail))}</b></p>
      <div class="dgrid"><div class="dl">${foe}
      ${avail.length ? `<div class="mvl">${avail.map(([u, c]) => `<div class="mrow">${classTile(G.U[u].c, 26)}<span class="tn">${esc(G.U[u].n)}</span><input type="range" min="0" max="${c}" value="${Math.round(c * init)}" data-mu="${u}"><b id="mc${u}"></b></div>`).join('')}</div>` : ''}</div><div class="dr">
      ${avail.length ? `<div class="row" style="margin-top:4px"><button class="btn small" data-f="0">Nikt</button><button class="btn small" data-f=".25">25%</button><button class="btn small" data-f=".5">50%</button><button class="btn small" data-f=".75">75%</button><button class="btn small" data-f="1">Wszyscy</button></div>` : ''}
      <p id="mRoute"></p><p id="mInfo"></p>${odds ? '<div class="odds"><i id="mOdds"></i></div>' : ''}
      ${heroes.length ? `<p style="margin:10px 0 0;color:var(--mut)">Bohaterowie idący z armią:</p><div class="hchecks">${heroes.map(h => `<label class="check"><input type="checkbox" data-hk="${h.key}" ${col || (HEROES[h.key].type !== 'assassin' && HEROES[h.key].type !== 'schemer') ? 'checked' : ''}> ${TYPE_ICON[HEROES[h.key].type]} ${esc(HEROES[h.key].name)}${G.wounded(h) ? ` (${woundPL(h.key)})` : ''}</label>`).join('')}</div>` : ''}
      <div class="row stick"><button class="btn ${needTroops ? 'danger' : 'primary'}" id="mGo">${go}</button><button class="btn" id="mNo">Anuluj</button></div></div></div>`, true, true);
    this.bindTroops($('mbox'));
    this.modalBack = () => { this.modalBack = null; this.moveDialog(src, tg, opts); };
    const sliders = () => [...document.querySelectorAll('#mbox [data-mu]')];
    const listNow = () => sliders().map(r => [+r.dataset.mu, +r.value]).filter(([, c]) => c > 0);
    const picked = () => [...document.querySelectorAll('#mbox [data-hk]')].filter(c => c.checked).map(c => c.dataset.hk);
    const upd = () => {
      const L = listNow(), n = total(L), hk = picked(), hs = hk.map(x => G.heroByKey(x));
      for (const r of sliders()) $('mc' + r.dataset.mu).textContent = `${r.value}/${r.max}`;
      const mul = G.speedOf(L, hk.length);
      const r = n || hk.length ? G.route(me, start, tg.goal, { mul, solo: !n }) : null;
      let rt = '';
      if (n || hk.length) {
        if (!r) rt = `<span class="neg">Nie ma drogi do celu${!n ? ' – bohaterowie bez wojska idą tylko przez własne i sojusznicze ziemie' : ''}.</span>`;
        else {
          const eta = G.routeTime(start, r, mul);
          const way = r.nodes.filter(j => j !== tp && j !== start.a && G.owner[j] !== me && !G.friend(me, G.owner[j])).length;
          rt = `🧭 Marsz: <b>${fmtT(eta)}</b>${this.speed !== 1 ? ` <span style="color:var(--mut)">(≈ ${fmtT(eta / this.speed)} przy ${spdTxt(this.speed)})</span>` : ''} · tempo ${Math.round(mul * 100)}%${way ? ` · <span class="neg">wrogie prowincje po drodze: ${way}</span>` : ''}`;
        }
      }
      $('mRoute').innerHTML = rt;
      let p = -1;
      if (odds && n > 0 && r && kind === 'node') {
        const nd = r.nodes, prev = nd.length >= 2 ? nd[nd.length - 2] : start.b >= 0 ? (nd[0] === start.a ? start.b : start.a) : start.a;
        const o = this.assaultOdds(me, L, hs, tp, prev !== tp && G.isSea(prev, tp));
        p = o.quick ? 1 : o.p;
        $('mInfo').innerHTML = `${fmt(n)} oddz. · siła ataku <b>${fmt(o.a)}</b> wobec obrony <b>${fmt(o.d)}</b> · ${o.quick ? 'prowincja bez wojska podda się od razu' : `szansa zwycięstwa <b>${Math.round(o.p * 100)}%</b>`}`;
      } else if (odds && n > 0 && kind === 'col') {
        const c = tg.col, j = G.colProv(c);
        const a = this.fieldStr(me, L, hs, j, false, true), d = this.fieldStr(c.k, c.list, G.colHeroes(c), j, c.state === 'halt', false);
        p = G.oddsRatio(a / Math.max(d, 0.01));
        $('mInfo').innerHTML = `${fmt(n)} oddz. · siła <b>${fmt(a)}</b> wobec <b>${fmt(d)}</b>${c.state === 'halt' ? ' (wróg broni pozycji)' : ''} · szansa zwycięstwa <b>${Math.round(p * 100)}%</b>`;
      } else $('mInfo').innerHTML = `${fmt(n)} oddz.${hk.length ? ` i bohaterowie: ${hk.length}` : ''}`;
      if ($('mOdds')) $('mOdds').style.width = Math.max(0, Math.round(p * 100)) + '%';
      $('mGo').disabled = !r || (n < 1 && !hk.length) || (needTroops && n < 1);
    };
    sliders().forEach(r => r.oninput = upd);
    document.querySelectorAll('#mbox [data-hk]').forEach(c => c.onchange = upd);
    document.querySelectorAll('#mbox [data-f]').forEach(b => b.onclick = () => { for (const r of sliders()) r.value = Math.round(+r.max * +b.dataset.f); upd(); });
    upd();
    $('mNo').onclick = () => { this.modalBack = null; this.closeModal(); };
    $('mGo').onclick = () => {
      const L = listNow(), hk = picked();
      this.modalBack = null; this.closeModal();
      let res = null;
      if (col) {
        if (col.gone || (col.state !== 'march' && col.state !== 'halt')) { this.toast('Ta armia nie przyjmuje teraz rozkazów'); this.cancelMove(); return; }
        G.pruneHeroes(col);
        const full = total(L) >= total(col.list) && hk.length === col.heroes.length;
        res = full ? G.orderCol(col, tg.goal) : G.orderCol(col, tg.goal, L, hk);
      } else res = G.marchOut(me, i, L, hk, tg.goal);
      if (!res) { this.toast('Nie udało się wydać rozkazu – nie ma drogi do celu', 'bad'); this.refresh(); return; }
      this.cancelMove(false);
      this.marching.add(res.id);
      const n = total(res.list);
      this.toast(`🧭 ${n ? `${fmt(n)} oddz.` : 'Bohaterowie'} w drodze · ${res.state === 'march' ? `dotrą za ${fmtT(G.colETA(res))}` : 'na miejscu'}`, 'good');
      if (!opts.keep) this.afterOrder(res);
      this.refresh();
    };
  }

  // ------------------------------------------------------------------ battles
  involved(bt) { return this.btSide.has(bt.id); }
  battleTitle(bt, s) {
    const G = this.G, P = G.P[bt.prov].n, w = bt.win, A = bt.side[0], B = bt.side[1];
    if (!bt.done) return { icon: '⚔️', text: bt.kind === 'assault' ? `Szturm na ${P}` : `Bitwa w polu: ${P}`, good: false };
    if (w < 0) return { icon: '⚖️', text: `Walka przerwana: ${P}`, good: false };
    if (s === undefined || s < 0) return { icon: '⚔️', text: bt.kind === 'assault' ? (w === 0 ? `${P} zdobyte: ${G.sname(A.k)}` : `${P} obronione`) : `Zwycięstwo: ${G.sname(bt.side[w].k)}`, good: false };
    const won = w === s;
    if (bt.kind === 'assault') {
      if (s === 0) return won ? { icon: '🏆', text: `Zdobyto: ${P}`, good: true } : { icon: '💥', text: `Szturm odparty: ${P}`, good: false };
      return won ? { icon: '🛡️', text: `Obrona utrzymana: ${P}`, good: true } : { icon: '🔥', text: `Utracono: ${P}`, good: false };
    }
    return won ? { icon: '🏆', text: `Zwycięstwo: ${P}`, good: true } : { icon: '💥', text: `Klęska: ${P}`, good: false };
  }
  battleAlarm(bt) {
    const G = this.G, s = this.btSide.get(bt.id), P = G.P[bt.prov];
    const militia = bt.kind === 'assault' && s === 0 && G.army[bt.prov] <= 0 && !bt.side[1].cols.length;   // only the townsfolk defend
    this.toast(bt.kind === 'assault' ? (s === 1 ? `⚔️ Wróg szturmuje: ${P.n}!` : `⚔️ Szturm na: ${P.n}`) : `⚔️ Bitwa w polu: ${P.n}`, s === 1 ? 'bad' : '');
    if (this.reports && !militia && !this.btRef && !this.mv && !this.target) this.openBattle(bt);
    else this.renderChips(true);
  }
  battleOver(bt) {
    const G = this.G, me = G.player;
    if (this.recording) { this.turnEvents.push({ bt }); return; }
    if (this.btRef === bt) this.renderBattle(true);
    else { const t = this.battleTitle(bt, this.btSide.get(bt.id)); this.toast(`${t.icon} ${t.text}`, t.good ? 'good' : 'bad'); }
    // own heroes struck down: one line, and only when the battle panel (which lists them) is not on screen
    if (this.btRef !== bt) {
      const hit = ((bt.res && bt.res.fates) || []).filter(([key]) => { const h = G.heroByKey(key); return h && h.f === me; });
      if (hit.length) this.toast(hit.map(([key, f]) => `${HEROES[key].name}: ${fatePL(key, f)}`).join(' · '), 'bad');
    }
    this.renderChips(true);
  }
  openBattle(bt) {
    if (!bt) return;
    this.btRef = bt; this.btView = '';
    if (!this.fitsBoth() && this.sheetKind) { $('sheet').classList.add('hidden'); this.sheetKind = null; this.sel = -1; this.V.sel = -1; this.selCol = 0; this.V.dirty = true; }
    $('battle').classList.remove('hidden');
    this.renderBattle(true);
    this.renderChips(true);
    this.aim(bt.x, bt.y, true);
  }
  closeBattle() { this.btRef = null; this.btView = ''; $('battle').classList.add('hidden'); $('battle').innerHTML = ''; this.renderChips(true); }
  // the troops on one side now (garrison included) by type
  btComp(bt, s) {
    const G = this.G, m = new Map();
    if (bt.done && bt.fin) { for (const [u, n] of Object.entries(bt.fin[s])) m.set(+u, n); return m; }
    for (const c of G.sideCols(bt, s)) for (const [u, n] of c.list) m.set(u, (m.get(u) || 0) + n);
    if (bt.kind === 'assault' && s === 1 && G.owner[bt.prov] === bt.side[1].k) for (const [u, n] of G.comp(bt.prov)) m.set(u, (m.get(u) || 0) + n);
    return m;
  }
  sideHTML(bt, s, mine) {
    const G = this.G, S = bt.side[s], comp = this.btComp(bt, s);
    const keys = new Set([...comp.keys(), ...Object.keys(S.lostU).map(Number)]);
    const rows = [...keys].map(u => [u, comp.get(u) || 0, S.lostU[u] || 0]).sort((a, b) => b[1] - a[1] || b[2] - a[2]);
    const n = bt.done ? total(rows.map(r => [r[0], r[1]])) : G.sideUnits(bt, s);
    const role = bt.kind === 'assault' ? (s === 0 ? 'szturmujący' : 'obrońcy') : (s === 0 ? 'atakujący' : S.hold ? 'bronią pozycji' : 'zaatakowani');
    return `<div class="bside ${s === mine ? 'me' : ''}"><div class="bh">${this.shield(S.k, 22)}<span><b>${esc(G.sname(S.k))}</b><small>${role} · ${fmt(n)} oddz. · straty ${fmt(S.lost)}</small></span></div>
      ${rows.map(([u, c, l]) => `<div class="brow">${classTile(G.U[u].c, 20)}<span>${esc(G.U[u].n)}</span><b>${fmt(c)}</b>${l ? `<i class="neg">−${fmt(l)}</i>` : '<i></i>'}</div>`).join('') || '<div class="brow"><span style="grid-column:1/5;color:var(--mut)">bez wojska</span></div>'}
      ${bt.kind === 'assault' && s === 1 && S.mil0 > 0 ? `<div class="brow"><span style="grid-column:1/5;color:var(--mut)">miejscowa ludność: ${bt.done ? 'walczyła' : `${Math.round(100 * S.mil / S.mil0)}% sił`}</span></div>` : ''}
      ${S.hk.length ? `<div class="bhero">${S.hk.map(x => `${TYPE_ICON[HEROES[x].type]} ${esc(HEROES[x].name)}`).join(', ')}</div>` : ''}</div>`;
  }
  renderBattle(full) {
    const G = this.G, bt = this.btRef, el = $('battle'), me = G.player;
    if (!bt) return;
    const s = this.btSide.has(bt.id) ? this.btSide.get(bt.id) : G.sideFor(bt, me);
    const A = bt.side[0], B = bt.side[1];
    if (bt.done) {
      if (this.btView === 'done') return;
      this.btView = 'done'; el.scrollTop = 0;
      const t = this.battleTitle(bt, this.btSide.get(bt.id)), fates = (bt.res && bt.res.fates) || [];
      el.innerHTML = `<header><b>${t.icon} ${esc(t.text)}</b><button class="x" id="btX">×</button></header>
        <p style="margin:6px 0">Straty: ${this.shield(A.k, 16)} <b>${fmt(A.lost)}</b> · ${this.shield(B.k, 16)} <b>${fmt(B.lost)}</b>.${bt.res && bt.res.took ? ` ${esc(G.P[bt.prov].n)} przechodzi w ręce: ${esc(G.fname(A.k))}.` : ''}</p>
        ${fates.length ? `<p style="margin:4px 0">${fates.map(([k2, f]) => `${esc(HEROES[k2].name)}: <b class="${f === 'dead' ? 'neg' : ''}">${fatePL(k2, f)}</b>`).join(' · ')}</p>` : ''}
        <div class="bgrid">${this.sideHTML(bt, 0, s)}${this.sideHTML(bt, 1, s)}</div>
        <div class="blog">${bt.log.slice(-6).map(l => `<div>${esc(l)}</div>`).join('')}</div>
        <div class="row"><button class="btn primary" id="btOk">Zamknij</button></div>`;
      $('btX').onclick = () => this.closeBattle();
      $('btOk').onclick = () => this.closeBattle();
      return;
    }
    if (full || this.btView !== 'live') {
      if (this.btView !== 'live') el.scrollTop = 0;
      this.btView = 'live';
      el.innerHTML = `<header><b>⚔️ ${esc(this.battleTitle(bt).text)}</b><span class="bclock" id="btClock"></span><button class="x" id="btMin" title="Zwiń">▾</button></header>
        <div class="bstr"><i id="btBarA" style="background:${G.F[A.k].color}"></i><i id="btBarB" style="background:${G.F[B.k].color}"></i></div>
        <div class="bgrid" id="btSides"></div>
        <div class="blog" id="btLog"></div>
        <div class="row" id="btAct">${G.sideFor(bt, me) >= 0 ? '<button class="btn small primary" id="btReinf">➕ Posiłki</button>' : ''}${this.btSide.has(bt.id) ? '<button class="btn small danger" id="btRet">🏳️ Odwrót</button>' : ''}<button class="btn small" id="btMin2">▾ Zwiń</button></div>`;
      $('btMin').onclick = () => this.closeBattle();
      $('btMin2').onclick = () => this.closeBattle();
      if ($('btReinf')) $('btReinf').onclick = () => this.pickSource({ kind: 'battle', bt, goal: this.atGoal(bt.at) }, `Posiłki: ${G.P[bt.prov].n}`, { keep: true });
      if ($('btRet')) $('btRet').onclick = () => this.retreatAsk(bt);
    }
    const f = bt.sa + bt.sd > 0 ? bt.sa / (bt.sa + bt.sd) : 0.5;
    $('btBarA').style.width = (f * 100).toFixed(1) + '%'; $('btBarB').style.width = ((1 - f) * 100).toFixed(1) + '%';
    $('btClock').textContent = fmtT(bt.end - G.time);
    $('btSides').innerHTML = this.sideHTML(bt, 0, s) + this.sideHTML(bt, 1, s);
    $('btLog').innerHTML = bt.log.slice(-5).map(l => `<div>${esc(l)}</div>`).join('');
  }
  retreatAsk(bt) {
    const G = this.G, me = G.player, garr = bt.kind === 'assault' && bt.side[1].k === me;
    this.confirm(garr ? `Wycofać załogę? ${G.P[bt.prov].n} przejdzie w ręce wroga, a pościg zabierze dziesiątą część wojska.` : 'Wycofać wojska z bitwy? Pościg zabierze dziesiątą część żołnierzy, a reszta wróci do najbliższej własnej prowincji.', () => {
      if (!G.retreat(bt, me)) this.toast('Nie ma już kogo wycofać');
      this.refresh(); if (this.btRef === bt) this.renderBattle(true);
    });
  }
  // minimised battles of mine: small buttons under the top bar (hidden while the panel is open)
  renderChips(force = false) {
    const G = this.G, box = $('bchips');
    const list = this.mode === 'play' && !this.btRef ? G.battles.filter(b => !b.done && this.involved(b)) : [];
    const sig = list.map(b => b.id).join();
    if (force || sig !== this.chipSig) {
      this.chipSig = sig;
      box.innerHTML = list.map(b => `<button class="bchip" data-b="${b.id}">⚔️ ${esc(G.P[b.prov].n)} <span id="bc${b.id}"></span></button>`).join('');
      box.querySelectorAll('[data-b]').forEach(el => el.onclick = () => { const b = G.battles.find(x => x.id === +el.dataset.b); if (b) this.openBattle(b); });
      let y = 0;
      const tb = $('top'), bn = $('banner');
      if (!tb.classList.contains('hidden')) y = tb.getBoundingClientRect().bottom + 4;
      if (!bn.classList.contains('hidden')) y = Math.max(y, bn.getBoundingClientRect().bottom + 6);
      box.style.top = y ? y + 'px' : '';
    }
    for (const b of list) { const e = $('bc' + b.id); if (e) e.textContent = fmtT(b.end - G.time); }
  }

  // ------------------------------------------------------------------ magic
  strikeTargets(h) { const vis = this.G.vision(this.G.player); return this.G.spellTargets(h, 'strike').filter(j => vis[j]); }
  spellDialog(p) {
    const G = this.G, me = G.player, cs = G.cs[me];
    const mages = G.heroesAt(p, me).filter(h => G.mageOk(h));
    this.modal(`<h3>✨ Magia grot</h3><p>Moc frakcji: <b>${Math.floor(cs.moc)}</b> / ${MOC_CAP} (+${G.economy(me).mocRegen.toFixed(1).replace('.', ',')} / mies.)</p>
      ${mages.map(h => {
        const H = HEROES[h.key], why = G.spellBlocked(h);
        return `<div class="fac"><div style="font-size:24px">${TYPE_ICON[H.type]}</div><div style="flex:1"><b>${esc(H.name)}</b> <span style="color:var(--mut)">· magia ${H.magic}</span>
          ${why ? `<div class="d">${esc(why)}</div>` : ''}
          <div class="row">${Object.entries(SPELLS).map(([id, S]) => {
            const n = why ? 0 : id === 'strike' ? this.strikeTargets(h).length : G.spellTargets(h, id).length;
            return `<button class="btn small magic" data-h="${h.key}" data-sp="${id}" ${why || cs.moc < S.cost || !n ? 'disabled' : ''}>${S.icon} ${S.name} (${S.cost})</button>`;
          }).join('')}</div></div></div>`;
      }).join('')}
      <p style="color:var(--mut);font-size:13px">${Object.values(SPELLS).map(S => `<b>${S.name}</b>: ${S.desc}`).join('<br>')} Uderzyć można tylko w wojska, które widzisz.</p>
      <div class="row"><button class="btn" id="spNo">Zamknij</button></div>`);
    $('spNo').onclick = () => this.closeModal();
    document.querySelectorAll('#mbox [data-sp]').forEach(b => b.onclick = () => {
      const h = G.heroByKey(b.dataset.h), sp = b.dataset.sp;
      this.closeModal();
      if (sp === 'heal') {
        const r = G.cast(h, 'heal', h.loc);
        if (r) this.toast(`${HEROES[h.key].name}: ${r.healed.length ? `uleczono bohaterów (${r.healed.length}), ` : ''}+${r.add} oddz.`, 'good');
        this.refresh(); this.showProvince(h.loc); return;
      }
      this.startTarget(h, sp);
    });
  }
  startTarget(h, sp) {
    if (this.mv) this.cancelMove(false);
    this.target = { h: h.key, sp, list: sp === 'strike' ? this.strikeTargets(h) : this.G.spellTargets(h, sp) };
    $('sheet').classList.add('hidden'); this.sheetKind = null;
    this.banner(`${SPELLS[sp].icon} <b>${SPELLS[sp].name}</b> – wskaż ${sp === 'strike' ? 'wrogą armię' : 'własną prowincję'}`, `<button class="btn small" id="bCanT">Anuluj</button>`);
    $('bCanT').onclick = () => this.cancelTarget();
    this.ensureVisible(h.loc);
    this.refreshMap();
  }
  cancelTarget() { this.target = null; $('banner').classList.add('hidden'); this.V.dirty = true; this.refreshMap(); }
  spellAt(p) {
    const G = this.G, me = G.player, t = this.target, h = G.heroByKey(t.h), H = HEROES[h.key];
    if (t.sp === 'strike') {
      const kill = Math.min(Math.floor(G.army[p] * 0.5), Math.round(2 + 0.9 * H.magic));
      this.modal(`<h3>⚡ Uderzenie grotą</h3><p>${esc(H.name)} uderzy w ${esc(G.P[p].n)} (${fmt(G.army[p])} oddz., ${esc(G.fname(G.owner[p]))}). Zginie około <b>${kill}</b> oddz.</p>
        <div class="row"><button class="btn magic" id="sGo">Uderz (${SPELLS.strike.cost} Mocy)</button><button class="btn" id="sNo">Anuluj</button></div>`);
      $('sNo').onclick = () => { this.closeModal(); this.cancelTarget(); };
      $('sGo').onclick = () => { const r = G.cast(h, 'strike', p); this.closeModal(); this.cancelTarget(); if (r) this.toast(`Grota rozdziera szeregi wroga: −${r.kill} oddz.`, 'good'); this.refresh(); };
      return;
    }
    const cap = Math.min(G.movable(h.loc), 8 + 2 * H.magic);
    const others = G.heroesAt(h.loc, me).filter(x => x !== h && G.canHeroMove(x));
    this.modal(`<h3>🌀 Podróż grotą: ${esc(G.P[p].n)}</h3><p>${esc(H.name)} może przenieść w jednej chwili do <b>${8 + 2 * H.magic}</b> oddz. (gotowych: ${fmt(G.movable(h.loc))}).</p>
      ${cap > 0 ? `<input type="range" id="tN" min="0" max="${cap}" value="${cap}">` : '<input type="hidden" id="tN" value="0">'}<p id="tInfo"></p>
      ${others.map(x => `<label class="check"><input type="checkbox" data-hk="${x.key}" checked> ${TYPE_ICON[HEROES[x.key].type]} ${esc(HEROES[x.key].name)}</label>`).join('')}
      <div class="row"><button class="btn magic" id="tGo">Otwórz grotę (${SPELLS.travel.cost} Mocy)</button><button class="btn" id="tNo">Anuluj</button></div>`);
    const upd = () => { $('tInfo').textContent = `${$('tN').value} oddz.`; };
    if ($('tN').type === 'range') $('tN').oninput = upd; upd();
    $('tNo').onclick = () => { this.closeModal(); this.cancelTarget(); };
    $('tGo').onclick = () => {
      const hk = [...document.querySelectorAll('#mbox [data-hk]')].filter(c => c.checked).map(c => c.dataset.hk);
      const r = G.cast(h, 'travel', p, { n: +$('tN').value, heroes: hk });
      this.closeModal(); this.cancelTarget();
      if (r) { this.toast(`Przejście przez grotę: ${r.n} oddz. w ${G.P[p].n}`, 'good'); this.select(p); }
      this.refresh();
    };
  }

  // ------------------------------------------------------------------ assassins
  assassinDialog(h) {
    const G = this.G, H = HEROES[h.key];
    const ts = G.assassinTargets(h);
    this.modal(`<h3>🗡️ Zamach</h3><p>${esc(H.name)} może dosięgnąć wrogów w promieniu 2 prowincji. Po próbie musi odczekać 4 miesiące. Porażka grozi raną lub śmiercią.</p>
      ${ts.map(t => `<div class="item" data-t="${t.key}">${this.shield(t.f, 22)}<span class="nm">${esc(HEROES[t.key].name)}<small>${esc(HEROES[t.key].title)} · ${esc(G.P[t.loc].n)}</small></span><b>${Math.round(G.assassinChance(h, t) * 100)}%</b></div>`).join('')}
      <div class="row"><button class="btn" id="aNo">Anuluj</button></div>`);
    $('aNo').onclick = () => this.closeModal();
    document.querySelectorAll('#mbox [data-t]').forEach(el => el.onclick = () => {
      const t = G.heroByKey(el.dataset.t);
      const r = G.assassinate(h, t);
      this.closeModal();
      if (!r) return;
      if (r.ok) this.toast(`${HEROES[t.key].name}: ${r.fate === 'dead' ? hform(t.key, 'nie żyje!', 'nie żyje!', 'nie żyją!') : 'ciężko ' + woundPL(t.key)}`, 'good');
      else this.toast(`Zamach się nie udał${r.self === 'dead' ? ` – ${H.name} ginie` : r.self === 'wounded' ? ` – ${H.name} ${hform(h.key, 'jest ranny', 'jest ranna', 'są ranni')}` : ''}`, 'bad');
      this.refresh(); if (this.sel >= 0) this.showProvince(this.sel);
      this.checkEnd();
    });
  }

  // ------------------------------------------------------------------ heroes
  heroSeen(h) {   // where a hero is: always for own and allied heroes, otherwise only within sight
    const G = this.G, me = G.player;
    if (G.friend(me, h.f)) return true;
    if (h.col) { const c = G.colById(h.col); return !!c && G.colSeen(c, me, G.vision(me)); }
    return !!G.vision(me)[h.loc];
  }
  heroWhere(h) {
    const G = this.G;
    if (!this.heroSeen(h)) return 'miejsce pobytu nieznane';
    return h.col ? `w marszu z armią (${G.P[h.loc].n})` : G.P[h.loc].n;
  }
  openHeroes(tab = 'mine') {
    const G = this.G, me = G.player, s = $('side'); s.classList.remove('hidden');
    const list = G.heroes.filter(h => tab === 'mine' ? h.f === me : h.f !== me && !h.gone)
      .sort((a, b) => (b.dead ? -1 : 0) - (a.dead ? -1 : 0) || (a.f - b.f));
    s.innerHTML = `<header><h3>⭐ Bohaterowie</h3><button class="x" id="hx">×</button></header>
      <div class="tabs"><button class="btn small ${tab === 'mine' ? 'primary' : ''}" data-t="mine">Twoi</button><button class="btn small ${tab === 'foes' ? 'primary' : ''}" data-t="foes">Pozostali</button></div>
      <div class="list">${list.map(h => {
        const H = HEROES[h.key];
        const st = h.dead ? '<span class="tag dead">POLEGŁ</span>' : h.gone ? '<span class="tag dead">ODSZEDŁ</span>' : G.wounded(h) ? `<span class="tag wnd">RANNY ${h.wound - G.turn}</span>` : '';
        return `<div class="item" data-h="${h.key}">${this.shield(h.f, 22)}<span style="font-size:18px">${TYPE_ICON[H.type]}</span><span class="nm">${esc(H.name)}<small>${esc(H.title)}${h.dead || h.gone ? '' : ' · ' + esc(this.heroWhere(h))}</small></span>${st}</div>`;
      }).join('') || '<p style="color:var(--mut);padding:12px">Brak bohaterów</p>'}</div>`;
    $('hx').onclick = () => s.classList.add('hidden');
    s.querySelectorAll('[data-t]').forEach(b => b.onclick = () => this.openHeroes(b.dataset.t));
    s.querySelectorAll('[data-h]').forEach(b => b.onclick = () => this.heroCard(b.dataset.h));
  }
  heroCard(key) {
    const G = this.G, me = G.player, h = G.heroByKey(key), H = HEROES[key];
    const lines = [];
    if (H.atk) lines.push(`Atak ${H.atk > 0 ? '+' : ''}${Math.round((H.atk + (h ? h.atkB : 0)) * 100)}%`);
    if (H.def) lines.push(`Obrona +${Math.round(H.def * 100)}%`);
    if (H.magic) lines.push(`Magia ${H.magic} (w bitwie +${H.magic * 2}% i ${(H.magic * 0.8).toFixed(1).replace('.', ',')} siły; Moc +${(H.magic * 0.3).toFixed(1).replace('.', ',')}/mies.)`);
    if (H.siege) lines.push(`Szturm na miasta +${Math.round(H.siege * 100)}%`);
    if (H.skill) lines.push(`Skrytobójstwo ${Math.round(H.skill * 100)}`);
    const tr = [H.immortal && 'nie może zginąć', H.hardy && 'twardy (mniejsza szansa śmierci)', H.otataral && 'otataral – gasi magię w swoich bitwach', H.dragnipur && 'Dragnipur – wróg traci więcej', H.reborn && 'powraca silniejszy po śmierci'].filter(Boolean);
    const st = !h ? '' : h.dead ? hform(h.key, 'poległ', 'poległa', 'polegli') : h.gone ? hform(h.key, 'odszedł', 'odeszła', 'odeszli')
      : G.wounded(h) ? `${woundPL(h.key)} (jeszcze ${h.wound - G.turn} mies.)` : hform(h.key, 'gotów do walki', 'gotowa do walki', 'gotowi do walki');
    const mine = h && h.f === me && G.heroUp(h);
    const seen = h && G.heroUp(h) && this.heroSeen(h);
    this.modal(`<h3>${h ? this.shield(h.f, 26) : ''}${esc(H.name)}</h3>
      <p style="color:var(--gold2)">${esc(H.title)} · ${TYPE_ICON[H.type]} ${TYPE_PL[H.type]}</p>
      <p class="lore">${esc(H.desc)}</p>
      ${lines.length ? `<p>${lines.join(' · ')}</p>` : ''}${tr.length ? `<p style="color:var(--mut)">${tr.join(' · ')}</p>` : ''}
      ${h ? `<p>Stan: <b>${st}</b>${G.heroUp(h) ? ` · ${esc(this.heroWhere(h))}` : ''}</p>` : ''}
      <div class="row">${seen ? '<button class="btn" id="hcShow">🗺️ Pokaż</button>' : ''}
        ${mine && G.mageOk(h) && !h.col ? '<button class="btn magic" id="hcSp">✨ Czary</button>' : ''}
        ${mine && G.assassinReady(h) && G.assassinTargets(h).length ? '<button class="btn danger" id="hcAs">🗡️ Zamach</button>' : ''}
        <button class="btn" id="hcNo">Zamknij</button></div>`);
    $('hcNo').onclick = () => this.closeModal();
    if ($('hcShow')) $('hcShow').onclick = () => {
      this.closeModal(); $('side').classList.add('hidden');
      const c = h.col ? G.colById(h.col) : null;
      if (c) { const [x, y] = G.colPos(c); this.V.focus(x, y, Math.max(this.V.zoom, 9)); this.selectCol(c.id); }
      else { const l = G.P[h.loc].l; this.V.focus(l[0], l[1], Math.max(this.V.zoom, 9)); this.select(h.loc); }
    };
    if ($('hcSp')) $('hcSp').onclick = () => { $('side').classList.add('hidden'); this.spellDialog(h.loc); };
    if ($('hcAs')) $('hcAs').onclick = () => { $('side').classList.add('hidden'); this.assassinDialog(h); };
  }

  // ------------------------------------------------------------------ diplomacy
  openDiplomacy() {
    const G = this.G, me = G.player, s = $('side'); s.classList.remove('hidden');
    const list = [];
    for (let k = 0; k < G.K; k++) {
      if (k === me || k === G.WILD || k === G.INACTIVE || !G.cs[k].alive) continue;
      list.push({ k, war: G.atWar(me, k), ally: G.allied(me, k), pow: G.power(k) });
    }
    list.sort((a, b) => (b.war - a.war) || (b.ally - a.ally) || (b.pow - a.pow));
    s.innerHTML = `<header><h3>🤝 Dyplomacja</h3><button class="x" id="dx">×</button></header>
      <div class="list">${list.map(o => {
        const r = Math.round(G.relation(me, o.k)), tl = G.truceLeft(me, o.k);
        return `<div class="item" data-k="${o.k}">${this.shield(o.k, 24)}<span class="nm">${esc(G.fname(o.k))}<small>${G.provincesCount(o.k)} prow. · ${o.ally ? `${fmt(G.economy(o.k).units)} oddz.` : 'siły nieznane'}</small></span>
          ${G.cs[o.k].monster ? '<span class="tag mon">POTWÓR</span>' : ''}${o.war ? '<span class="tag war">WOJNA</span>' : ''}${o.ally ? '<span class="tag ally">SOJUSZ</span>' : ''}${tl ? '<span class="tag truce">ROZEJM</span>' : ''}
          ${G.passive(o.k) ? '' : `<span class="rel ${r > 0 ? 'pos' : r < 0 ? 'neg' : ''}">${r > 0 ? '+' : ''}${r}</span>`}</div>`;
      }).join('') || '<p style="color:var(--mut);padding:12px">Brak innych frakcji</p>'}</div>`;
    $('dx').onclick = () => s.classList.add('hidden');
    s.querySelectorAll('[data-k]').forEach(b => b.onclick = () => this.factionCard(+b.dataset.k));
  }
  armyOf(k) {   // all troops of a faction by type, garrisons and armies in the field (the roster when it has none)
    const G = this.G, m = new Map();
    for (let i = 0; i < G.N; i++) if (G.owner[i] === k && G.army[i]) for (const [u, c] of G.comp(i)) m.set(u, (m.get(u) || 0) + c);
    for (const c of G.cols) if (c.k === k) for (const [u, n] of c.list) m.set(u, (m.get(u) || 0) + n);
    if (!m.size) for (const [u] of G.cs[k].mix) m.set(u, 0);
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }
  factionCard(k) {
    const G = this.G, me = G.player, F = G.F[k], cs = G.cs[k], e = G.economy(k);
    const war = G.atWar(me, k), ally = G.allied(me, k), tl = G.truceLeft(me, k), rel = Math.round(G.relation(me, k));
    const ratio = G.power(k) / Math.max(G.power(me), 1);
    const enemies = G.enemiesOf(k).filter(x => G.cs[x].alive).map(x => G.fname(x)), allies = cs.allies.map(x => G.fname(x));
    const noPeace = war && G.peaceImpossible(me, k);
    const heroes = G.heroesOf(k);
    const known = G.friend(me, k);
    const roster = known ? this.armyOf(k) : [...new Set(this.armyOf(k).map(([u]) => u).concat(cs.mix.map(([u]) => u)))].map(u => [u, 0]);
    this.modal(`<h3>${this.shield(k, 30)}${esc(G.fname(k))}</h3>
      <p class="lore" style="font-size:14.5px">${esc(F.desc)}</p>
      <div class="stats">
        <div class="stat"><b>${e.provs}</b><span>prowincje</span></div>
        <div class="stat"><b>${known ? fmt(e.units) : '?'}</b><span>oddziały</span></div>
        <div class="stat"><b>${ratio < 0.5 ? 'dużo słabsza' : ratio < 0.9 ? 'słabsza' : ratio < 1.15 ? 'podobna' : ratio < 2 ? 'silniejsza' : 'dużo silniejsza'}</b><span>siła wobec Ciebie${known ? '' : ' (wieści)'}</span></div>
        ${G.passive(k) ? '' : `<div class="stat"><b class="${rel > 0 ? 'pos' : rel < 0 ? 'neg' : ''}">${rel > 0 ? '+' : ''}${rel}</b><span>stosunki</span></div>`}
      </div>
      ${heroes.length ? `<div class="row">${this.heroChips(heroes, me)}</div>` : ''}
      <p style="margin:10px 0 2px;color:var(--mut)">${known ? 'Wojska:' : 'Rodzaje wojsk (liczebność nieznana):'}</p>${this.troopChips(-1, roster, null, !known)}
      ${allies.length ? `<p>Sojusznicy: ${esc(allies.join(', '))}</p>` : ''}${enemies.length ? `<p>W wojnie z: ${esc(enemies.join(', '))}</p>` : ''}
      ${war ? `<p>Wynik wojny (prowincje): <b>${sgn(G.warScore(me, k))}</b></p>` : ''}
      ${noPeace ? `<p style="color:#e3b26b">${cs.monster ? 'Z tym wrogiem nie da się pertraktować.' : G.isSworn(me, k) ? 'Wojna na śmierć i życie – pokój jest niemożliwy.' : 'Na pokój jest jeszcze za wcześnie.'}</p>` : ''}
      ${tl ? `<p>Rozejm jeszcze przez ${tl} mies.</p>` : ''}
      <div class="row">
        ${cs.monster || (G.passive(k) && !war) && k !== G.fidx.seguleh ? '' : war ? `<button class="btn primary" id="cPeace" ${noPeace ? 'disabled' : ''}>🕊️ Zaproponuj pokój</button>` : `<button class="btn danger" id="cWar" ${tl ? 'disabled' : ''}>⚔️ Wypowiedz wojnę</button>`}
        ${G.passive(k) || cs.monster ? '' : ally ? `<button class="btn" id="cBreak">Zerwij sojusz</button>` : (war ? '' : `<button class="btn blue" id="cAlly">🤝 Zaproponuj sojusz</button>`)}
        ${war || G.passive(k) || cs.monster ? '' : `<button class="btn" id="cGift">🎁 Podaruj ${fmt(Math.max(1, G.cs[me].gold * 0.1))} złota</button>`}
        <button class="btn" id="cShow">🗺️ Pokaż</button><button class="btn" id="cNo">Zamknij</button>
      </div>`);
    this.bindChips($('mbox')); this.bindTroops($('mbox'));
    this.modalBack = () => { this.modalBack = null; this.factionCard(k); };
    const done = () => { this.modalBack = null; this.closeModal(); this.refresh(); if (!$('side').classList.contains('hidden')) this.openDiplomacy(); };
    if ($('cWar')) $('cWar').onclick = () => {
      this.confirm(`Wypowiedzieć wojnę: ${G.fname(k)}?${cs.allies.length ? ` Sojusznicy (${allies.join(', ')}) mogą przystąpić do wojny.` : ''}`, () => {
        G.declareWar(me, k); this.toast(`Wypowiedziano wojnę: ${G.fname(k)}`, 'bad'); done();
      });
    };
    if ($('cPeace')) $('cPeace').onclick = () => {
      if (G.acceptsPeace(k, me)) { G.makePeace(me, k); this.toast(`${G.fname(k)}: pokój przyjęty`, 'good'); }
      else this.toast(`${G.fname(k)} odrzuca pokój`, 'bad');
      done();
    };
    if ($('cAlly')) $('cAlly').onclick = () => {
      if (G.acceptsAlliance(k, me)) { G.formAlliance(me, k); this.toast(`${G.fname(k)} zawiera z Tobą sojusz!`, 'good'); }
      else this.toast(`${G.fname(k)} odrzuca sojusz (potrzebne lepsze stosunki)`, 'bad');
      done();
    };
    if ($('cBreak')) $('cBreak').onclick = () => { G.breakAlliance(me, k); done(); };
    if ($('cGift')) $('cGift').onclick = () => { const g = G.gift(me, k, Math.max(1, Math.round(G.cs[me].gold * 0.1))); if (g) this.toast(`Podarowano ${fmt(g)} złota – stosunki się poprawiły`, 'good'); done(); };
    $('cShow').onclick = () => { this.closeModal(); $('side').classList.add('hidden'); const cp = cs.capital; if (cp >= 0) { const l = G.P[cp].l; this.V.focus(l[0], l[1], Math.max(this.V.zoom, 7)); this.select(cp); } };
    $('cNo').onclick = () => this.closeModal();
  }

  // ------------------------------------------------------------------ goal
  goalModal(first = false) {
    const G = this.G, ch = G.ch, me = G.player, g = G.goalOf(me), st = G.goalStatus(me);
    this.modal(`<h3>${first ? '📖' : '🎯'} ${esc(ch.book)}: ${esc(ch.title)}</h3>
      ${first ? `<p class="lore">${esc(ch.intro)}</p>` : ''}
      <div class="fac">${this.shield(me, 34)}<div style="flex:1"><b>${esc(G.fname(me))}</b><div class="g">🎯 ${esc(g.text)}</div>
        <div style="margin-top:6px">${st.lines.map(l => `<div class="goal"><i>${l.ok ? '✅' : '▫️'}</i>${esc(l.text)}</div>`).join('')}</div></div></div>
      ${first ? `<p style="color:var(--mut);font-size:13.5px">Czas płynie sam: miesiąc trwa 4 minuty przy tempie 1×. Na dolnym pasku zatrzymasz go (⏸), zmienisz tempo albo od razu przejdziesz do następnego miesiąca (⏭). Dotknij swojej prowincji, aby rekrutować albo wyprowadzić armię (🧭 Wymarsz), a potem wskaż cel na mapie. Widzisz tylko armie na swoich ziemiach i tam, dokąd dotrą Twoje wojska. Szczegóły w „Jak grać”.</p>` : ''}
      <div class="row"><button class="btn primary" id="gOk">${first ? 'Do dzieła' : 'Zamknij'}</button>${first ? '<button class="btn" id="gHelp">❔ Jak grać</button>' : ''}</div>`);
    $('gOk').onclick = () => this.closeModal();
    if ($('gHelp')) $('gHelp').onclick = () => this.help();
  }

  // ------------------------------------------------------------------ events of the game
  onGame(t, d) {
    const G = this.G; if (this.mode !== 'play') return;
    const me = G.player;
    if (t === 'note') {
      if (!d.who.includes(me) || d.important) return;
      if (this.recording) this.turnEvents.push({ note: d.text }); else this.toast(d.text);
    } else if (t === 'allyCall') this.queue.push({ type: 'allyCall', ...d });
    else if (t === 'owner') this.ownersDirty = true;
    else if (t === 'captured') {
      if (d.k === me) { if (this.recording) this.turnEvents.push({ took: d.j }); else this.toast(`🏴 Zdobyto: ${G.P[d.j].n}`, 'good'); }
      else if (d.from === me) { if (this.recording) this.turnEvents.push({ lost: d.j, by: d.k }); else this.toast(`🔥 Utracono: ${G.P[d.j].n} (${G.fname(d.k)})`, 'bad'); }
    } else if (t === 'battleStart') {
      for (let s = 0; s < 2; s++) if (d.side[s].k === me || G.sideCols(d, s).some(c => c.k === me)) this.btSide.set(d.id, s);
      if (this.btSide.has(d.id) && !this.recording) this.battleAlarm(d);
    } else if (t === 'battleJoin') {
      if (d.c.k === me) { this.btSide.set(d.bt.id, d.s); if (!this.recording) this.toast(`➕ Posiłki dołączają do bitwy: ${G.P[d.bt.prov].n}`, 'good'); }
    } else if (t === 'battleEnd') {
      if (this.btSide.has(d.id)) this.battleOver(d);
    } else if (t === 'march') { if (d.k === me) this.marching.add(d.id); }
    else if (t === 'merge') {
      if (d.c.k === me) {
        // the army being given an order, or the one on the panel, lives on in the garrison or in the other army
        const into = d.o ? { col: d.o.id } : { prov: d.j };
        if (this.mv && this.mv.src.col === d.c.id) { this.mv.src = into; this.refreshOwners(); }
        else if (this.selCol === d.c.id && this.sheetKind === 'col' && !this.recording) { if (d.o) this.selectCol(d.o.id); else this.select(d.j); }
      }
      // (not right after a won fight: the battle report says it all)
      if (d.c.k === me && this.marching.delete(d.c.id) && d.j !== undefined && !this.recording && !(d.c.tired && G.time - d.c.tired < 1)) this.toast(`🏁 Armia dotarła: ${G.P[d.j].n}`);
    } else if (t === 'halt') {
      if (d.k === me && this.marching.delete(d.id) && !this.recording) this.toast(`🚩 Armia stanęła: ${this.colWhere(d)}`);
    } else if (t === 'blocked') {
      if (d.k === me && !this.recording) this.toast(`✋ Armia zatrzymana – dalsza droga jest zamknięta (${this.colWhere(d)})`, 'bad');
    }
  }
  // what happened while a month was skipped
  report() {
    const G = this.G, ev = this.turnEvents, lines = [];
    for (const e of ev) {
      if (e.bt) {
        const bt = e.bt, s = this.btSide.get(bt.id), t = this.battleTitle(bt, s);
        if (bt.res && bt.res.took && s !== undefined) continue;   // listed as a capture or a loss
        const mine = s === undefined ? 0 : bt.side[s].lost, theirs = s === undefined ? 0 : bt.side[1 - s].lost;
        lines.push(`<p class="${t.good ? 'pos' : 'neg'}">${t.icon} ${esc(t.text)}${s !== undefined ? ` – straty ${fmt(mine)}, wróg ${fmt(theirs)}` : ''}</p>`);
      } else if (e.took !== undefined) lines.push(`<p class="pos">🏴 Zdobyto: ${esc(G.P[e.took].n)}</p>`);
      else if (e.lost !== undefined) lines.push(`<p class="neg">🔥 Utracono: ${esc(G.P[e.lost].n)} na rzecz: ${esc(G.fname(e.by))}</p>`);
      else if (e.note) lines.push(`<p>📜 ${esc(e.note)}</p>`);
    }
    this.turnEvents = [];
    if (!lines.length) return;
    this.queue.push({ type: 'report', html: `<h3>📅 ${esc(G.date())}</h3>${lines.slice(-16).join('')}` });
  }
  next() {
    const G = this.G, me = G.player;
    const o = this.queue.shift();
    if (!o) { this.checkEnd(); return; }
    const ok = (html, label = 'Dalej') => {
      this.modal(`${html}<div class="row"><button class="btn primary" id="qOk">${label}</button></div>`, false);
      $('qOk').onclick = () => { this.closeModal(); this.next(); };
    };
    if (o.type === 'report') return ok(o.html);
    if (o.type === 'event') return ok(`<h3>${o.f !== undefined ? this.shield(o.f, 28) : '📜'} Kronika: ${esc(G.date())}</h3><p class="lore">${esc(o.text)}</p>`);
    if (o.type === 'card') {
      const C = o.card;
      return ok(`<h3>🂠 Talia Smoków</h3>
        <div class="card" style="background:radial-gradient(circle at 50% 40%, ${C.col}, #0d0b09)"><div class="h">${esc(C.house)}</div>${symbolSVG(C.sym, '#f3dfa6', 110)}<div class="n">${esc(C.name)}</div></div>
        <p class="lore" style="text-align:center">${esc(C.text)}</p>
        <p style="text-align:center">${this.shield(o.f, 18)} <b>${esc(G.fname(o.f))}</b>${o.f === me ? ' (Ty)' : ''}: ${esc(o.out)}</p>`);
    }
    if (o.type === 'peace' && G.atWar(me, o.from)) {
      this.modal(`<h3>${this.shield(o.from, 26)}Propozycja pokoju</h3><p>${esc(G.fname(o.from))} proponuje zakończenie wojny. Wynik wojny: <b>${sgn(G.warScore(me, o.from))}</b> prowincji.</p>
        <div class="row"><button class="btn primary" id="qY">Przyjmij</button><button class="btn" id="qN">Odrzuć</button></div>`, false);
      $('qY').onclick = () => { G.makePeace(me, o.from); this.closeModal(); this.refresh(); this.next(); };
      $('qN').onclick = () => { this.closeModal(); this.next(); };
      return;
    }
    if (o.type === 'alliance' && !G.allied(me, o.from) && !G.atWar(me, o.from)) {
      this.modal(`<h3>${this.shield(o.from, 26)}Propozycja sojuszu</h3><p>${esc(G.fname(o.from))} proponuje sojusz obronny: jeśli ktoś Cię zaatakuje, stanie po Twojej stronie (i odwrotnie). Sojusznicy widzą swoje wojska.</p>
        <div class="row"><button class="btn primary" id="qY">Przyjmij</button><button class="btn" id="qN">Odrzuć</button></div>`, false);
      $('qY').onclick = () => { G.formAlliance(me, o.from); this.closeModal(); this.refresh(); this.next(); };
      $('qN').onclick = () => { G.addRelation(me, o.from, -5); this.closeModal(); this.next(); };
      return;
    }
    if (o.type === 'allyCall' && G.allied(me, o.ally) && !G.atWar(me, o.attacker)) {
      this.modal(`<h3>${this.shield(o.ally, 26)}Wezwanie sojusznika</h3><p>${esc(G.fname(o.attacker))} zaatakował Twojego sojusznika: ${esc(G.fname(o.ally))}. Czy stajesz do wojny?</p>
        <div class="row"><button class="btn danger" id="qY">Do broni!</button><button class="btn" id="qN">Pozostań z boku</button></div>`, false);
      $('qY').onclick = () => { G.joinWar(me, o.attacker); this.closeModal(); this.refresh(); this.next(); };
      $('qN').onclick = () => { G.addRelation(me, o.ally, -35); G.breakAlliance(o.ally, me); this.closeModal(); this.refresh(); this.next(); };
      return;
    }
    this.next();
  }
  checkEnd() {
    const G = this.G, me = G.player;
    if (G.result) return !!G.result && G.result === 'lose';
    const st = G.goalStatus(me).state;
    if (!st) return false;
    G.result = st;
    const [chId, f] = [G.chId, G.F[me].key];
    if (st === 'win') {
      this.markWon(chId, f); this.save();
      const idx = CHAPTERS.findIndex(c => c.id === chId), nxt = CHAPTERS[idx + 1];
      this.modal(`<h3>🏆 Zwycięstwo!</h3><p class="lore">${esc(G.fname(me))} osiąga swój cel w rozdziale „${esc(G.ch.title)}” (${esc(G.date())}). Kronikarze Imperium – i jego wrogów – zapiszą to imię.</p>
        <div class="row"><button class="btn primary" id="eNext">${nxt ? `Dalej: ${esc(nxt.title)}` : 'Wybór rozdziału'}</button><button class="btn" id="ePlay">Graj dalej</button></div>`, false);
      $('eNext').onclick = () => { this.closeModal(); if (nxt) { this.mode = 'chapters'; this.hideAll(); this.chapterIntro(nxt.id); } else this.showChapters(); };
      $('ePlay').onclick = () => this.closeModal();
    } else {
      lsDel(SAVE);
      this.modal(`<h3>🕯️ Klęska</h3><p class="lore">${esc(G.fname(me))} nie osiąga celu: ${esc(G.goalOf(me).text)} (${esc(G.date())}). Kaptur zbiera swoje żniwo – ale Talia Smoków zawsze daje drugą szansę.</p>
        <div class="row"><button class="btn primary" id="eAgain">Spróbuj ponownie</button><button class="btn" id="eCh">Wybór rozdziału</button></div>`, false);
      $('eAgain').onclick = () => { this.diff = G.diff; this.startGame(chId, f); };
      $('eCh').onclick = () => this.showChapters();
    }
    return true;
  }
  save() { if (this.mode === 'play' && this.G.result !== 'lose') lsSet(SAVE, this.G.save()); }
  gameMenu() {
    const G = this.G;
    this.modal(`<h3>☰ Menu</h3><p>${this.shield(G.player, 20)} ${esc(G.fname(G.player))} · ${esc(G.ch.title)} · ${esc(G.date())} · poziom: ${esc((DIFF[G.diff] || DIFF[1]).name.toLowerCase())}</p>
      <label class="check"><input type="checkbox" id="gBat" ${this.reports ? 'checked' : ''}> Otwieraj okno bitwy, gdy Twoje wojska stają do walki</label>
      <div class="row"><button class="btn" id="gLog">📜 Kronika</button><button class="btn" id="gCodex">📖 Kodeks</button><button class="btn" id="gHelp">❔ Jak grać</button></div>
      <div class="row"><button class="btn" id="gSave">💾 Zapisz</button><button class="btn" id="gRestart">↺ Od nowa</button><button class="btn danger" id="gQuit">Menu główne</button></div>
      <div class="row"><button class="btn primary" id="gNo">Wróć do gry</button></div>`);
    $('gBat').onchange = () => { this.reports = $('gBat').checked; lsSet(REPK, this.reports ? '1' : '0'); };
    $('gLog').onclick = () => this.chronicle();
    $('gCodex').onclick = () => this.codex();
    $('gHelp').onclick = () => this.help();
    $('gSave').onclick = () => { this.save(); this.toast('Zapisano grę', 'good'); this.closeModal(); };
    $('gRestart').onclick = () => this.confirm('Zacząć ten rozdział od nowa?', () => { this.diff = G.diff; this.startGame(G.chId, G.F[G.player].key); });
    $('gQuit').onclick = () => { this.save(); this.showMenu(); };
    $('gNo').onclick = () => this.closeModal();
  }
  chronicle() {
    const G = this.G;
    const items = G.log.slice(-80).reverse().map(l => `<p style="margin:5px 0"><span style="color:var(--mut)">Mies. ${l.turn + 1}</span> ${esc(l.text)}</p>`).join('');
    this.modal(`<h3>📜 Kronika</h3>${items || '<p>Na razie spokojnie…</p>'}<div class="row"><button class="btn" id="cOk">Zamknij</button></div>`);
    $('cOk').onclick = () => this.closeModal();
  }
  codex() {
    this.modal(`<h3>📖 Kodeks</h3>
      <details style="margin:6px 0"><summary style="font:700 16px Georgia,serif;cursor:pointer;padding:6px 0">Klasy jednostek</summary>
        ${Object.entries(UCLASS).map(([c, C]) => `<div class="urow" style="cursor:default">${classTile(c, 30)}<span class="tn">${esc(C.name)}<small>atak ×${C.atk} · obrona ×${C.def}${C.upk ? ` · koszt ×${C.cost}` : ''} · tempo marszu ${Math.round((CL_SPEED[c] || 1) * 100)}%</small><small>${esc(C.info)}</small></span></div>`).join('')}
      </details>${CODEX.map(([t, x]) => `<details style="margin:6px 0"><summary style="font:700 16px Georgia,serif;cursor:pointer;padding:6px 0">${esc(t)}</summary><p class="lore" style="font-size:15px">${esc(x)}</p></details>`).join('')}
      <div class="row"><button class="btn" id="cxOk">Zamknij</button></div>`);
    $('cxOk').onclick = () => this.closeModal();
  }
  credits() {
    this.modal(`<h3>Twórcy i źródła</h3><p class="lore" style="font-size:15px">${esc(CREDITS)}</p>
      <p style="color:var(--mut);font-size:13px">Mapa źródłowa: „The World of the Malazan Empire”, Adam Whitehead (blog The Atlas of Ice and Fire), opracowana na podstawie map z książek Stevena Eriksona i Iana C. Esslemonta oraz map Neila Gowera. Z mapy przejęto układ lądów, miast i krain; tekstura terenu i prowincje zostały wygenerowane dla tej gry.</p>
      <p style="color:var(--mut);font-size:13px">Grafika 3D: three.js (licencja MIT).</p>
      <div class="row"><button class="btn" id="crOk">Zamknij</button></div>`);
    $('crOk').onclick = () => this.closeModal();
  }
  help() {
    this.modal(`<h3>❔ Jak grać</h3>
      <p><b>Rozdziały:</b> kampania obejmuje dziesięć tomów sagi. Każdy rozdział to inna wojna z własnymi frakcjami, bohaterami i celem.</p>
      <p><b>Czas:</b> gra toczy się w czasie ciągłym. Miesiąc trwa 4 minuty przy tempie 1×. Na początku miesiąca wpływa złoto i pobór, frakcje prowadzą dyplomację i dzieją się wydarzenia z sagi. Na dolnym pasku: ⏸ / ▶ zatrzymuje i wznawia czas, przycisk tempa (od ¼× do 16×) zwalnia albo przyspiesza grę, a ⏭ od razu rozgrywa resztę miesiąca i przenosi do następnego. Gdy otwarte jest okno dialogowe, czas stoi.</p>
      <p><b>Mapa:</b> przeciągaj jednym palcem, przybliżaj dwoma. Dotknij prowincji albo armii, by zobaczyć szczegóły. Szare ziemie leżą poza rozdziałem. Przycisk 🗺️ zmienia mapę: polityczna, dyplomatyczna, teren.</p>
      <p><b>Marsz:</b> w swojej prowincji wybierz <i>🧭 Wymarsz</i> i wskaż cel: prowincję, dowolne miejsce na drodze (armia stanie tam i będzie czekać), inną armię albo bitwę. Armie maszerują po drogach łączących prowincje. Przejście do sąsiedniej prowincji trwa od jednej do pięciu minut (przy 1×) zależnie od odległości, a dłuższe trasy składają się z kolejnych odcinków. Kolumna idzie tempem najwolniejszego oddziału: jazda i latający są szybsi, ciężka piechota i hordy wolniejsze. Dotknij swojej armii na mapie, by ją zatrzymać, zmienić cel albo zawrócić do prowincji. Rekruci szkolą się minutę, a wojska po walce minutę odpoczywają. Ziemie niczyje (dzicz) można zajmować bez wojny, a do ziem neutralnych nie wejdziesz bez wypowiedzenia wojny.</p>
      <p><b>Mgła wojny:</b> widzisz tylko wojska we własnych i sojuszniczych prowincjach oraz tam, gdzie stoją Twoje armie. Obce armie poznajesz, gdy wkroczą na Twoje ziemie albo gdy dojdzie do walki. Siły wroga w obcej prowincji zobaczysz, gdy Twoja armia stanie u jej bram.</p>
      <p><b>Bitwy:</b> gdy wrogie armie spotkają się na drodze albo armia dotrze do wrogiego miasta, zaczyna się bitwa, która trwa 2 minuty (przy 1×). Panel bitwy pokazuje obie strony, straty i przebieg starcia. Możesz go zwinąć (▾) i w tym czasie wysłać posiłki z innych prowincji: przyciskiem <i>➕ Posiłki</i> albo wskazując bitwę jako cel marszu. Armie, które dotrą przed końcem, dołączają do walki. <i>🏳️ Odwrót</i> ratuje wojsko, ale pościg zabiera dziesiątą część. Po dwóch minutach wygrywa silniejsza strona, a pokonani uciekają do najbliższej własnej prowincji. Prowincja bez wojska poddaje się od razu dostatecznie silnej armii.</p>
      <p><b>Siła wojsk:</b> liczą się liczebność i klasy wojsk, jakość frakcji, teren (góry, wzgórza, lasy, lód), mury i umocnienia oraz bohaterowie. Jazda błyszczy na równinach, saperzy przy szturmie na miasta, strzelcy i ciężka piechota w obronie, a magowie tracą połowę siły przy otataralu. Armia, która czeka na pozycji, broni się lepiej niż ta, która na nią naciera. W oknie marszu sam wybierasz oddziały i bohaterów, a przy znanych siłach wroga od razu widzisz szansę zwycięstwa.</p>
      <p><b>Umocnienia:</b> w swojej prowincji możesz zbudować mury (do 3 poziomów, każdy +20% obrony). Zdobycie prowincji szturmem niszczy jeden poziom.</p>
      <p><b>Magia:</b> magowie dają premię w bitwie i zasilają Moc frakcji (✨). Za Moc rzucają czary: <i>Uderzenie grotą</i>, <i>Podróż grotą</i> i <i>Uzdrowienie</i> – raz w miesiącu i tylko z prowincji, nie w marszu. Otataral – w prowincjach i przy bohaterach takich jak Przyboczna – gasi wszelką magię.</p>
      <p><b>Skrytobójcy:</b> mogą zaatakować wrogiego bohatera w promieniu 2 prowincji. Ascendentów da się co najwyżej zranić.</p>
      <p><b>Talia Smoków:</b> co pięć miesięcy odkrywa się karta. Jej moc spada na wybraną frakcję – może pomóc albo zaszkodzić.</p>
      <p><b>Dyplomacja:</b> wojny, pokój, sojusze i podarunki. Sojusznicy dzielą się widokiem swoich ziem. Niektóre wojny rozdziału są przysięgą na śmierć i życie, a potwory nie pertraktują.</p>
      <p><b>Cel:</b> przycisk 🎯 pokazuje zadanie rozdziału i postęp. Osiągnij je, by ukończyć rozdział tą frakcją.</p>
      <div class="row"><button class="btn primary" id="hOk">Rozumiem</button></div>`);
    $('hOk').onclick = () => this.closeModal();
  }

  // ------------------------------------------------------------------ rendering state
  cycleMapMode() {
    this.mapMode = this.mapMode === 'pol' ? 'dip' : this.mapMode === 'dip' ? 'ter' : 'pol';
    this.V.setMode(this.mapMode === 'ter' ? 'ter' : 'pol');
    this.refreshMap();
    this.toast(this.mapMode === 'pol' ? 'Mapa polityczna' : this.mapMode === 'dip' ? 'Mapa dyplomatyczna: złoty – Ty, niebieski – sojusznicy, czerwony – wrogowie' : 'Mapa terenu');
  }
  refresh() { if (this.mode !== 'play') return; this.refreshHUD(); this.refreshMap(); }
  refreshHUD() {
    const G = this.G, me = G.player, cs = G.cs[me], e = G.economy(me);
    this.lastHud = performance.now();
    $('top').innerHTML = `<div class="who">${this.shield(me, 22)}<span>${esc(G.sname(me))}</span></div>
      <span class="chip" title="skarb">💰 ${fmt(cs.gold)} <small class="${e.net >= 0 ? 'pos' : 'neg'}">${e.net >= 0 ? '+' : '−'}${fmt(Math.abs(e.net))}</small></span>
      <span class="chip" title="pobór">👥 ${fmt(cs.manpower)}</span>
      <span class="chip" title="Moc magów">✨ ${Math.floor(cs.moc)}</span>
      <span class="chip" title="oddziały">⚔️ ${fmt(e.units)}</span>
      <span class="chip" title="prowincje">🏰 ${e.provs}</span>
      <span class="chip clock" id="hClock" title="miesiąc i czas do następnego">📅 ${G.month()} <small id="hLeft"></small><span class="mbar"><i id="hBar"></i></span></span>`;
    this.updClock();
  }
  diplomaticColors() {
    const G = this.G, me = G.player;
    return G.F.map((f, k) => {
      if (k === me) return '#d6ac5c';
      if (k === G.WILD) return '#6d6a5c';
      if (k === G.INACTIVE) return '#3b3a35';
      if (G.cs[k].monster) return '#7a3f86';
      if (G.atWar(me, k)) return '#b8402c';
      if (G.allied(me, k)) return '#3f7cc2';
      if (G.truceLeft(me, k)) return '#7c8a94';
      const t = Math.max(-1, Math.min(1, G.relation(me, k) / 60));
      const base = [110, 104, 92], pos = [96, 150, 96], neg = [150, 96, 82];
      const tgt = t >= 0 ? pos : neg, a = Math.abs(t);
      return '#' + base.map((v, i) => Math.round(v + (tgt[i] - v) * a).toString(16).padStart(2, '0')).join('');
    });
  }
  refreshMap() { if (this.mode !== 'play') return; this.refreshOwners(); this.refreshBadges(); }
  // province colours, highlights, realm names and towns (the WebGL layer)
  refreshOwners() {
    const G = this.G, V = this.V;
    V.setColors(this.mapMode === 'dip' ? this.diplomaticColors() : G.F.map(f => f.color));
    V.setInactive(G.INACTIVE);
    let hl = null;
    if (this.mv && this.mv.src.prov !== undefined) { hl = new Uint8Array(G.N); hl[this.mv.src.prov] = 255; }
    else if (this.target) { hl = new Uint8Array(G.N); for (const j of this.target.list) hl[j] = this.target.sp === 'strike' ? 128 : 64; }
    V.setOwners(G.owner, hl);
    V.setLabels(this.computeLabels(G.owner));
    V.setPlaces(G.D.places, G.active);
  }
  // does the shader need to animate (pulsing highlights)?
  pulse() { return !!(this.target || (this.mv && this.mv.src.prov !== undefined)); }
  colMain(c) {   // the troop type that gives a column its face on the map
    let best = -1, bc = 0;
    for (const [u, n] of c.list) { const v = n * (1 + 0.15 * this.G.U[u].C.atk); if (v > bc) { bc = v; best = u; } }
    return best >= 0 ? this.G.U[best].c : 'inf';
  }
  // garrisons, armies on the roads, their routes and the battles – only what the player can see
  refreshBadges() {
    const G = this.G, V = this.V, me = G.player;
    if (this.mode !== 'play') return;
    const vis = G.vision(me), B = [], routes = [], bts = [];
    const hAt = new Map();
    for (const h of G.heroes) if (G.heroUp(h) && !h.col) { const l = hAt.get(h.loc) || []; l.push(h); hAt.set(h.loc, l); }
    for (let i = 0; i < G.N; i++) {
      if (!vis[i]) continue;
      const hs = hAt.get(i), o = G.owner[i];
      if ((G.army[i] <= 0 && !hs) || o === G.INACTIVE) continue;
      const l = G.P[i].l, mu = G.army[i] > 0 ? G.mainUnit(i) : -1;
      B.push({ kind: 'gar', prov: i, x: l[0], y: l[1], text: fmt(G.army[i]), color: G.F[o].color, mine: o === me, hero: !!hs, wounded: !!hs && hs.every(h => G.wounded(h)), f: o, cls: mu >= 0 ? G.U[mu].c : 'inf' });
    }
    for (const c of G.cols) {
      if (!G.colSeen(c, me, vis)) continue;
      const [x, y] = G.colPos(c), n = total(c.list), hs = G.colHeroes(c);
      let dir = null;
      if ((c.state === 'march' || c.state === 'rout') && c.b >= 0) { const A = G.P[c.a].l, Bp = G.P[c.b].l; dir = [Bp[0] - A[0], Bp[1] - A[1]]; }
      B.push({ kind: 'col', id: c.id, x, y, text: n ? fmt(n) : '', color: G.F[c.k].color, mine: c.k === me, hero: hs.length > 0, wounded: hs.length > 0 && hs.every(h => G.wounded(h)), f: c.k, cls: this.colMain(c), state: c.state, dir, sel: c.id === this.selCol });
      if (c.k === me && (c.state === 'march' || c.state === 'rout')) routes.push({ pts: G.colRoute(c), sel: c.id === this.selCol, rout: c.state === 'rout' });
    }
    for (const bt of G.battles) {
      const mine = this.involved(bt);
      if (bt.done ? !(mine && G.time - bt.endAt < 30) : !(mine || vis[bt.prov] || G.friend(me, bt.side[0].k) || G.friend(me, bt.side[1].k))) continue;
      bts.push({ id: bt.id, x: bt.x, y: bt.y, frac: bt.done ? 0 : Math.max(0, Math.min(1, (bt.end - G.time) / BATTLE_S)), mine, done: bt.done });
    }
    V.setBadges(B); V.setRoutes(routes); V.setBattles(bts);
  }
  computeLabels(owner) {
    const G = this.G, V = this.V, N = G.N, area = V.areas;
    const seen = new Uint8Array(N), clusters = Array.from({ length: G.K }, () => []), out = [];
    for (let s = 0; s < N; s++) {
      if (seen[s] || !G.active[s]) continue;
      const k = owner[s], stack = [s], mem = []; seen[s] = 1;
      while (stack.length) { const a = stack.pop(); mem.push(a); for (const b of G.P[a].nb) if (!seen[b] && G.active[b] && owner[b] === k) { seen[b] = 1; stack.push(b); } }
      let A = 0, cx = 0, cy = 0;
      for (const m of mem) { A += area[m]; cx += G.P[m].l[0] * area[m]; cy += G.P[m].l[1] * area[m]; }
      clusters[k].push({ mem, A, cx: cx / A, cy: cy / A });
    }
    for (let k = 0; k < G.K; k++) {
      if (k === G.WILD || k === G.INACTIVE) continue;
      const cl = clusters[k].sort((a, b) => b.A - a.A); if (!cl.length) continue;
      const full = G.fname(k), short = G.sname(k);
      for (const c of cl) {
        if (c.A < cl[0].A * 0.3 || c.A < 1) break;
        const name = full.length > short.length && 1.45 * Math.sqrt(c.A) / full.length < 1.3 ? short : full;
        let best = c.mem[0], bd = 1e9;
        for (const m of c.mem) { const d = (G.P[m].l[0] - c.cx) ** 2 + (G.P[m].l[1] - c.cy) ** 2 - area[m] * 0.02; if (d < bd) { bd = d; best = m; } }
        const L = G.P[best].l, s = Math.sqrt(c.A);
        out.push({ text: name, x: (L[0] + c.cx) / 2, y: (L[1] + c.cy) / 2, size: Math.min(1.45 * s / Math.max(name.length, 3), 0.42 * s) });
      }
    }
    return out;
  }

  // ------------------------------------------------------------------ widgets
  banner(text, buttons = '') { const b = $('banner'); b.innerHTML = `<span class="bt">${text}</span>${buttons}`; b.classList.remove('hidden'); this.chipSig = '-'; }
  modal(html, dismiss = true, wide = false) { this.modalUp = null; $('speeds').classList.add('hidden'); $('mbox').innerHTML = html; $('mbox').classList.toggle('wide', wide); $('modal').classList.remove('hidden'); $('mbox').scrollTop = 0; this.modalDismiss = dismiss; this.modalAt = performance.now(); $('toasts').innerHTML = ''; }
  closeModal() { $('modal').classList.add('hidden'); $('mbox').innerHTML = ''; this.modalBack = null; }
  confirm(text, yes) {
    this.modal(`<h3>Na pewno?</h3><p>${esc(text)}</p><div class="row"><button class="btn danger" id="yY">Tak</button><button class="btn" id="yN">Nie</button></div>`);
    $('yY').onclick = () => { this.closeModal(); yes(); };
    $('yN').onclick = () => this.closeModal();
  }
  // key: a newer toast of the same kind replaces the older one (e.g. the turn of the month)
  toast(text, kind = '', key = '') {
    if (this.modalOpen()) return;
    const tb = $('top'), bn = $('banner');
    let y = 0;
    if (!tb.classList.contains('hidden')) y = Math.max(y, tb.getBoundingClientRect().bottom - 6);
    if (!bn.classList.contains('hidden')) y = Math.max(y, bn.getBoundingClientRect().bottom + 6);
    $('toasts').style.top = y ? y + 'px' : '';
    // a phone held sideways: the toasts sit over the part of the map that the docked panels leave free
    let L = 0, R = window.innerWidth;
    if (this.sideLayout()) {
      if (!$('sheet').classList.contains('hidden')) L = $('sheet').getBoundingClientRect().right + 8;
      if (!$('battle').classList.contains('hidden')) R = $('battle').getBoundingClientRect().left - 8;
    }
    const free = R - L >= 240;
    $('toasts').style.left = free && (L > 0 || R < window.innerWidth) ? (L + R) / 2 + 'px' : '';
    $('toasts').style.width = free && (L > 0 || R < window.innerWidth) ? Math.min(520, R - L - 12) + 'px' : '';
    const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = text;
    const box = $('toasts');
    if (key) { for (const o of [...box.children]) if (o.dataset.key === key) o.remove(); t.dataset.key = key; }
    box.appendChild(t);
    while (box.children.length > 3) box.removeChild(box.firstChild);
    setTimeout(() => t.remove(), 3800);
  }
}
