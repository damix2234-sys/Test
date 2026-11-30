// Dominium user interface: menu, country selection, HUD, province panel, recruitment, army moves, diplomacy, turn flow.
import { COST } from './game.js';
import { runAI } from './ai.js';

const $ = id => document.getElementById(id);
const fmt = n => Math.round(n).toLocaleString('pl-PL');
export function flagOf(iso) {
  if (!iso || iso.length !== 2 || !/^[A-Z]{2}$/i.test(iso)) return '🏳️';
  return String.fromCodePoint(...[...iso.toUpperCase()].map(c => 0x1F1E6 + c.charCodeAt(0) - 65));
}
function money(m) {
  const a = Math.abs(m), s = m < 0 ? '−' : '';
  if (a >= 1e6) return s + (a / 1e6).toFixed(2).replace('.', ',') + ' bln $';
  if (a >= 1e3) return s + (a / 1e3).toFixed(1).replace('.', ',') + ' mld $';
  return s + fmt(a) + ' mln $';
}
function people(p) { if (p >= 1e9) return (p / 1e9).toFixed(2).replace('.', ',') + ' mld'; if (p >= 1e6) return (p / 1e6).toFixed(1).replace('.', ',') + ' mln'; if (p >= 1e3) return Math.round(p / 1e3) + ' tys.'; return fmt(p); }
function units(u) { return fmt(u) + ' tys.'; }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SAVE = 'dominium_save_v1';

export class UI {
  constructor(G, V) {
    this.G = G; this.V = V; this.mode = 'menu'; this.sel = -1; this.moveFrom = -1; this.mapMode = 'pol';
    this.queue = []; this.turnEvents = [];
    G.on((t, d) => this.onGame(t, d));
    $('mNew').onclick = () => this.startPick();
    $('mCont').onclick = () => this.continueGame();
    $('mHelp').onclick = () => this.help();
    $('bEnd').onclick = () => this.endTurn();
    $('bDip').onclick = () => this.openDiplomacy();
    $('bMode').onclick = () => { this.mapMode = this.mapMode === 'pol' ? 'dip' : 'pol'; this.refreshMap(); this.toast(this.mapMode === 'pol' ? 'Mapa polityczna' : 'Mapa dyplomatyczna: złoty – Ty, niebieski – sojusznicy, czerwony – wrogowie'); };
    $('bMenu').onclick = () => this.gameMenu();
    $('modal').onclick = e => { if (e.target.id === 'modal' && this.modalDismiss && performance.now() - this.modalAt > 400) this.closeModal(); };
    window.onBack = () => this.back();
    $('mCont').classList.toggle('hidden', !this.hasSave());
    this.initialColors();
  }

  hasSave() { try { return !!localStorage.getItem(SAVE); } catch (e) { return false; } }
  initialColors() {
    const G = this.G;
    this.V.setColors(G.C.map(c => c.color));
    this.V.setOwners(Int16Array.from(G.P.map(p => p.c)));
    this.V.setLabels(this.computeLabels(Int16Array.from(G.P.map(p => p.c)), null));
  }

  // ------------------------------------------------------------------ screens
  startPick() {
    this.mode = 'pick'; $('menu').classList.add('hidden');
    this.banner(`<b>Wybierz państwo</b> – dotknij je na mapie <button class="btn small" id="bkMenu">Wróć</button>`);
    $('bkMenu').onclick = () => this.showMenu();
    this.V.focus(15, 30, this.V.minZoom * 1.6);
  }
  showMenu() {
    this.mode = 'menu'; this.hideAll(); $('menu').classList.remove('hidden');
    $('mCont').classList.toggle('hidden', !this.hasSave());
    this.initialColors();
  }
  hideAll() { ['top', 'bottom', 'banner', 'sheet', 'side'].forEach(id => $(id).classList.add('hidden')); this.closeModal(); this.sel = -1; this.V.sel = -1; this.moveFrom = -1; }
  pickCard(k) {
    const G = this.G, c = G.C[k];
    const provs = G.P.filter(p => p.c === k).length;
    let army = 0;
    const income = c.gdp * COST.taxShare / 12;
    army = Math.round(Math.min(4 * Math.pow(c.pop / 1e6, 0.85), income / COST.upkeep * 0.55)) + 2;
    const s = $('sheet'); s.classList.remove('hidden');
    s.innerHTML = `<h2><span class="flag">${flagOf(c.iso)}</span>${esc(c.name)}<button class="x" id="sx">×</button></h2>
      <div class="sub">Stolica: ${esc(c.capitalCity || G.P[c.capital].n)}</div>
      <div class="stats">
        <div class="stat"><b>${provs}</b><span>prowincje</span></div>
        <div class="stat"><b>${people(c.pop)}</b><span>ludność</span></div>
        <div class="stat"><b>${money(c.gdp)}</b><span>PKB rocznie</span></div>
        <div class="stat"><b>${units(army)}</b><span>wojsko (żołnierze)</span></div>
      </div>
      <div class="row"><button class="btn primary" id="bPlay">Graj jako ${esc(c.name)}</button></div>`;
    $('sx').onclick = () => { s.classList.add('hidden'); this.V.sel = -1; this.V.dirty = true; };
    $('bPlay').onclick = () => this.startGame(k);
  }
  startGame(k) {
    const G = this.G;
    G.newGame(k);
    this.enterPlay();
    const cap = G.cs[k].capital, l = G.P[cap].l;
    this.V.focus(l[0], l[1], Math.max(this.V.minZoom * 5, 9));
    this.save();
    this.toast(`Rządzisz państwem ${G.C[k].name}. Powodzenia!`, 'good');
  }
  continueGame() {
    try {
      const s = localStorage.getItem(SAVE);
      if (!s || !this.G.load(s)) { this.toast('Nie udało się wczytać zapisu', 'bad'); return; }
    } catch (e) { this.toast('Nie udało się wczytać zapisu', 'bad'); return; }
    this.enterPlay();
    const cap = this.G.cs[this.G.player].capital;
    if (cap >= 0) { const l = this.G.P[cap].l; this.V.focus(l[0], l[1], Math.max(this.V.minZoom * 5, 9)); }
  }
  enterPlay() {
    this.mode = 'play'; this.hideAll(); $('menu').classList.add('hidden');
    $('top').classList.remove('hidden'); $('bottom').classList.remove('hidden');
    this.refresh();
  }

