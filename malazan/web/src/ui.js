// User interface: menu, chapter and faction choice, HUD, province panel, recruitment, moves with heroes, warren magic,
// assassins, diplomacy, heroes, the Deck of Dragons, chapter events, goals, codex and the turn flow.
import { SPELLS, TERRAIN_PL, MOC_CAP, DIFF, FORT_COST, FORT_MAX, FORT_DEF, total } from './game.js';
import { FACTIONS, HEROES, CHAPTERS, CODEX, CREDITS, UCLASS } from './lore.js';
import { runAI } from './ai.js';
import { shieldSVG, symbolSVG, classSVG, classTile } from './emblems.js';

const $ = id => document.getElementById(id);
const fmt = n => Math.round(n).toLocaleString('pl-PL');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sgn = n => (n > 0 ? '+' : n < 0 ? '−' : '') + fmt(Math.abs(n));
const SAVE = 'malazan_save_v1', PROG = 'malazan_progress_v1', DIFFK = 'malazan_diff_v1', REPK = 'malazan_reports_v1';
const KIND_PL = { city: 'miasto', town: 'osada', land: 'kraina', region: 'kraina', island: 'wyspa' };
const TYPE_ICON = { commander: '⚔️', mage: '✨', assassin: '🗡️', ascendant: '👑', schemer: '🎭' };
const TYPE_PL = { commander: 'dowódca', mage: 'mag', assassin: 'skrytobójca', ascendant: 'ascendent', schemer: 'intrygant' };
function people(p) { if (p >= 1e6) return (p / 1e6).toFixed(1).replace('.', ',') + ' mln'; if (p >= 1e3) return Math.round(p / 1e3) + ' tys.'; return fmt(p); }
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
function lsDel(k) { try { localStorage.removeItem(k); } catch (e) { } }

export class UI {
  constructor(G, V) {
    this.G = G; this.V = V; this.mode = 'menu'; this.sel = -1; this.moveFrom = -1; this.target = null; this.mapMode = 'pol';
    this.queue = []; this.turnEvents = [];
    this.diff = Math.max(0, Math.min(2, parseInt(lsGet(DIFFK) || '1', 10) || 0));
    this.reports = lsGet(REPK) !== '0';
    V.setIcons(G.F.map(f => shieldSVG(f.emblem, 30)), Object.fromEntries(Object.keys(UCLASS).map(c => [c, classSVG(c, '#f1e4c4', 26)])));
    G.on((t, d) => this.onGame(t, d));
    $('mNew').onclick = () => this.showChapters();
    $('mCont').onclick = () => this.continueGame();
    $('mCodex').onclick = () => this.codex();
    $('mHelp').onclick = () => this.help();
    $('mCred').onclick = () => this.credits();
    $('bEnd').onclick = () => this.endTurn();
    $('bDip').onclick = () => this.openDiplomacy();
    $('bHero').onclick = () => this.openHeroes();
    $('bGoal').onclick = () => this.goalModal();
    $('bMode').onclick = () => this.cycleMapMode();
    $('bMenu').onclick = () => this.gameMenu();
    $('modal').onclick = e => { if (e.target.id === 'modal' && this.modalDismiss && performance.now() - this.modalAt > 400) this.closeModal(); };
    window.onBack = () => this.back();
    $('mCont').classList.toggle('hidden', !this.hasSave());
    this.menuMap();
  }

  hasSave() { return !!lsGet(SAVE); }
  progress() { try { return JSON.parse(lsGet(PROG) || '{}'); } catch (e) { return {}; } }
  markWon(chId, f) { const p = this.progress(); p[chId] = p[chId] || []; if (!p[chId].includes(f)) p[chId].push(f); lsSet(PROG, JSON.stringify(p)); }
  shield(k, size = 26) { const F = this.G.F[k]; return shieldSVG(F.emblem, size); }
  fshield(key, size = 26) { return shieldSVG(FACTIONS[key].emblem, size); }

  // ------------------------------------------------------------------ menu map: the whole world, painted terrain only
  menuMap() {
    const G = this.G, V = this.V;
    V.setColors(G.F.map(f => f.color));
    V.setInactive(1023); V.setMode('ter');
    V.setOwners(new Int16Array(G.N).fill(G.WILD));
    V.setLabels(this.continentLabels());
    V.setPlaces(G.D.places, null);
    V.setBadges([]);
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
  hideAll() { ['top', 'bottom', 'banner', 'sheet', 'side'].forEach(id => $(id).classList.add('hidden')); this.closeModal(); this.sel = -1; this.V.sel = -1; this.moveFrom = -1; this.target = null; }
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
    V.setOwners(G.owner); V.setLabels(this.computeLabels(G.owner)); V.setPlaces(G.D.places, G.active); V.setBadges([]);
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
    try { ok = !!s && this.G.load(s); } catch (e) { ok = false; }
    if (!ok) { this.toast('Nie udało się wczytać zapisu', 'bad'); return; }
    this.lastStart = [this.G.chId, this.G.F[this.G.player].key];
    this.enterPlay();
    const cap = this.G.cs[this.G.player].capital;
    if (cap >= 0) { const l = this.G.P[cap].l; this.V.focus(l[0], l[1], Math.max(this.V.worldZoom(this.G.ch.view[2]) * 1.6, 9)); }
  }
  enterPlay() {
    this.mode = 'play'; this.hideAll(); $('menu').classList.add('hidden'); $('chapters').classList.add('hidden');
    $('top').classList.remove('hidden'); $('bottom').classList.remove('hidden');
    this.V.setMode(this.mapMode === 'ter' ? 'ter' : 'pol');
    this.refresh();
  }