  // ------------------------------------------------------------------ input
  onTap(sx, sy) {
    const p = this.V.pick(sx, sy);
    if (this.mode === 'pick') {
      if (p < 0) return;
      const k = this.G.P[p].c;
      this.V.sel = this.G.C[k].capital; this.V.dirty = true;
      this.pickCard(k); return;
    }
    if (this.mode !== 'play') return;
    if (this.moveFrom >= 0) {
      if (p >= 0 && p !== this.moveFrom && this.G.canMove(this.moveFrom, p)) { this.moveDialog(this.moveFrom, p); return; }
      if (p >= 0 && this.G.owner[p] === this.G.player && this.G.movable(p) > 0 && p !== this.moveFrom) { this.startMove(p); return; }
      this.cancelMove();
      if (p < 0) return;
    }
    if (p < 0) { this.select(-1); return; }
    this.select(p);
  }
  back() {
    if (!$('modal').classList.contains('hidden')) { if (this.modalDismiss !== false) this.closeModal(); return true; }
    if (!$('side').classList.contains('hidden')) { $('side').classList.add('hidden'); return true; }
    if (this.moveFrom >= 0) { this.cancelMove(); return true; }
    if (!$('sheet').classList.contains('hidden')) { this.select(-1); return true; }
    if (this.mode === 'pick') { this.showMenu(); return true; }
    if (this.mode === 'play') { this.gameMenu(); return true; }
    return false;
  }

  // ------------------------------------------------------------------ province panel
  select(p) {
    this.sel = p; this.V.sel = p; this.V.dirty = true;
    if (p < 0) { $('sheet').classList.add('hidden'); return; }
    this.showProvince(p);
  }
  showProvince(p) {
    const G = this.G, P = G.P[p], k = G.owner[p], c = G.C[k], me = G.player, mine = k === me;
    const cap = G.cs[k].capital === p;
    const core = G.coreOf[p] === k;
    let status = '';
    if (!mine) {
      if (G.atWar(me, k)) status = '<span class="tag war">WOJNA</span>';
      else if (G.allied(me, k)) status = '<span class="tag ally">SOJUSZ</span>';
      else if (G.truceLeft(me, k)) status = `<span class="tag truce">ROZEJM ${G.truceLeft(me, k)}</span>`;
    }
    const s = $('sheet'); s.classList.remove('hidden');
    const att = mine ? [] : G.adj[p].filter(j => G.owner[j] === me && G.movable(j) > 0);
    s.innerHTML = `<h2><span class="flag">${flagOf(c.iso)}</span>${esc(P.n)}${cap ? ' <span title="stolica">★</span>' : ''}<button class="x" id="sx">×</button></h2>
      <div class="sub">${esc(c.name)} ${status}${!core ? ' · <span style="color:#e3b26b">ziemia zdobyta</span>' : ''}</div>
      <div class="stats">
        <div class="stat"><b>${people(P.p)}</b><span>ludność</span></div>
        <div class="stat"><b>${money(G.provIncome(p))}</b><span>podatki / miesiąc</span></div>
        <div class="stat"><b>${units(G.army[p])}</b><span>wojsko${mine && G.locked[p] ? ` (${G.movable(p)} gotowe)` : ''}</span></div>
        <div class="stat"><b>${fmt(G.defense(p))}</b><span>siła obrony</span></div>
      </div>
      <div class="row" id="pAct"></div>`;
    $('sx').onclick = () => this.select(-1);
    const act = $('pAct');
    if (mine) {
      act.innerHTML = `<button class="btn" id="bRec">🛡️ Rekrutuj</button>
        <button class="btn primary" id="bMove" ${G.movable(p) > 0 ? '' : 'disabled'}>⚔️ Przesuń / atakuj</button>`;
      $('bRec').onclick = () => this.recruitDialog(p);
      $('bMove').onclick = () => this.startMove(p);
    } else {
      act.innerHTML = `<button class="btn" id="bCt">${flagOf(c.iso)} ${esc(c.name)}</button>` +
        (G.atWar(me, k) && att.length ? `<button class="btn danger" id="bAtt">⚔️ Atakuj</button>` : '');
      $('bCt').onclick = () => this.countryCard(k);
      if ($('bAtt')) $('bAtt').onclick = () => { const from = att.sort((a, b) => G.movable(b) - G.movable(a))[0]; this.moveDialog(from, p); };
    }
  }

  recruitDialog(p) {
    const G = this.G, me = G.player, cs = G.cs[me];
    const max = Math.max(0, Math.min(Math.floor(cs.gold / COST.recruit), Math.floor(cs.manpower)));
    const opts = [1, 5, 10, 25, 50, 100].filter(n => n <= max);
    this.modal(`<h3>🛡️ Rekrutacja: ${esc(G.P[p].n)}</h3>
      <p>Jednostka = 1 tys. żołnierzy. Koszt: <b>${money(COST.recruit)}</b> i 1 tys. poborowych; utrzymanie ${money(COST.upkeep)} / miesiąc.</p>
      <p>Skarb: <b>${money(cs.gold)}</b> · pobór: <b>${units(cs.manpower)}</b> · możesz wystawić: <b>${units(max)}</b></p>
      <input type="range" id="rN" min="1" max="${Math.max(1, max)}" value="${Math.max(1, Math.min(10, max))}" ${max ? '' : 'disabled'}>
      <div class="row">${opts.map(n => `<button class="btn small" data-n="${n}">${n}</button>`).join('')}<button class="btn small" data-n="${max}">Maks.</button></div>
      <p id="rInfo"></p>
      <div class="row"><button class="btn primary" id="rGo" ${max ? '' : 'disabled'}>Rekrutuj</button><button class="btn" id="rNo">Anuluj</button></div>`);
    const upd = () => { const n = +$('rN').value; $('rInfo').innerHTML = `${units(n)} · koszt ${money(n * COST.recruit)}`; };
    $('rN').oninput = upd; upd();
    document.querySelectorAll('#mbox [data-n]').forEach(b => b.onclick = () => { $('rN').value = b.dataset.n; upd(); });
    $('rNo').onclick = () => this.closeModal();
    $('rGo').onclick = () => {
      const n = G.recruit(me, p, +$('rN').value);
      this.closeModal();
      if (n) this.toast(`Zrekrutowano ${units(n)} żołnierzy w: ${G.P[p].n}`, 'good');
      this.refresh(); this.showProvince(p);
    };
  }