  // ------------------------------------------------------------------ input
  onTap(sx, sy) {
    const G = this.G, p = this.V.pick(sx, sy);
    if (this.mode !== 'play') return;
    if (this.target) {
      if (p >= 0 && this.target.list.includes(p)) this.spellAt(p); else this.cancelTarget();
      return;
    }
    if (this.moveFrom >= 0) {
      if (p >= 0 && p !== this.moveFrom && G.canMove(this.moveFrom, p)) { this.moveDialog(this.moveFrom, p); return; }
      if (p >= 0 && G.owner[p] === G.player && p !== this.moveFrom && this.canStartMove(p)) { this.startMove(p); return; }
      this.cancelMove();
      if (p < 0) return;
    }
    if (p < 0) { this.select(-1); return; }
    if (!G.active[p]) { this.select(-1); this.toast(`${G.P[p].n} – poza obszarem tego rozdziału`); return; }
    this.select(p);
  }
  back() {
    if (!$('modal').classList.contains('hidden')) {
      // a unit card opened from another dialog goes back to that dialog
      if (this.modalUp) { const f = this.modalUp; this.modalUp = null; f(); return true; }
      if (this.modalDismiss !== false) this.closeModal();
      return true;
    }
    if (!$('side').classList.contains('hidden')) { $('side').classList.add('hidden'); return true; }
    if (this.target) { this.cancelTarget(); return true; }
    if (this.moveFrom >= 0) { this.cancelMove(); return true; }
    if (!$('sheet').classList.contains('hidden')) { this.select(-1); return true; }
    if (this.mode === 'chapter') { $('banner').classList.add('hidden'); this.showChapters(); return true; }
    if (this.mode === 'chapters') { this.showMenu(); return true; }
    if (this.mode === 'play') { this.gameMenu(); return true; }
    return false;
  }