  // ------------------------------------------------------------------ moves
  startMove(p) {
    const G = this.G;
    this.moveFrom = p; this.sel = p; this.V.sel = p;
    const n = G.movable(p);
    this.banner(`Ruch z <b>${esc(G.P[p].n)}</b> (${units(n)} gotowych) – wskaż cel <button class="btn small" id="bCan">Anuluj</button>`);
    $('bCan').onclick = () => this.cancelMove();
    $('sheet').classList.add('hidden');
    // bring the source and its neighbours into view, clear of the banner and the bottom bar
    const l = G.P[p].l, V = this.V;
    const [sx, sy] = V.mapToScreen(l[0], l[1]);
    if (sx < V.w * 0.2 || sx > V.w * 0.8 || sy < V.h * 0.3 || sy > V.h * 0.75) V.focus(l[0], l[1], Math.max(V.zoom, V.minZoom * 4));
    this.refreshMap();
  }
  cancelMove() { this.moveFrom = -1; $('banner').classList.add('hidden'); this.refreshMap(); }
  moveDialog(from, to) {
    const G = this.G, me = G.player, max = G.movable(from), attack = G.owner[to] !== me;
    if (max <= 0) { this.toast('Brak gotowych oddziałów w tej prowincji'); return; }
    const def = G.owner[to], dc = G.C[def];
    this.modal(`<h3>${attack ? '⚔️ Atak' : '➡️ Przemarsz'}: ${esc(G.P[to].n)}</h3>
      <p>Z: <b>${esc(G.P[from].n)}</b> · gotowe: <b>${units(max)}</b></p>
      ${attack ? `<p>Obrońca: ${flagOf(dc.iso)} ${esc(dc.name)} · wojsko ${units(G.army[to])} · siła obrony ${fmt(G.defense(to))}</p>` : ''}
      <input type="range" id="mN" min="1" max="${max}" value="${attack ? max : Math.ceil(max / 2)}">
      <div class="row"><button class="btn small" data-f=".25">25%</button><button class="btn small" data-f=".5">50%</button><button class="btn small" data-f=".75">75%</button><button class="btn small" data-f="1">Wszystkie</button></div>
      <p id="mInfo"></p>${attack ? '<div class="odds"><i id="mOdds"></i></div>' : ''}
      <div class="row"><button class="btn ${attack ? 'danger' : 'primary'}" id="mGo">${attack ? 'Atakuj' : 'Wyślij'}</button><button class="btn" id="mNo">Anuluj</button></div>`);
    const upd = () => {
      const n = +$('mN').value;
      if (attack) {
        const ch = G.winChance(n, from, to);
        $('mInfo').innerHTML = `${units(n)} · siła ataku ${fmt(n * G.cs[me].quality)} · szansa zwycięstwa <b>${Math.round(ch * 100)}%</b>`;
        $('mOdds').style.width = Math.round(ch * 100) + '%';
      } else $('mInfo').innerHTML = units(n);
    };
    $('mN').oninput = upd; upd();
    document.querySelectorAll('#mbox [data-f]').forEach(b => b.onclick = () => { $('mN').value = Math.max(1, Math.round(max * +b.dataset.f)); upd(); });
    $('mNo').onclick = () => this.closeModal();
    $('mGo').onclick = () => {
      const n = +$('mN').value; this.closeModal();
      const r = G.move(from, to, n);
      if (r && r.type === 'win') this.toast(`Zwycięstwo! Zdobyto: ${G.P[to].n} (straty ${units(r.lossA)})`, 'good');
      else if (r && r.type === 'loss') this.toast(`Atak odparty w: ${G.P[to].n}. Straty ${units(r.lossA)}, wróg stracił ${units(r.lossB)}`, 'bad');
      this.moveFrom = G.movable(from) > 0 ? from : -1;
      if (this.moveFrom >= 0) this.startMove(from); else { $('banner').classList.add('hidden'); }
      this.refresh();
      this.checkEnd();
    };
  }

  // ------------------------------------------------------------------ diplomacy
  openDiplomacy(tab = 'near') {
    const G = this.G, me = G.player, s = $('side'); s.classList.remove('hidden');
    const cadj = G.countryNeighbours()[me];
    let list = [];
    for (let k = 0; k < G.K; k++) {
      if (k === me || !G.cs[k].alive) continue;
      const war = G.atWar(me, k), ally = G.allied(me, k), near = cadj.has(k);
      if (tab === 'near' && !(near || war || ally)) continue;
      list.push({ k, war, ally, near, pow: G.power(k) });
    }
    list.sort((a, b) => (b.war - a.war) || (b.ally - a.ally) || (b.near - a.near) || (b.pow - a.pow));
    if (tab === 'all') list = list.slice(0, 250);
    s.innerHTML = `<header><h3>🤝 Dyplomacja</h3><button class="x" id="dx">×</button></header>
      <div class="tabs"><button class="btn small ${tab === 'near' ? 'primary' : ''}" data-t="near">Sąsiedzi i wojny</button><button class="btn small ${tab === 'all' ? 'primary' : ''}" data-t="all">Wszystkie państwa</button></div>
      <div class="list">${list.map(o => {
        const c = G.C[o.k], r = Math.round(G.relation(me, o.k)), tl = G.truceLeft(me, o.k);
        return `<div class="item" data-k="${o.k}"><span class="flag">${flagOf(c.iso)}</span><span class="nm">${esc(c.name)}</span>
          ${o.war ? '<span class="tag war">WOJNA</span>' : ''}${o.ally ? '<span class="tag ally">SOJUSZ</span>' : ''}${tl ? `<span class="tag truce">ROZEJM</span>` : ''}
          <span class="rel ${r > 0 ? 'pos' : r < 0 ? 'neg' : ''}">${r > 0 ? '+' : ''}${r}</span></div>`;
      }).join('') || '<p style="color:var(--mut);padding:12px">Brak państw</p>'}</div>`;
    $('dx').onclick = () => s.classList.add('hidden');
    s.querySelectorAll('[data-t]').forEach(b => b.onclick = () => this.openDiplomacy(b.dataset.t));
    s.querySelectorAll('[data-k]').forEach(b => b.onclick = () => this.countryCard(+b.dataset.k));
  }
  countryCard(k) {
    const G = this.G, me = G.player, c = G.C[k], cs = G.cs[k], e = G.economy(k);
    const war = G.atWar(me, k), ally = G.allied(me, k), tl = G.truceLeft(me, k), rel = Math.round(G.relation(me, k));
    const ratio = G.power(k) / Math.max(G.power(me), 1);
    const enemies = G.enemiesOf(k).map(x => G.C[x].name), allies = cs.allies.map(x => G.C[x].name);
    this.modal(`<h3><span class="flag">${flagOf(c.iso)}</span>${esc(c.name)}</h3>
      <div class="stats">
        <div class="stat"><b>${e.provs}</b><span>prowincje</span></div>
        <div class="stat"><b>${people(e.pop)}</b><span>ludność</span></div>
        <div class="stat"><b>${units(e.units)}</b><span>wojsko</span></div>
        <div class="stat"><b>${ratio < 0.5 ? 'dużo słabsze' : ratio < 0.9 ? 'słabsze' : ratio < 1.15 ? 'podobna' : ratio < 2 ? 'silniejsze' : 'dużo silniejsze'}</b><span>siła wobec Ciebie</span></div>
        <div class="stat"><b class="${rel > 0 ? 'pos' : rel < 0 ? 'neg' : ''}">${rel > 0 ? '+' : ''}${rel}</b><span>stosunki</span></div>
        <div class="stat"><b>${money(e.income)}</b><span>dochód / miesiąc</span></div>
      </div>
      ${allies.length ? `<p>Sojusznicy: ${esc(allies.join(', '))}</p>` : ''}${enemies.length ? `<p>W wojnie z: ${esc(enemies.join(', '))}</p>` : ''}
      ${war ? `<p>Wynik wojny (prowincje): <b>${G.warScore(me, k) > 0 ? '+' : ''}${G.warScore(me, k)}</b></p>` : ''}
      ${tl ? `<p>Rozejm jeszcze przez ${tl} mies.</p>` : ''}
      <div class="row">
        ${war ? `<button class="btn primary" id="cPeace">🕊️ Zaproponuj pokój</button>` : `<button class="btn danger" id="cWar" ${tl ? 'disabled' : ''}>⚔️ Wypowiedz wojnę</button>`}
        ${ally ? `<button class="btn" id="cBreak">Zerwij sojusz</button>` : (war ? '' : `<button class="btn blue" id="cAlly">🤝 Zaproponuj sojusz</button>`)}
        ${war ? '' : `<button class="btn" id="cGift">🎁 Podaruj ${money(Math.max(1, G.cs[me].gold * 0.1))}</button>`}
        <button class="btn" id="cShow">🗺️ Pokaż</button><button class="btn" id="cNo">Zamknij</button>
      </div>`);
    const done = () => { this.closeModal(); this.refresh(); if (!$('side').classList.contains('hidden')) this.openDiplomacy(); };
    if ($('cWar')) $('cWar').onclick = () => {
      this.confirm(`Wypowiedzieć wojnę państwu ${c.name}?${cs.allies.length ? ` Jego sojusznicy (${allies.join(', ')}) mogą przystąpić do wojny.` : ''}`, () => {
        G.declareWar(me, k); this.toast(`Wypowiedziano wojnę: ${c.name}`, 'bad'); done();
      });
    };
    if ($('cPeace')) $('cPeace').onclick = () => {
      if (G.acceptsPeace(k, me)) { G.makePeace(me, k); this.toast(`${c.name} przyjmuje pokój`, 'good'); }
      else this.toast(`${c.name} odrzuca pokój – liczy jeszcze na zwycięstwo`, 'bad');
      done();
    };
    if ($('cAlly')) $('cAlly').onclick = () => {
      if (G.acceptsAlliance(k, me)) { G.formAlliance(me, k); this.toast(`${c.name} zawiera z Tobą sojusz!`, 'good'); }
      else this.toast(`${c.name} odrzuca sojusz (potrzebne lepsze stosunki)`, 'bad');
      done();
    };
    if ($('cBreak')) $('cBreak').onclick = () => { G.breakAlliance(me, k); done(); };
    if ($('cGift')) $('cGift').onclick = () => { const g = G.gift(me, k, Math.max(1, Math.round(G.cs[me].gold * 0.1))); if (g) this.toast(`Podarowano ${money(g)} – stosunki się poprawiły`, 'good'); done(); };
    $('cShow').onclick = () => { this.closeModal(); $('side').classList.add('hidden'); const cp = G.cs[k].capital; if (cp >= 0) { const l = G.P[cp].l; this.V.focus(l[0], l[1], Math.max(this.V.zoom, this.V.minZoom * 3)); this.select(cp); } };
    $('cNo').onclick = () => this.closeModal();
  }