  // ------------------------------------------------------------------ province panel
  select(p) {
    this.sel = p; this.V.sel = p; this.V.dirty = true;
    if (p < 0) { $('sheet').classList.add('hidden'); return; }
    this.showProvince(p);
    if (this.sideLayout()) this.ensureVisible(p, true);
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
    return list.map(h => `<span class="hchip ${this.G.wounded(h) ? 'wnd' : ''} ${h.f !== me ? 'enemy' : ''}" data-h="${h.key}">${TYPE_ICON[HEROES[h.key].type]} ${esc(HEROES[h.key].name)}${this.G.wounded(h) ? ' (ranny)' : ''}</span>`).join('');
  }
  bindChips(root) { root.querySelectorAll('[data-h]').forEach(el => el.onclick = e => { e.stopPropagation(); this.heroCard(el.dataset.h); }); }
  canStartMove(p) { const G = this.G; return G.movable(p) > 0 || G.heroesAt(p, G.player).some(h => G.canHeroMove(h)); }
  sigil(U, size = 18) { const em = FACTIONS[U.f].emblem; return shieldSVG([U.sym || em[0], em[1], em[2]], size); }
  troopChips(p, list, lockOf) {
    const G = this.G;
    return `<div class="troops">${list.map(([u, c]) => {
      const U = G.U[u], lk = lockOf ? lockOf(u) : 0;
      return `<span class="tchip" data-u="${u}" data-k="${G.fidx[U.f]}">${classTile(U.c, 22)}<b>${fmt(c)}</b><span>${esc(U.n)}</span>${lk ? `<i title="ruszyły w tym miesiącu">⏳${fmt(lk)}</i>` : ''}</span>`;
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
      </div>
      <p style="color:var(--mut);font-size:13.5px">${esc(U.C.info)}</p>
      <div class="row"><button class="btn" id="uiOk">${back ? 'Wróć' : 'Zamknij'}</button></div>`);
    this.modalUp = back;
    $('uiOk').onclick = () => { if (back) back(); else this.closeModal(); };
  }
  showProvince(p) {
    const G = this.G, P = G.P[p], k = G.owner[p], me = G.player, mine = k === me;
    const heroes = G.heroesAt(p);
    const s = $('sheet'); s.classList.remove('hidden');
    const cap = k !== G.WILD && G.cs[k].capital === p;
    const att = mine ? [] : G.adj[p].filter(j => G.owner[j] === me && G.movable(j) > 0 && G.canMove(j, p));
    const mages = mine ? G.heroesAt(p, me).filter(h => G.mageOk(h)) : [];
    const assassins = mine ? G.heroesAt(p, me).filter(h => G.assassinReady(h) && G.assassinTargets(h).length) : [];
    const comp = G.comp(p);
    s.innerHTML = `<h2>${this.shield(k, 26)}${esc(P.n)}${cap ? ' <span title="siedziba władzy">★</span>' : ''}<button class="x" id="sx">×</button></h2>
      <div class="sub">${esc(G.fname(k))} ${this.status(k)}· ${TERRAIN_PL[P.t] || P.t}, ${KIND_PL[P.kind] || ''}${G.fort[p] ? ` · 🏰 umocnienia ${G.fort[p]}/${FORT_MAX}` : ''}${P.ot ? ' · <span style="color:#e3b26b">otataral – magia nie działa</span>' : ''}${G.held[p] < 24 ? ' · <span style="color:#e3b26b">ziemia świeżo zdobyta</span>' : ''}</div>
      <div class="stats">
        <div class="stat"><b>${people(P.p)}</b><span>ludność</span></div>
        <div class="stat"><b>${k === G.WILD ? '—' : G.provIncome(p).toFixed(1).replace('.', ',')}</b><span>złoto / mies.</span></div>
        <div class="stat"><b>${fmt(G.army[p])}</b><span>oddziały${mine && G.locked[p] ? ` (${G.movable(p)} gotowe)` : ''}</span></div>
        <div class="stat"><b>${fmt(G.defense(p))}</b><span>siła obrony</span></div>
      </div>
      ${comp.length ? this.troopChips(p, comp, mine ? u => G.lockT[p * G.UT + u] : null) : ''}
      ${heroes.length ? `<div class="row">${this.heroChips(heroes, me)}</div>` : ''}
      <div class="row" id="pAct"></div>`;
    $('sx').onclick = () => this.select(-1);
    this.bindChips(s); this.bindTroops(s);
    const act = $('pAct');
    if (mine) {
      const fl = G.fort[p], fortTxt = fl >= FORT_MAX ? '🏰 Mury: maks.' : `🏰 ${fl ? 'Rozbuduj mury' : 'Umocnij'} (${FORT_COST[fl]} zł)`;
      act.innerHTML = `<button class="btn" id="bRec" ${G.T(me).noRecruit ? 'disabled' : ''}>🛡️ Rekrutuj</button>
        <button class="btn primary" id="bMove" ${this.canStartMove(p) ? '' : 'disabled'}>⚔️ Przesuń / atakuj</button>
        ${mages.length ? `<button class="btn magic" id="bSpell">✨ Czary</button>` : ''}
        ${assassins.length ? `<button class="btn danger" id="bAss">🗡️ Zamach</button>` : ''}
        <button class="btn" id="bFort" ${G.canFort(me, p) ? '' : 'disabled'}>${fortTxt}</button>`;
      $('bRec').onclick = () => this.recruitDialog(p);
      $('bMove').onclick = () => this.startMove(p);
      if ($('bSpell')) $('bSpell').onclick = () => this.spellDialog(p);
      if ($('bAss')) $('bAss').onclick = () => this.assassinDialog(assassins[0]);
      $('bFort').onclick = () => {
        if (G.buildFort(me, p)) this.toast(`${P.n}: umocnienia poziom ${G.fort[p]} – obrona +${Math.round(FORT_DEF * 100 * G.fort[p])}%`, 'good');
        this.refresh(); this.showProvince(p);
      };
    } else {
      act.innerHTML = (k !== G.WILD ? `<button class="btn" id="bCt">${this.shield(k, 18)} ${esc(G.sname(k))}</button>` : '') +
        (G.hostile(me, k) && att.length ? `<button class="btn danger" id="bAtt">⚔️ Atakuj</button>` : '');
      if ($('bCt')) $('bCt').onclick = () => this.factionCard(k);
      if ($('bAtt')) $('bAtt').onclick = () => { const from = att.sort((a, b) => G.movable(b) - G.movable(a))[0]; this.moveDialog(from, p); };
    }
  }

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
      <p style="color:var(--mut);font-size:13.5px;margin-top:0">Skarb: <b style="color:var(--txt)">${fmt(cs.gold)}</b> złota · pobór: <b style="color:var(--txt)">${fmt(cs.manpower)}</b>. Nowe oddziały ruszą w następnym miesiącu.</p>
      <div class="dgrid"><div class="dl"><div class="ulist">${list.map(u => {
        const X = G.U[u], st = G.unitStr(me, u);
        return `<div class="urow ${u === sel ? 'on' : ''}" data-u="${u}">${classTile(X.c, 30)}${this.sigil(X, 22)}<span class="tn">${esc(X.n)}<small>${esc(X.C.name)} · atak ${st.atk.toFixed(1).replace('.', ',')} · obrona ${st.def.toFixed(1).replace('.', ',')}</small></span><b>${G.unitCost(me, u).toFixed(1).replace('.', ',')}</b></div>`;
      }).join('')}</div></div><div class="dr">
      <p class="lore" style="font-size:14px;margin:8px 0 2px">${esc(U.d)}</p>
      <p style="color:var(--mut);font-size:12.5px;margin:2px 0 6px">${esc(U.C.info)} Żołd ${G.unitUpkeep(me, sel).toFixed(2).replace('.', ',')} zł / mies.</p>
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
      if (n) this.toast(`Zrekrutowano ${fmt(n)} × ${U.n} w: ${G.P[p].n}`, 'good');
      this.refresh(); this.showProvince(p);
    };
  }

  // ------------------------------------------------------------------ moves
  startMove(p) {
    const G = this.G;
    this.moveFrom = p; this.sel = p; this.V.sel = p;
    const n = G.movable(p), hs = G.heroesAt(p, G.player).filter(h => G.canHeroMove(h)).length;
    this.banner(`Ruch z <b>${esc(G.P[p].n)}</b> (${fmt(n)} oddz.${hs ? `, bohaterowie: ${hs}` : ''}) – wskaż cel`, `<button class="btn small" id="bCan">Anuluj</button>`);
    $('bCan').onclick = () => this.cancelMove();
    $('sheet').classList.add('hidden');
    this.ensureVisible(p);
    this.refreshMap();
  }
  sideLayout() { return window.matchMedia('(orientation: landscape) and (max-height: 560px)').matches; }
  ensureVisible(p, keepZoom = false) {
    const l = this.G.P[p].l, V = this.V;
    const [sx, sy] = V.mapToScreen(l[0], l[1]);
    if (this.sideLayout() && !$('sheet').classList.contains('hidden')) {
      // the panel covers the left part of the screen: aim for the middle of the free part on the right
      const left = Math.min(V.w * 0.5, 460) + 16;
      if (sx < left + 20 || sx > V.w - 30 || sy < V.h * 0.2 || sy > V.h * 0.8) {
        V.focus(l[0], l[1], keepZoom ? V.zoom : Math.max(V.zoom, 9));
        V.cx -= ((left + V.w) / 2 - V.w / 2) / V.zoom; V.clamp(); V.dirty = true;
      }
      return;
    }
    if (sx < V.w * 0.2 || sx > V.w * 0.8 || sy < V.h * 0.3 || sy > V.h * 0.72) V.focus(l[0], l[1], Math.max(V.zoom, 9));
  }
  cancelMove() { this.moveFrom = -1; $('banner').classList.add('hidden'); this.refreshMap(); }
  moveDialog(from, to) {
    const G = this.G, me = G.player, max = G.movable(from), attack = G.owner[to] !== me;
    const heroes = G.heroesAt(from, me).filter(h => G.canHeroMove(h));
    if (max <= 0 && (attack || !heroes.length)) { this.toast('Brak gotowych oddziałów w tej prowincji'); return; }
    const def = G.owner[to], dh = G.heroesAt(to, def), mv = G.movComp(from), dcomp = G.comp(to);
    const init = attack ? 1 : 0.5;
    this.modal(`<h3>${attack ? '⚔️ Atak' : '➡️ Przemarsz'}: ${esc(G.P[to].n)}</h3>
      <p style="margin-top:0">Z: <b>${esc(G.P[from].n)}</b> · gotowe: <b>${fmt(max)}</b>${!G.P[from].nb.includes(to) ? ' · <span style="color:#e3b26b">desant z morza (−20%, nie dotyczy latających)</span>' : ''}</p>
      <div class="dgrid"><div class="dl">${attack ? `<div class="foe">${this.shield(def, 20)} <b>${esc(G.fname(def))}</b> · ${fmt(G.army[to])} oddz. · ${TERRAIN_PL[G.P[to].t]}${G.P[to].kind === 'city' ? ', miasto' : G.P[to].kind === 'town' ? ', osada' : ''}${G.fort[to] ? `, umocnienia ${G.fort[to]}` : ''}
        ${dcomp.length ? this.troopChips(to, dcomp) : '<div style="color:var(--mut);font-size:13px">bez wojska – broni się tylko miejscowa ludność</div>'}
        ${dh.length ? `<div class="row" style="margin-top:4px">${this.heroChips(dh, me)}</div>` : ''}</div>` : ''}
      ${mv.length ? `<div class="mvl">${mv.map(([u, c]) => `<div class="mrow">${classTile(G.U[u].c, 26)}<span class="tn">${esc(G.U[u].n)}</span><input type="range" min="0" max="${c}" value="${Math.round(c * init)}" data-mu="${u}"><b id="mc${u}"></b></div>`).join('')}</div>` : ''}</div><div class="dr">
      ${mv.length ? `<div class="row" style="margin-top:4px"><button class="btn small" data-f="0">Nikt</button><button class="btn small" data-f=".25">25%</button><button class="btn small" data-f=".5">50%</button><button class="btn small" data-f=".75">75%</button><button class="btn small" data-f="1">Wszyscy</button></div>` : ''}
      <p id="mInfo"></p>${attack ? '<div class="odds"><i id="mOdds"></i></div>' : ''}
      ${heroes.length ? `<p style="margin:10px 0 0;color:var(--mut)">Bohaterowie idący z armią:</p><div class="hchecks">${heroes.map(h => `<label class="check"><input type="checkbox" data-hk="${h.key}" ${HEROES[h.key].type !== 'assassin' && HEROES[h.key].type !== 'schemer' ? 'checked' : ''}> ${TYPE_ICON[HEROES[h.key].type]} ${esc(HEROES[h.key].name)}${G.wounded(h) ? ' (ranny)' : ''}</label>`).join('')}</div>` : ''}
      <div class="row stick"><button class="btn ${attack ? 'danger' : 'primary'}" id="mGo">${attack ? 'Atakuj' : 'Wyślij'}</button><button class="btn" id="mNo">Anuluj</button></div></div></div>`, true, true);
    this.bindTroops($('mbox'));
    this.modalBack = () => { this.modalBack = null; this.moveDialog(from, to); };
    const sliders = () => [...document.querySelectorAll('#mbox [data-mu]')];
    const listNow = () => sliders().map(r => [+r.dataset.mu, +r.value]).filter(([, c]) => c > 0);
    const picked = () => [...document.querySelectorAll('#mbox [data-hk]')].filter(c => c.checked).map(c => c.dataset.hk);
    const upd = () => {
      const L = listNow(), n = total(L), hk = picked();
      for (const r of sliders()) $('mc' + r.dataset.mu).textContent = `${r.value}/${r.max}`;
      if (attack) {
        const hs = hk.map(x => G.heroByKey(x));
        const ch = n > 0 ? G.winChance(from, to, n, hs, L) : 0;
        $('mInfo').innerHTML = `${fmt(n)} oddz. · siła ataku <b>${fmt(n > 0 ? G.attack(from, to, n, hs, L) : 0)}</b> wobec obrony <b>${fmt(G.defense(to, hs))}</b> · szansa zwycięstwa <b>${Math.round(ch * 100)}%</b>`;
        $('mOdds').style.width = Math.round(ch * 100) + '%';
      } else $('mInfo').innerHTML = `${fmt(n)} oddz.${hk.length ? ` i bohaterowie: ${hk.length}` : ''}`;
      $('mGo').disabled = attack ? n < 1 : (n < 1 && !hk.length);
    };
    sliders().forEach(r => r.oninput = upd);
    document.querySelectorAll('#mbox [data-hk]').forEach(c => c.onchange = upd);
    document.querySelectorAll('#mbox [data-f]').forEach(b => b.onclick = () => { for (const r of sliders()) r.value = Math.round(+r.max * +b.dataset.f); upd(); });
    upd();
    $('mNo').onclick = () => { this.modalBack = null; this.closeModal(); };
    $('mGo').onclick = () => {
      const L = listNow(), hk = picked(); this.modalBack = null; this.closeModal();
      const r = G.move(from, to, total(L), hk, L);
      if (r && (r.type === 'win' || r.type === 'loss')) {
        if (this.reports) this.battleReport(r);
        else if (r.type === 'win') this.toast(`Zwycięstwo! Zdobyto: ${G.P[to].n} (straty ${fmt(r.lossA)})`, 'good');
        else this.toast(`Atak odparty w: ${G.P[to].n}. Straty ${fmt(r.lossA)}, wróg stracił ${fmt(r.lossB)}`, 'bad');
        if (!this.reports && r.fates) for (const [key, f] of r.fates) if (f !== 'wounded' || G.heroByKey(key).f === me) this.toast(`${HEROES[key].name}: ${f === 'dead' ? 'poległ(a)!' : f === 'reborn' ? 'zginął i powstał znów' : 'ranny/ranna'}`, f === 'dead' && G.heroByKey(key).f === me ? 'bad' : '');
      }
      this.moveFrom = this.canStartMove(from) && G.owner[from] === me ? from : -1;
      if (this.moveFrom >= 0) this.startMove(from); else $('banner').classList.add('hidden');
      this.refresh();
      if (!(r && this.reports && (r.type === 'win' || r.type === 'loss'))) this.checkEnd();
    };
  }
  battleReport(r) {
    const G = this.G, me = G.player, win = r.type === 'win';
    const side = (k, list, lost, heroes, label) => `<div class="bside"><div class="bh">${this.shield(k, 22)}<span><b>${esc(G.fname(k))}</b><small>${label}</small></span></div>
      ${list.map(([u, c]) => { const l = (lost.find(x => x[0] === u) || [0, 0])[1]; return `<div class="brow">${classTile(G.U[u].c, 20)}<span>${esc(G.U[u].n)}</span><b>${fmt(c)}</b>${l ? `<i class="neg">−${fmt(l)}</i>` : '<i></i>'}</div>`; }).join('') || '<div class="brow"><span style="color:var(--mut)">tylko miejscowa ludność</span></div>'}
      ${heroes.length ? `<div class="bhero">${heroes.map(x => `${TYPE_ICON[HEROES[x].type]} ${esc(HEROES[x].name)}`).join(', ')}</div>` : ''}</div>`;
    const fate = { dead: 'poległ(a)', wounded: 'ranny/ranna', reborn: 'zginął i powstał znów' };
    const title = r.a === me ? (win ? '🏆 Zwycięstwo' : '💥 Atak odparty') : (win ? '🔥 Klęska' : '🛡️ Obrona');
    this.modal(`<h3>${title}: ${esc(G.P[r.to].n)}</h3>
      <p style="margin-top:0">Straty: <b>${fmt(r.lossA)}</b> po stronie atakujących, <b>${fmt(r.lossB)}</b> po stronie obrońców.${win && r.fled ? ` ${fmt(r.fled)} obrońców wycofało się.` : ''}${win ? ` ${esc(G.P[r.to].n)} przechodzi w ręce: ${esc(G.fname(r.a))}.` : ''}</p>
      ${r.fates.length ? `<p>${r.fates.map(([k2, f]) => `${esc(HEROES[k2].name)}: <b class="${f === 'dead' ? 'neg' : ''}">${fate[f] || f}</b>`).join(' · ')}</p>` : ''}
      <div class="bgrid">${side(r.a, r.sent, r.lostA, r.heroes, 'atakujący')}${side(r.b, r.defComp, r.lostB, r.defHeroes, 'obrońcy')}</div>
      <label class="check" style="margin-top:8px"><input type="checkbox" id="brOff"> Nie pokazuj więcej raportów z bitew (zostaną krótkie powiadomienia)</label>
      <div class="row stick"><button class="btn primary" id="brOk">Dalej</button></div>`, true, true);
    this.bindTroops($('mbox'));
    this.modalBack = () => { this.modalBack = null; this.battleReport(r); };
    $('brOk').onclick = () => { if ($('brOff').checked) { this.reports = false; lsSet(REPK, '0'); } this.closeModal(); this.checkEnd(); };
  }

  // ------------------------------------------------------------------ magic
  spellDialog(p) {
    const G = this.G, me = G.player, cs = G.cs[me];
    const mages = G.heroesAt(p, me).filter(h => G.mageOk(h));
    this.modal(`<h3>✨ Magia grot</h3><p>Moc frakcji: <b>${Math.floor(cs.moc)}</b> / ${MOC_CAP} (+${G.economy(me).mocRegen.toFixed(1).replace('.', ',')} / mies.)</p>
      ${mages.map(h => {
        const H = HEROES[h.key], why = G.spellBlocked(h);
        return `<div class="fac"><div style="font-size:24px">${TYPE_ICON[H.type]}</div><div style="flex:1"><b>${esc(H.name)}</b> <span style="color:var(--mut)">· magia ${H.magic}</span>
          ${why ? `<div class="d">${esc(why)}</div>` : ''}
          <div class="row">${Object.entries(SPELLS).map(([id, S]) => {
            const n = why ? 0 : G.spellTargets(h, id).length;
            return `<button class="btn small magic" data-h="${h.key}" data-sp="${id}" ${why || cs.moc < S.cost || !n ? 'disabled' : ''}>${S.icon} ${S.name} (${S.cost})</button>`;
          }).join('')}</div></div></div>`;
      }).join('')}
      <p style="color:var(--mut);font-size:13px">${Object.values(SPELLS).map(S => `<b>${S.name}</b>: ${S.desc}`).join('<br>')}</p>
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
    const G = this.G;
    this.target = { h: h.key, sp, list: G.spellTargets(h, sp) };
    $('sheet').classList.add('hidden');
    this.banner(`${SPELLS[sp].icon} <b>${SPELLS[sp].name}</b> – wskaż ${sp === 'strike' ? 'wrogą armię' : 'własną prowincję'}`, `<button class="btn small" id="bCanT">Anuluj</button>`);
    $('bCanT').onclick = () => this.cancelTarget();
    this.ensureVisible(h.loc);
    this.refreshMap();
  }
  cancelTarget() { this.target = null; $('banner').classList.add('hidden'); this.refreshMap(); }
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
    this.modal(`<h3>🌀 Podróż grotą: ${esc(G.P[p].n)}</h3><p>${esc(H.name)} może przenieść do <b>${8 + 2 * H.magic}</b> oddz. (gotowych: ${fmt(G.movable(h.loc))}).</p>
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
      if (r.ok) this.toast(`${HEROES[t.key].name}: ${r.fate === 'dead' ? 'nie żyje!' : 'ciężko ranny'}`, 'good');
      else this.toast(`Zamach się nie udał${r.self === 'dead' ? ` – ${H.name} ginie` : r.self === 'wounded' ? ` – ${H.name} jest ranny` : ''}`, 'bad');
      this.refresh(); if (this.sel >= 0) this.showProvince(this.sel);
      this.checkEnd();
    });
  }

  // ------------------------------------------------------------------ heroes
  openHeroes(tab = 'mine') {
    const G = this.G, me = G.player, s = $('side'); s.classList.remove('hidden');
    const list = G.heroes.filter(h => tab === 'mine' ? h.f === me : h.f !== me && !h.gone)
      .sort((a, b) => (b.dead ? -1 : 0) - (a.dead ? -1 : 0) || (a.f - b.f));
    s.innerHTML = `<header><h3>⭐ Bohaterowie</h3><button class="x" id="hx">×</button></header>
      <div class="tabs"><button class="btn small ${tab === 'mine' ? 'primary' : ''}" data-t="mine">Twoi</button><button class="btn small ${tab === 'foes' ? 'primary' : ''}" data-t="foes">Pozostali</button></div>
      <div class="list">${list.map(h => {
        const H = HEROES[h.key];
        const st = h.dead ? '<span class="tag dead">POLEGŁ</span>' : h.gone ? '<span class="tag dead">ODSZEDŁ</span>' : G.wounded(h) ? `<span class="tag wnd">RANNY ${h.wound - G.turn}</span>` : '';
        return `<div class="item" data-h="${h.key}">${this.shield(h.f, 22)}<span style="font-size:18px">${TYPE_ICON[H.type]}</span><span class="nm">${esc(H.name)}<small>${esc(H.title)}${h.dead || h.gone ? '' : ' · ' + esc(G.P[h.loc].n)}</small></span>${st}</div>`;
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
    const st = !h ? '' : h.dead ? 'poległ' : h.gone ? 'odszedł' : G.wounded(h) ? `ranny (jeszcze ${h.wound - G.turn} mies.)` : 'gotów do walki';
    const mine = h && h.f === me && G.heroUp(h);
    this.modal(`<h3>${h ? this.shield(h.f, 26) : ''}${esc(H.name)}</h3>
      <p style="color:var(--gold2)">${esc(H.title)} · ${TYPE_ICON[H.type]} ${TYPE_PL[H.type]}</p>
      <p class="lore">${esc(H.desc)}</p>
      ${lines.length ? `<p>${lines.join(' · ')}</p>` : ''}${tr.length ? `<p style="color:var(--mut)">${tr.join(' · ')}</p>` : ''}
      ${h ? `<p>Stan: <b>${st}</b>${G.heroUp(h) ? ` · ${esc(G.P[h.loc].n)}` : ''}</p>` : ''}
      <div class="row">${h && G.heroUp(h) ? '<button class="btn" id="hcShow">🗺️ Pokaż</button>' : ''}
        ${mine && G.mageOk(h) ? '<button class="btn magic" id="hcSp">✨ Czary</button>' : ''}
        ${mine && G.assassinReady(h) && G.assassinTargets(h).length ? '<button class="btn danger" id="hcAs">🗡️ Zamach</button>' : ''}
        <button class="btn" id="hcNo">Zamknij</button></div>`);
    $('hcNo').onclick = () => this.closeModal();
    if ($('hcShow')) $('hcShow').onclick = () => { this.closeModal(); $('side').classList.add('hidden'); const l = G.P[h.loc].l; this.V.focus(l[0], l[1], Math.max(this.V.zoom, 9)); this.select(h.loc); };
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
        return `<div class="item" data-k="${o.k}">${this.shield(o.k, 24)}<span class="nm">${esc(G.fname(o.k))}<small>${G.provincesCount(o.k)} prow. · ${fmt(G.economy(o.k).units)} oddz.</small></span>
          ${G.cs[o.k].monster ? '<span class="tag mon">POTWÓR</span>' : ''}${o.war ? '<span class="tag war">WOJNA</span>' : ''}${o.ally ? '<span class="tag ally">SOJUSZ</span>' : ''}${tl ? '<span class="tag truce">ROZEJM</span>' : ''}
          ${G.passive(o.k) ? '' : `<span class="rel ${r > 0 ? 'pos' : r < 0 ? 'neg' : ''}">${r > 0 ? '+' : ''}${r}</span>`}</div>`;
      }).join('') || '<p style="color:var(--mut);padding:12px">Brak innych frakcji</p>'}</div>`;
    $('dx').onclick = () => s.classList.add('hidden');
    s.querySelectorAll('[data-k]').forEach(b => b.onclick = () => this.factionCard(+b.dataset.k));
  }
  armyOf(k) {   // all troops of a faction by type (the roster with zero counts when it has none on the map)
    const G = this.G, m = new Map();
    for (let i = 0; i < G.N; i++) if (G.owner[i] === k && G.army[i]) for (const [u, c] of G.comp(i)) m.set(u, (m.get(u) || 0) + c);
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
    this.modal(`<h3>${this.shield(k, 30)}${esc(G.fname(k))}</h3>
      <p class="lore" style="font-size:14.5px">${esc(F.desc)}</p>
      <div class="stats">
        <div class="stat"><b>${e.provs}</b><span>prowincje</span></div>
        <div class="stat"><b>${fmt(e.units)}</b><span>oddziały</span></div>
        <div class="stat"><b>${ratio < 0.5 ? 'dużo słabsza' : ratio < 0.9 ? 'słabsza' : ratio < 1.15 ? 'podobna' : ratio < 2 ? 'silniejsza' : 'dużo silniejsza'}</b><span>siła wobec Ciebie</span></div>
        ${G.passive(k) ? '' : `<div class="stat"><b class="${rel > 0 ? 'pos' : rel < 0 ? 'neg' : ''}">${rel > 0 ? '+' : ''}${rel}</b><span>stosunki</span></div>`}
      </div>
      ${heroes.length ? `<div class="row">${this.heroChips(heroes, me)}</div>` : ''}
      <p style="margin:10px 0 2px;color:var(--mut)">Wojska:</p>${this.troopChips(-1, this.armyOf(k))}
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
      ${first ? `<p style="color:var(--mut);font-size:13.5px">Dotknij swojej prowincji, aby rekrutować, ruszyć armią z bohaterami, rzucić czar lub wysłać skrytobójcę. Co kilka miesięcy odkrywa się karta Talii Smoków. Szczegóły w „Jak grać”.</p>` : ''}
      <div class="row"><button class="btn primary" id="gOk">${first ? 'Do dzieła' : 'Zamknij'}</button>${first ? '<button class="btn" id="gHelp">❔ Jak grać</button>' : ''}</div>`);
    $('gOk').onclick = () => this.closeModal();
    if ($('gHelp')) $('gHelp').onclick = () => this.help();
  }

  // ------------------------------------------------------------------ turn flow
  endTurn() {
    if (this.busy || this.G.result === 'lose') return;
    this.cancelMove(); if (this.target) this.cancelTarget(); this.select(-1);
    this.busy = true; $('busy').classList.remove('hidden');
    this.turnEvents = []; this.recording = true;
    setTimeout(() => {
      const G = this.G;
      G.offers = [];
      runAI(G);
      G.endTurnEconomy();
      const evs = G.runEvents(), card = G.drawCard();
      this.recording = false; this.busy = false; $('busy').classList.add('hidden');
      this.save(); this.refresh();
      for (const e of evs) this.queue.push({ type: 'event', ...e });
      if (card) this.queue.push({ type: 'card', ...card });
      this.report();
      for (const o of G.offers || []) this.queue.push(o);
      G.offers = [];
      this.next();
    }, 40);
  }
  onGame(t, d) {
    const G = this.G; if (this.mode !== 'play') return;
    const me = G.player;
    if (t === 'note' && d.who.includes(me) && !this.recording && !d.important) this.toast(d.text);
    if (!this.recording) return;
    if (t === 'battle' && (d.a === me || d.b === me)) this.turnEvents.push(d);
    if (t === 'note' && d.who.includes(me) && !d.important) this.turnEvents.push({ note: d.text });
    if (t === 'allyCall') this.queue.push({ type: 'allyCall', ...d });
  }
  report() {
    const G = this.G, me = G.player, ev = this.turnEvents;
    const lost = ev.filter(e => e.type === 'win' && e.b === me), held = ev.filter(e => e.type === 'loss' && e.b === me);
    const notes = ev.filter(e => e.note);
    if (!lost.length && !held.length && !notes.length) return;
    const lines = [];
    for (const n of notes.slice(-12)) lines.push(`<p>📜 ${esc(n.note)}</p>`);
    for (const e of held) lines.push(`<p class="pos">🛡️ Odparto atak (${esc(G.fname(e.a))}) na: ${esc(G.P[e.to].n)} – wróg stracił ${fmt(e.lossA)} oddz.</p>`);
    for (const e of lost) lines.push(`<p class="neg">🔥 Utracono: ${esc(G.P[e.to].n)} na rzecz: ${esc(G.fname(e.a))}</p>`);
    this.queue.push({ type: 'report', html: `<h3>📅 ${esc(G.date())}</h3>${lines.join('')}` });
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
      this.modal(`<h3>${this.shield(o.from, 26)}Propozycja sojuszu</h3><p>${esc(G.fname(o.from))} proponuje sojusz obronny: jeśli ktoś Cię zaatakuje, stanie po Twojej stronie (i odwrotnie).</p>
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
    if (G.result) return !!G.result;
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
  save() { if (this.G.result !== 'lose') lsSet(SAVE, this.G.save()); }
  gameMenu() {
    const G = this.G;
    this.modal(`<h3>☰ Menu</h3><p>${this.shield(G.player, 20)} ${esc(G.fname(G.player))} · ${esc(G.ch.title)} · ${esc(G.date())} · poziom: ${esc((DIFF[G.diff] || DIFF[1]).name.toLowerCase())}</p>
      <div class="row"><button class="btn" id="gLog">📜 Kronika</button><button class="btn" id="gCodex">📖 Kodeks</button><button class="btn" id="gHelp">❔ Jak grać</button></div>
      <div class="row"><button class="btn" id="gSave">💾 Zapisz</button><button class="btn" id="gRestart">↺ Od nowa</button><button class="btn danger" id="gQuit">Menu główne</button></div>
      <div class="row"><button class="btn primary" id="gNo">Wróć do gry</button></div>`);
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
        ${Object.entries(UCLASS).map(([c, C]) => `<div class="urow" style="cursor:default">${classTile(c, 30)}<span class="tn">${esc(C.name)}<small>atak ×${C.atk} · obrona ×${C.def}${C.upk ? ` · koszt ×${C.cost}` : ''}</small><small>${esc(C.info)}</small></span></div>`).join('')}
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
      <p><b>Rozdziały:</b> kampania obejmuje dziesięć tomów sagi. Każdy rozdział to inna wojna z własnymi frakcjami, bohaterami i celem. Jedna tura to miesiąc.</p>
      <p><b>Mapa:</b> przeciągaj jednym palcem, przybliżaj dwoma. Dotknij prowincji, by zobaczyć szczegóły. Szare ziemie leżą poza rozdziałem. Przycisk 🗺️ zmienia mapę: polityczna, dyplomatyczna, teren.</p>
      <p><b>Armie:</b> w swojej prowincji wybierz <i>Rekrutuj</i> (złoto i pobór) albo <i>Przesuń / atakuj</i> i wskaż sąsiednią prowincję. Każdy oddział rusza się raz na miesiąc. Ziemie niczyje (dzicz) można zajmować bez wojny. Szlaki morskie łączą wybrzeża, ale desant osłabia atak.</p>
      <p><b>Wojska:</b> każda frakcja ma własne oddziały znane z sagi, a każdy oddział należy do klasy: piechota, ciężka piechota, wojownicy, strzelcy, jazda, saperzy, magowie, elita, pospolite ruszenie, latający lub potwory. Na mapie przy armii widać herb frakcji, symbol głównej klasy i liczbę oddziałów. Dotknij oddziału, by zobaczyć jego opis i siłę.</p>
      <p><b>Bitwy:</b> liczą się liczebność i klasy wojsk, jakość frakcji, teren (góry, wzgórza, lasy, lód), mury i umocnienia oraz bohaterowie. Jazda błyszczy na równinach, saperzy przy szturmie na miasta, strzelcy i ciężka piechota w obronie, a magowie tracą połowę siły przy otataralu. W oknie ruchu sam wybierasz, które oddziały idą, i od razu widzisz szansę zwycięstwa. Bohaterowie ruszają razem z armią; po przegranej bitwie mogą zostać ranni albo zginąć.</p>
      <p><b>Umocnienia:</b> w swojej prowincji możesz zbudować mury (do 3 poziomów, każdy +20% obrony). Zdobycie prowincji szturmem niszczy jeden poziom.</p>
      <p><b>Magia:</b> magowie dają premię w bitwie i zasilają Moc frakcji (✨). Za Moc rzucają czary: <i>Uderzenie grotą</i>, <i>Podróż grotą</i> i <i>Uzdrowienie</i>. Otataral – w prowincjach i przy bohaterach takich jak Przyboczna – gasi wszelką magię.</p>
      <p><b>Skrytobójcy:</b> mogą zaatakować wrogiego bohatera w promieniu 2 prowincji. Ascendentów da się co najwyżej zranić.</p>
      <p><b>Talia Smoków:</b> co pięć miesięcy odkrywa się karta. Jej moc spada na wybraną frakcję – może pomóc albo zaszkodzić.</p>
      <p><b>Dyplomacja:</b> wojny, pokój, sojusze i podarunki. Niektóre wojny rozdziału są przysięgą na śmierć i życie, a potwory nie pertraktują.</p>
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
    $('top').innerHTML = `<div class="who">${this.shield(me, 22)}<span>${esc(G.sname(me))}</span></div>
      <span class="chip" title="skarb">💰 ${fmt(cs.gold)} <small class="${e.net >= 0 ? 'pos' : 'neg'}">${e.net >= 0 ? '+' : '−'}${fmt(Math.abs(e.net))}</small></span>
      <span class="chip" title="pobór">👥 ${fmt(cs.manpower)}</span>
      <span class="chip" title="Moc magów">✨ ${Math.floor(cs.moc)}</span>
      <span class="chip" title="oddziały">⚔️ ${fmt(e.units)}</span>
      <span class="chip" title="prowincje">🏰 ${e.provs}</span>
      <span class="chip" title="data">📅 ${G.month()}</span>`;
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
  refreshMap() {
    const G = this.G, V = this.V, me = G.player;
    V.setColors(this.mapMode === 'dip' ? this.diplomaticColors() : G.F.map(f => f.color));
    V.setInactive(G.INACTIVE);
    let hl = null;
    if (this.moveFrom >= 0) {
      hl = new Uint8Array(G.N);
      for (const j of G.adj[this.moveFrom]) if (G.canMove(this.moveFrom, j)) hl[j] = G.owner[j] === me ? 255 : 128;
    } else if (this.target) {
      hl = new Uint8Array(G.N);
      for (const j of this.target.list) hl[j] = this.target.sp === 'strike' ? 128 : 64;
    }
    V.setOwners(G.owner, hl);
    V.setLabels(this.computeLabels(G.owner));
    V.setPlaces(G.D.places, G.active);
    const B = [], near = new Uint8Array(G.N);
    for (let i = 0; i < G.N; i++) if (G.owner[i] === me) { near[i] = 1; for (const j of G.adj[i]) near[j] = 1; }
    const hAt = new Map();
    for (const h of G.heroes) if (G.heroUp(h)) { const l = hAt.get(h.loc) || []; l.push(h); hAt.set(h.loc, l); }
    for (let i = 0; i < G.N; i++) {
      const hs = hAt.get(i);
      if (G.army[i] <= 0 && !hs) continue;
      const o = G.owner[i];
      if (o === G.INACTIVE || !(near[i] || G.atWar(me, o) || G.cs[o].monster)) continue;
      const l = G.P[i].l;
      const mu = G.army[i] > 0 ? G.mainUnit(i) : -1;
      B.push({ x: l[0], y: l[1], text: fmt(G.army[i]), color: G.F[o].color, mine: o === me, hero: !!hs, wounded: hs && hs.every(h => G.wounded(h)), f: o, cls: mu >= 0 ? G.U[mu].c : 'inf' });
    }
    V.setBadges(B);
    V.dirty = true;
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
  banner(text, buttons = '') { const b = $('banner'); b.innerHTML = `<span class="bt">${text}</span>${buttons}`; b.classList.remove('hidden'); }
  modal(html, dismiss = true, wide = false) { this.modalUp = null; $('mbox').innerHTML = html; $('mbox').classList.toggle('wide', wide); $('modal').classList.remove('hidden'); $('mbox').scrollTop = 0; this.modalDismiss = dismiss; this.modalAt = performance.now(); $('toasts').innerHTML = ''; }
  closeModal() { $('modal').classList.add('hidden'); $('mbox').innerHTML = ''; this.modalBack = null; }
  confirm(text, yes) {
    this.modal(`<h3>Na pewno?</h3><p>${esc(text)}</p><div class="row"><button class="btn danger" id="yY">Tak</button><button class="btn" id="yN">Nie</button></div>`);
    $('yY').onclick = () => { this.closeModal(); yes(); };
    $('yN').onclick = () => this.closeModal();
  }
  toast(text, kind = '') {
    if (!$('modal').classList.contains('hidden')) return;
    const tb = $('top'), bn = $('banner');
    let y = 0;
    if (!tb.classList.contains('hidden')) y = Math.max(y, tb.getBoundingClientRect().bottom - 6);
    if (!bn.classList.contains('hidden')) y = Math.max(y, bn.getBoundingClientRect().bottom + 6);
    $('toasts').style.top = y ? y + 'px' : '';
    const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = text;
    const box = $('toasts'); box.appendChild(t);
    while (box.children.length > 3) box.removeChild(box.firstChild);
    setTimeout(() => t.remove(), 3800);
  }
}