  // ------------------------------------------------------------------ turn flow
  endTurn() {
    if (this.busy) return;
    this.cancelMove(); this.select(-1);
    this.busy = true; $('busy').classList.remove('hidden');
    this.turnEvents = []; this.recording = true;
    setTimeout(() => {
      const G = this.G;
      G.offers = [];
      runAI(G);
      G.endTurnEconomy();
      this.recording = false; this.busy = false; $('busy').classList.add('hidden');
      this.save(); this.refresh();
      this.report();
      if (!this.checkEnd()) this.processOffers();
    }, 40);
  }
  onGame(t, d) {
    const G = this.G; if (this.mode !== 'play') return;
    const me = G.player;
    if (t === 'note' && d.who.includes(me) && !this.recording) this.toast(d.text);
    if (!this.recording) return;
    if (t === 'battle' && (d.a === me || d.b === me)) this.turnEvents.push(d);
    if (t === 'note' && d.who.includes(me)) this.turnEvents.push({ note: d.text });
    if (t === 'allyCall') this.queue.push({ type: 'allyCall', ...d });
  }
  report() {
    const G = this.G, me = G.player, ev = this.turnEvents;
    const lost = ev.filter(e => e.type === 'win' && e.b === me), held = ev.filter(e => e.type === 'loss' && e.b === me);
    const notes = ev.filter(e => e.note);
    if (!lost.length && !held.length && !notes.length) return;
    const lines = [];
    for (const n of notes) lines.push(`<p>📜 ${esc(n.note)}</p>`);
    for (const e of held) lines.push(`<p class="pos">🛡️ Odparto atak (${esc(G.C[e.a].name)}) na: ${esc(G.P[e.to].n)} – wróg stracił ${units(e.lossA)}</p>`);
    for (const e of lost) lines.push(`<p class="neg">🔥 Utracono: ${esc(G.P[e.to].n)} na rzecz państwa ${esc(G.C[e.a].name)}</p>`);
    this.queue.unshift({ type: 'report', html: `<h3>📅 ${esc(G.date())}</h3>${lines.join('')}<div class="row"><button class="btn primary" id="qOk">Dalej</button></div>` });
  }
  processOffers() {
    const G = this.G, me = G.player;
    for (const o of G.offers || []) this.queue.push(o);
    G.offers = [];
    const next = () => {
      const o = this.queue.shift(); if (!o) return;
      if (o.type === 'report') { this.modal(o.html, false); $('qOk').onclick = () => { this.closeModal(); next(); }; return; }
      const c = G.C[o.from !== undefined ? o.from : o.ally];
      if (o.type === 'peace' && G.atWar(me, o.from)) {
        this.modal(`<h3><span class="flag">${flagOf(c.iso)}</span>Propozycja pokoju</h3><p>${esc(c.name)} proponuje zakończenie wojny. Wynik wojny: <b>${G.warScore(me, o.from)}</b> prowincji.</p>
          <div class="row"><button class="btn primary" id="qY">Przyjmij</button><button class="btn" id="qN">Odrzuć</button></div>`, false);
        $('qY').onclick = () => { G.makePeace(me, o.from); this.closeModal(); this.refresh(); next(); };
        $('qN').onclick = () => { this.closeModal(); next(); };
      } else if (o.type === 'alliance' && !G.allied(me, o.from) && !G.atWar(me, o.from)) {
        this.modal(`<h3><span class="flag">${flagOf(c.iso)}</span>Propozycja sojuszu</h3><p>${esc(c.name)} proponuje sojusz obronny: jeśli ktoś Cię zaatakuje, przystąpi do wojny po Twojej stronie (i odwrotnie).</p>
          <div class="row"><button class="btn primary" id="qY">Przyjmij</button><button class="btn" id="qN">Odrzuć</button></div>`, false);
        $('qY').onclick = () => { G.formAlliance(me, o.from); this.closeModal(); this.refresh(); next(); };
        $('qN').onclick = () => { G.addRelation(me, o.from, -5); this.closeModal(); next(); };
      } else if (o.type === 'allyCall' && G.allied(me, o.ally) && !G.atWar(me, o.attacker)) {
        const a = G.C[o.attacker];
        this.modal(`<h3><span class="flag">${flagOf(c.iso)}</span>Wezwanie sojusznika</h3><p>${esc(a.name)} zaatakował Twojego sojusznika: ${esc(c.name)}. Czy przystępujesz do wojny?</p>
          <div class="row"><button class="btn danger" id="qY">Do broni!</button><button class="btn" id="qN">Pozostań z boku</button></div>`, false);
        $('qY').onclick = () => { G.joinWar(me, o.attacker); this.closeModal(); this.refresh(); next(); };
        $('qN').onclick = () => { G.addRelation(me, o.ally, -35); G.breakAlliance(o.ally, me); this.closeModal(); this.refresh(); next(); };
      } else next();
    };
    next();
  }
  checkEnd() {
    const G = this.G, me = G.player;
    if (!G.cs[me].alive) {
      try { localStorage.removeItem(SAVE); } catch (e) { }
      this.modal(`<h3>🏳️ Upadek</h3><p>Twoje państwo przestało istnieć (${esc(G.date())}).</p><div class="row"><button class="btn primary" id="qM">Menu główne</button></div>`, false);
      $('qM').onclick = () => this.showMenu();
      return true;
    }
    const share = G.economy(me).provs / G.N;
    if (share >= 0.5 && !this.wonShown) {
      this.wonShown = true;
      this.modal(`<h3>👑 Dominium!</h3><p>Panujesz nad połową prowincji świata. Możesz grać dalej.</p><div class="row"><button class="btn primary" id="qOk2">Graj dalej</button></div>`);
      $('qOk2').onclick = () => this.closeModal();
    }
    return false;
  }
  save() { try { localStorage.setItem(SAVE, this.G.save()); } catch (e) { } }
  gameMenu() {
    const G = this.G;
    this.modal(`<h3>☰ Menu</h3><p>${flagOf(G.C[G.player].iso)} ${esc(G.C[G.player].name)} · ${esc(G.date())}</p>
      <div class="row"><button class="btn" id="gLog">📜 Kronika</button><button class="btn" id="gHelp">❔ Jak grać</button></div>
      <div class="row"><button class="btn" id="gSave">💾 Zapisz</button><button class="btn danger" id="gQuit">Menu główne</button><button class="btn primary" id="gNo">Wróć do gry</button></div>`);
    $('gLog').onclick = () => this.chronicle();
    $('gHelp').onclick = () => this.help();
    $('gSave').onclick = () => { this.save(); this.toast('Zapisano grę', 'good'); this.closeModal(); };
    $('gQuit').onclick = () => { this.save(); this.showMenu(); };
    $('gNo').onclick = () => this.closeModal();
  }
  chronicle() {
    const G = this.G;
    const items = G.log.slice(-80).reverse().map(l => `<p style="margin:4px 0"><span style="color:var(--mut)">${esc(MONTHS_SHORT(l.turn))}</span> ${esc(l.text)}</p>`).join('');
    this.modal(`<h3>📜 Kronika świata</h3>${items || '<p>Na razie spokojnie…</p>'}<div class="row"><button class="btn" id="cOk">Zamknij</button></div>`);
    $('cOk').onclick = () => this.closeModal();
  }
  help() {
    this.modal(`<h3>❔ Jak grać</h3>
      <p><b>Cel:</b> rozwijaj swoje państwo i podbijaj świat. Gra toczy się w turach – jedna tura to miesiąc.</p>
      <p><b>Mapa:</b> przeciągaj jednym palcem, przybliżaj dwoma. Dotknij prowincji, by zobaczyć szczegóły.</p>
      <p><b>Wojsko:</b> w swojej prowincji wybierz <i>Rekrutuj</i> (kosztuje skarb i poborowych) albo <i>Przesuń / atakuj</i>, a potem wskaż sąsiednią prowincję. Oddziały ruszają się raz na turę. Prowincje połączone morzem też są sąsiadami.</p>
      <p><b>Bitwy:</b> o wyniku decydują liczebność, jakość armii (zamożność kraju) i premia obrońcy (stolice bronią się lepiej). Puste prowincje broni pospolite ruszenie.</p>
      <p><b>Gospodarka:</b> dochód pochodzi z PKB prowincji; wojsko kosztuje żołd. Zdobyte ziemie dają pełny dochód dopiero po kilku latach.</p>
      <p><b>Dyplomacja:</b> wypowiadaj wojny, proponuj pokój i sojusze, poprawiaj stosunki prezentami. Sojusznicy bronią się nawzajem. Po pokoju obowiązuje 18-miesięczny rozejm.</p>
      <div class="row"><button class="btn primary" id="hOk">Rozumiem</button></div>`);
    $('hOk').onclick = () => this.closeModal();
  }

  // ------------------------------------------------------------------ rendering state
  refresh() { if (this.mode !== 'play') return; this.refreshHUD(); this.refreshMap(); }
  refreshHUD() {
    const G = this.G, me = G.player, c = G.C[me], cs = G.cs[me], e = G.economy(me);
    $('top').innerHTML = `<div class="who"><span class="flag">${flagOf(c.iso)}</span><span>${esc(c.name)}</span></div>
      <span class="chip" title="skarb">💰 ${money(cs.gold)} <small class="${e.net >= 0 ? 'pos' : 'neg'}">${e.net >= 0 ? '+' : ''}${money(e.net)}</small></span>
      <span class="chip" title="poborowi">👥 ${units(cs.manpower)}</span>
      <span class="chip" title="wojsko">⚔️ ${units(e.units)}</span>
      <span class="chip" title="prowincje">🏰 ${e.provs}</span>
      <span class="chip" title="data">📅 ${esc(G.date())}</span>`;
  }
  diplomaticColors() {
    const G = this.G, me = G.player;
    return G.C.map((c, k) => {
      if (k === me) return '#d9b45a';
      if (G.atWar(me, k)) return '#b8402c';
      if (G.allied(me, k)) return '#3f7cc2';
      if (G.truceLeft(me, k)) return '#7c8a94';
      const r = G.relation(me, k);
      const t = Math.max(-1, Math.min(1, r / 60));
      const base = [92, 90, 84], pos = [96, 140, 92], neg = [140, 92, 80];
      const tgt = t >= 0 ? pos : neg, a = Math.abs(t);
      const col = base.map((v, i) => Math.round(v + (tgt[i] - v) * a));
      return '#' + col.map(v => v.toString(16).padStart(2, '0')).join('');
    });
  }
  refreshMap() {
    const G = this.G, V = this.V, me = G.player;
    V.setColors(this.mapMode === 'dip' ? this.diplomaticColors() : G.C.map(c => c.color));
    let hl = null;
    if (this.moveFrom >= 0) {
      hl = new Uint8Array(G.N);
      for (const j of G.adj[this.moveFrom]) if (G.canMove(this.moveFrom, j)) hl[j] = G.owner[j] === me ? 255 : 128;
    }
    V.setOwners(G.owner, hl);
    V.setLabels(this.computeLabels(G.owner, G.cs));
    // army badges: own provinces, enemies at war, and provinces next to own territory
    const B = [];
    const near = new Uint8Array(G.N);
    for (let i = 0; i < G.N; i++) if (G.owner[i] === me) { near[i] = 1; for (const j of G.adj[i]) near[j] = 1; }
    for (let i = 0; i < G.N; i++) {
      if (G.army[i] <= 0) continue;
      const o = G.owner[i];
      if (!(near[i] || G.atWar(me, o))) continue;
      const l = G.P[i].l;
      B.push({ x: l[0], y: l[1], text: fmt(G.army[i]), color: G.C[o].color, mine: o === me });
    }
    V.setBadges(B);
    V.dirty = true;
  }
  computeLabels(owner, cs) {
    const G = this.G, V = this.V, N = G.N, area = V.areas;
    const seen = new Uint8Array(N), out = [];
    const clusters = Array.from({ length: G.K }, () => []);
    for (let s = 0; s < N; s++) {
      if (seen[s]) continue;
      const k = owner[s], stack = [s], mem = []; seen[s] = 1;
      while (stack.length) {
        const a = stack.pop(); mem.push(a);
        for (const b of G.P[a].nb) if (!seen[b] && owner[b] === k) { seen[b] = 1; stack.push(b); }
      }
      let A = 0, cx = 0, cy = 0;
      for (const m of mem) { A += area[m]; cx += G.P[m].l[0] * area[m]; cy += G.P[m].l[1] * area[m]; }
      clusters[k].push({ mem, A, cx: cx / A, cy: cy / A });
    }
    for (let k = 0; k < G.K; k++) {
      if (cs && !cs[k].alive) continue;
      const cl = clusters[k].sort((a, b) => b.A - a.A);
      if (!cl.length) continue;
      const name = G.C[k].name;
      for (const c of cl) {
        if (c.A < cl[0].A * 0.3 || c.A < 0.4) break;
        let best = c.mem[0], bd = 1e9;
        for (const m of c.mem) { const d = (G.P[m].l[0] - c.cx) ** 2 + (G.P[m].l[1] - c.cy) ** 2 - area[m] * 0.02; if (d < bd) { bd = d; best = m; } }
        const L = G.P[best].l, s = Math.sqrt(c.A);
        const size = Math.min(1.45 * s / Math.max(name.length, 3), 0.42 * s);
        out.push({ text: name, x: (L[0] + c.cx) / 2, y: (L[1] + c.cy) / 2, size });
      }
    }
    return out;
  }

  // ------------------------------------------------------------------ widgets
  banner(html) { const b = $('banner'); b.innerHTML = html; b.classList.remove('hidden'); }
  modal(html, dismiss = true) { $('mbox').innerHTML = html; $('modal').classList.remove('hidden'); this.modalDismiss = dismiss; this.modalAt = performance.now(); $('toasts').innerHTML = ''; }
  closeModal() { $('modal').classList.add('hidden'); $('mbox').innerHTML = ''; }
  confirm(text, yes) {
    this.modal(`<h3>Na pewno?</h3><p>${esc(text)}</p><div class="row"><button class="btn danger" id="yY">Tak</button><button class="btn" id="yN">Nie</button></div>`);
    $('yY').onclick = () => { this.closeModal(); yes(); };
    $('yN').onclick = () => this.closeModal();
  }
  toast(text, kind = '') {
    if (!$('modal').classList.contains('hidden')) return;
    $('toasts').style.top = $('banner').classList.contains('hidden') ? '' : 'calc(env(safe-area-inset-top) + 112px)';
    const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = text;
    const box = $('toasts'); box.appendChild(t);
    while (box.children.length > 3) box.removeChild(box.firstChild);
    setTimeout(() => t.remove(), 3800);
  }
}

const MS = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];
function MONTHS_SHORT(turn) { return `${MS[turn % 12]} ${2026 + Math.floor(turn / 12)}`; }
