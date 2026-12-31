/* MyGame – „Buzzer“: Frage erscheint Wort für Wort, wer zuerst drückt, antwortet laut.
   Prüfen: Spielleiter. Hat der Spielleiter selbst gebuzzert: zweiter Spielleiter oder alle anderen (Abstimmung).
   Buzzer:   buzz/<code>/<bk>/<uid> = {t: Serverzeit, p: Drückzeit nach abgeglichener Uhr des Handys}
   Stimmen:  vote/<code>/<bk>/<uid> = true/false
   Lösung:   nur beim Spielleiter; Prüfer bekommen sie über secret/<code>/<uid>. */
'use strict';

const BZ_THINK = 10000, BZ_LEAD = 3000, BZ_MAX = 500, BZ_MIN = 100, BZ_NEG = 100, BZ_WIN = 400, BZ_REACT = [300, 200, 100];
GTITLE.buzz = 'Buzzer'; GICON.buzz = '🔴';

/* ---------- Fragen ---------- */
/* Nur Fragen, die man ohne Antwortauswahl lösen kann */
function gBzOk(line) {
  if (line[0] === '#' || line[0] === '>') return false;
  const p = line.split('|'), ok = p.slice(1).filter(x => x[0] === '*');
  if (ok.length !== 1 || ok[0].length > 46) return false;
  return !/\bdies(e|er|em|en|es)\b|davon|\bNICHT\b|\bKEINE?\b|mehrere|richtige|^Was (ist|schmeckt|schwimmt|kann) [^?]{0,25}(lauter|schneller|höher|länger|süß|salzig|gesund|oben)|: ein/i.test(p[0]);
}
function gBzPool(cfg) {
  const lv = cfg.lvl === 'mix' ? ['l', 'm', 's'] : cfg.lvl === 'kl' ? ['k', 'l'] : [cfg.lvl], out = [];
  cfg.cats.forEach(c => lv.forEach(l => ((FR.daten[c] || {})[l] || []).forEach((line, i) => { if (gBzOk(line)) out.push({ line, cat: c, src: c + '.' + l + '.' + i, l }); })));
  return out;
}
function gBzDraw(cfg, n) {
  const by = {}; gBzPool(cfg).forEach(x => (by[x.cat] = by[x.cat] || []).push(x));
  const lists = Object.values(by).map(catFresh), pick = [];
  while (pick.length < n && lists.some(l => l.length)) shuffle(lists).forEach(l => { if (pick.length < n && l.length) pick.push(l.shift()); });
  catRemember(pick.map(x => x.src));
  return shuffle(pick).map(x => { const q = catParse(x.line, x.cat, x.src); return { k: 'q', t: q.t, a: q.o.find(o => o.ok).t, c: catLabel(x.cat), kid: x.l === 'k' }; });
}
const gBzWords = t => String(t || '').split(/\s+/).filter(Boolean);
/* Stand der Frage zum Zeitpunkt now */
/* q.lk: Nach einer Lesezeit für Kinder ist der Buzzer für alle gesperrt, bis die ganze Frage bei allen steht; so lange bleibt es bei der vollen Punktzahl */
function gBzAt(q, now) {
  const el = (q.e0 || 0) + Math.max(0, now - q.at), wait = now < q.at;
  return { el, wait, lock: el < (q.lk || 0), sec: Math.max(1, Math.ceil((q.at - now) / 1000)), n: wait && !q.e0 ? 0 : Math.min(q.n, Math.floor(el / q.w) + 1), val: gBzVal(el, q.T, q.lk), over: el >= q.T };
}
const gBzVal = (el, T, lk = 0) => Math.round((BZ_MAX - (BZ_MAX - BZ_MIN) * Math.min(1, Math.max(0, el - lk) / (T - lk))) / 10) * 10;

/* ---------- Spielleiter ---------- */
const gBzCfg = s => ({ lvl: s.blvl, cats: s.bcats.slice(), n: s.bn, mode: s.bmode, neg: !!s.bneg, alim: s.balim, kh: !!s.bkh, show: !!s.bshow, j2: null });
const gBzHum = () => Object.keys(H.players).filter(u => gOnline(u) && !H.players[u].bot);
const gBzAct = () => Object.keys(H.players).filter(u => gOnline(u) || H.players[u].bot);
const gBzKid = u => lvOf(u) === 'k';
const gBzNeg = u => H.cfg.neg && !gBzKid(u) ? BZ_NEG : 0;
const gBzJ2 = () => { const u = H.cfg.j2; return u && u !== DB.uid && gOnline(u) && !H.players[u].bot ? u : null; };

function gBzPut(o, more) {
  H.bzp = gBasePub(Object.assign({ r: H.r, rn: H.rn, bk: 'b' + H.bk, board: gBoard() }, o));
  saveHost();
  const pub = clone(H.bzp);
  if (pub.q && !H.cfg.show) pub.q.t = null;   // Frage nur beim Spielleiter
  DB.update('', Object.assign({ ['rooms/' + H.code + '/pub']: pub }, more || {})).catch(e => toast(errMsg(e)));
  render();
}
function gBzSub() {
  if (ansOff) { ansOff(); ansOff = null; }
  const bk = 'b' + H.bk, offs = [], cur = () => H && 'b' + H.bk === bk;
  offs.push(DB.on('buzz/' + H.code + '/' + bk, v => { if (cur()) { H._bz = v || {}; gBzCheck(); } }));
  if (H.phase === 'judge' && H.vt !== 'host') { H._vo = {}; offs.push(DB.on('vote/' + H.code + '/' + bk, v => { if (cur()) { H._vo = v || {}; gBzVotes(); } })); }
  ansOff = () => offs.forEach(f => f());
}
function gBzStart() {
  const c = H.cfg, r = c.mode === 'react' ? c.n : c.mode === 'mix' ? Math.floor(c.n / 4) : 0;
  const qs = gBzDraw(c, c.n - r), rounds = [];
  for (let i = 0, k = 0; i < c.n; i++) {
    if (c.mode === 'react' || (c.mode === 'mix' && i % 4 === 3)) rounds.push({ k: 'r' });
    else if (k < qs.length) rounds.push(qs[k++]);
  }
  if (!rounds.length) return toast('Keine passenden Fragen – bitte mehr Themen wählen.');
  H.rounds = rounds; H.rn = rounds.length; H.sc = {}; H.d = {}; H.bk = H.bk || 0;
  gBzRound(0);
}
function gBzRound(r) {
  H._bz = {}; H.que = []; H.r = r; H.q = H.rounds[r]; H.out = {}; H.d = {}; H.hist = []; H.who = null; H.rl = null; H.e0 = 0; H.led = false; H._win = false; H._bot = {};
  if (H.q.k === 'r') {
    H.bk++; H.phase = 'react';
    H.t0 = DB.now(); H.go = H.t0 + 3500 + Math.floor(Math.random() * 5500);
    gBzPut({ phase: 'react', t0: H.t0, go: H.go }, gBzClean());
    gBzSub(); gBzBots();
  } else if (H.cfg.show && rdWant('buzz')) {   // Kinder lesen vor (Lesezeit in mygame.html)
    H.bk++; H.phase = 'kread';
    const lead = rdBegin('buzz', 'rb' + H.bk);
    gBzPut({ phase: 'q', qk: H.rd.k, q: { t: H.q.t, c: H.q.c, ...lead } }, gBzClean());
    rdSub();
  } else gBzOpen(BZ_LEAD, gBzClean());
}
const gBzClean = () => ({ ['buzz/' + H.code]: null, ['vote/' + H.code]: null, ['secret/' + H.code]: null });
/* Buzzer freigeben (neu oder nach falscher Antwort weiterlesen) */
function gBzOpen(lead, more) {
  H.bk++; H.phase = 'read'; H._bz = {}; H.que = []; H.who = null; H._win = false; H._bot = {};
  const w = H.q.kid ? 480 : 340, n = gBzWords(H.q.t).length;
  H.at = DB.now() + lead;
  H.qp = { t: H.q.t, c: H.q.c, n, w, T: n * w + BZ_THINK, e0: H.e0, at: H.at, lk: H.led ? n * w + 800 : 0 };
  gBzPut({ phase: 'read', q: H.qp, out: H.out, hist: H.hist }, more);
  gBzSub(); gBzBots();
}
/* gültige Buzzer: Drückzeit nur in engem Rahmen um die Serverzeit glauben */
function gBzList() {
  const all = Object.assign({}, H._bot, H._bz), l = [];
  for (const u in all) {
    const b = all[u]; if (!H.players[u] || !b || (H.out && H.out[u])) continue;
    const t = +b.t || DB.now(), p = Math.min(t, Math.max(t - 2500, +b.p || t));
    if (H.phase === 'read' && H.qp.lk && gBzAt(H.qp, p + 300).lock) continue;   // zu früh (z. B. Handy mit alter Version)
    l.push({ u, p, t });
  }
  return l;
}
function gBzCheck() {
  if (!H) return;
  if (H.phase === 'react') {
    const l = gBzList(), all = gBzAct();
    if (all.length && all.every(u => l.some(x => x.u === u))) gLater(gBzReactEnd, 300);
    return;
  }
  if (H.phase === 'judge') return gBzQueLive();
  if (H.phase !== 'read' || H._win) return;
  const l = gBzList(); if (!l.length) return;
  // kurz warten, falls ein früher gedrückter Buzzer wegen langsamem Internet später ankommt
  const bonus = H.cfg.kh && l.some(x => !gBzKid(x.u)) && gBzAct().some(u => gBzKid(u) && !H.out[u]);
  const bk = H.bk; H._win = true;
  gLater(() => {
    if (H.phase !== 'read' || H.bk !== bk) return;
    const kb = u => H.cfg.kh && gBzKid(u) ? 1000 : 0;
    const best = gBzList().sort((a, b) => (a.p - kb(a.u)) - (b.p - kb(b.u)) || a.t - b.t)[0];
    if (best) gBzTake(best.u, best.p); else H._win = false;
  }, bonus ? 1000 + BZ_WIN : BZ_WIN);
}
/* p = Drückzeit; ohne p: Nachrücker aus der Warteschlange, es geht um dieselbe Punktzahl */
function gBzTake(u, p) {
  if (p != null) { const el = H.e0 + Math.max(0, p - H.at); H.val = gBzVal(el, H.qp.T, H.qp.lk); H.e0 = el; }
  H.phase = 'judge'; H.who = u; H.dl = DB.now() + H.cfg.alim * 1000; H.sh = false;
  H.que = (H.que || []).filter(x => x.u !== u); gBzQueue();
  const j2 = gBzJ2(), hostBusy = u === DB.uid || H.que.some(x => x.u === DB.uid);   // Spielleiter hat selbst gebuzzert (dran oder wartend)
  H.vt = !hostBusy ? 'host' : j2 && j2 !== u ? j2 : u === DB.uid ? (gBzHum().some(x => x !== u) ? 'all' : 'host') : gBzVoters('all').length ? 'all' : 'host';
  H.shAt = DB.now() + 2500;
  gBzUnqueue();
  gBzJudgePub();
  if (H.players[u].bot) { const bk = H.bk; gLater(() => { if (H.phase === 'judge' && H.bk === bk) gBzJudge(Math.random() < botSkill()); }, 2600); }
}
/* Warteschlange: wer nach dem Ersten gedrückt hat, in der Reihenfolge des Drückens */
function gBzQueue() {
  const kb = u => H.cfg.kh && gBzKid(u) ? 1000 : 0;
  gBzList().sort((a, b) => (a.p - kb(a.u)) - (b.p - kb(b.u)) || a.t - b.t).forEach(x => { if (x.u !== H.who && !H.que.some(y => y.u === x.u)) H.que.push({ u: x.u }); });
}
/* Wer prüft (und damit die Lösung sieht), kann nicht in der Warteschlange stehen */
function gBzUnqueue() {
  const seen = H.vt === 'host' ? [DB.uid] : H.vt === 'all' ? (H.sh ? H._vs || [] : []) : [H.vt];
  H.que = H.que.filter(x => !seen.includes(x.u));
}
const gBzQuePub = () => H.que.map(x => ({ u: x.u, n: gName(x.u) }));
function gBzQueLive() {   // neuer Buzzer während jemand antwortet
  const n = H.que.length; gBzQueue(); gBzUnqueue();
  if (H.que.length !== n) { H.bzp.que = gBzQuePub(); saveHost(); gPub({ que: H.bzp.que }); if (VIEW === 'host') render(); }
}
/* Alle prüfen: Die Lösung kommt erst nach 2,5 s, bis dahin kann man sich noch einreihen */
function gBzShow() {
  if (!gBzVoters('all').length && H.que.length) H.que.pop();   // einer muss prüfen: der Letzte in der Schlange
  H.sh = true; H._vs = gBzVoters('all');
  if (!H._vs.length) H.vt = 'host';
  gBzJudgePub();
}
function gBzVoters(vt) { return vt === 'host' ? [] : vt === 'all' ? gBzHum().filter(u => u !== H.who && !(H.que || []).some(x => x.u === u)) : [vt]; }
function gBzJudgePub() {
  const sec = {}; if (H.vt !== 'all' || H.sh) gBzVoters(H.vt).forEach(u => { sec[u] = { r: 'b' + H.bk, a: H.q.a }; });
  const shown = gBzAt({ ...H.qp, e0: H.e0, at: 0 }, 0).n;
  gBzPut({ phase: 'judge', q: { ...H.qp, e0: H.e0, fix: shown }, out: H.out, hist: H.hist, who: H.who, wn: gName(H.who), wi: Math.max(0, Object.keys(H.players).sort().indexOf(H.who)), val: H.val, dl: H.dl, lim: H.cfg.alim, vt: H.vt, vn: H.vt !== 'host' && H.vt !== 'all' ? gName(H.vt) : null, sh: H.sh ? 1 : 0, que: gBzQuePub() },
    { ['secret/' + H.code]: Object.keys(sec).length ? sec : null });
  gBzSub();
}
function gBzVotes() {
  if (!H || H.phase !== 'judge' || H.vt === 'host' || (H.vt === 'all' && !H.sh)) return;
  const vs = gBzVoters(H.vt), v = vs.filter(u => typeof H._vo[u] === 'boolean'), yes = v.filter(u => H._vo[u]).length, no = v.length - yes;
  if (vs.length && (v.length === vs.length || yes > vs.length / 2 || no > vs.length / 2)) return gBzJudge(yes >= no);   // Gleichstand: im Zweifel für den Spieler
  const vc = v.length + '/' + vs.length;
  if (H.bzp.vc !== vc) { H.bzp.vc = vc; saveHost(); gPub({ vc }); if (VIEW === 'host') render(); }
}
function gBzJudge(ok) {
  if (!H || H.phase !== 'judge') return;   // doppeltes Tippen zählt nur einmal
  const u = H.who, pts = ok ? H.val : -gBzNeg(u);
  H.sc[u] = (H.sc[u] || 0) + pts; H.d[u] = (H.d[u] || 0) + pts;
  H.hist.push({ n: gName(u), ok: !!ok, p: pts });
  if (ok) return gBzSolve('ok');
  // Wer die Lösung zum Prüfen gesehen hat, darf bei dieser Frage nicht mehr buzzern
  H.out[u] = 1;
  if (H.vt === 'host') H.out[DB.uid] = 1; else if (H.vt !== 'all' || H.sh) gBzVoters(H.vt).forEach(x => { H.out[x] = 1; });
  // Der Nächste in der Warteschlange ist sofort dran
  gBzQueue(); H.que = H.que.filter(x => !H.out[x.u] && H.players[x.u] && (gOnline(x.u) || H.players[x.u].bot));
  if (H.que.length) { H.bk++; H._bz = {}; H._bot = {}; H._vo = {}; return gBzTake(H.que.shift().u); }
  if (!gBzAct().some(x => !H.out[x])) return gBzSolve('wrong');
  gBzOpen(1500, { ['secret/' + H.code]: null });
}
function gBzSolve(kind) {
  if (!H || (H.phase !== 'read' && H.phase !== 'judge')) return;
  if (ansOff) { ansOff(); ansOff = null; }
  H.phase = 'sol';
  gBzPut({ phase: 'sol', kind, qt: H.q.t, c: H.q.c, a: H.q.a, who: kind === 'ok' ? H.who : null, wn: kind === 'ok' ? gName(H.who) : null, val: H.val || 0, hist: H.hist, d: H.d }, gBzClean());
}
function gBzReactEnd() {
  if (!H || H.phase !== 'react') return;
  if (ansOff) { ansOff(); ansOff = null; }
  const l = gBzList().map(x => { const ms = Math.round(x.p - H.go); return { u: x.u, n: gName(x.u), ms, f: ms < 100 }; });   // unter 0,1 s kann niemand reagieren = Frühstart
  const good = l.filter(x => !x.f).sort((a, b) => a.ms - b.ms);
  good.forEach(x => { x.p = BZ_REACT[good.findIndex(y => y.ms === x.ms)] || 0; });
  l.filter(x => x.f).forEach(x => { x.p = -gBzNeg(x.u); });
  l.forEach(x => { if (x.p) { H.sc[x.u] = (H.sc[x.u] || 0) + x.p; H.d[x.u] = x.p; } });
  H.rl = good.concat(l.filter(x => x.f)); H.phase = 'sol';
  gBzPut({ phase: 'sol', kind: 'react', rl: H.rl, d: H.d }, gBzClean());
}
function gBzNext() {
  if (!H || H.phase !== 'sol') return;
  if (H.r + 1 >= H.rn) gEnd(); else gBzRound(H.r + 1);
}
function gBzTick() {
  const now = DB.now();
  if (H.phase === 'read' && !H._win && gBzAt(H.qp, now - 800).over) gBzSolve('none');
  else if (H.phase === 'react' && now > H.go + 4000) gBzReactEnd();
  else if (H.phase === 'judge' && H.vt === 'all' && !H.sh) { if (now > H.shAt) gBzShow(); }
  else if (H.phase === 'judge' && H.vt !== 'host' && now > H.dl + 20000) {
    const vs = gBzVoters(H.vt).filter(u => typeof (H._vo || {})[u] === 'boolean'), yes = vs.filter(u => H._vo[u]).length;
    if (vs.length) gBzJudge(yes >= vs.length - yes); else gBzSolve('novote');
  }
}
function gBzOnPlayers() {
  if (H.phase === 'kread') return rdCheck();
  if (H.phase === 'react') return gBzCheck();
  if (H.phase !== 'judge' || H.vt === 'host') return;
  if (H.vt !== 'all' && !gBzJ2()) { H.vt = 'all'; return gBzShow(); }   // zweiter Spielleiter ist weg
  if (H.vt === 'all' && !H.sh) return;
  if (H.vt === 'all' && !gBzVoters('all').length) { H.vt = 'host'; return gBzJudgePub(); }
  gBzVotes();
}
function gBzHostOpen() { H._bot = {}; H._bz = {}; H._vo = {}; H._win = false; if (H.phase === 'kread' && H.rd) rdSub(); if (['read', 'react', 'judge'].includes(H.phase)) gBzSub(); }
function gBzBots() {
  const bk = H.bk;
  Object.keys(H.players).filter(u => H.players[u].bot && !H.out[u]).forEach(u => {
    const re = H.phase === 'react';
    if (!re && Math.random() > .6) return;
    const p = re ? H.go + 220 + Math.random() * 500 : H.at + H.qp.lk + (H.qp.T - H.qp.lk) * (.35 + Math.random() * .6) - H.e0;
    gLater(() => { if (H.bk === bk && (H.phase === 'read' || H.phase === 'react')) { H._bot[u] = { t: DB.now(), p: DB.now() }; gBzCheck(); } }, Math.max(400, p - DB.now()));
  });
}

/* ---------- Ton (sound.js) ---------- */
/* Läuft auf jedem Gerät bei jedem Phasenwechsel und im Countdown. Beim ersten Mal nach dem Laden bleibt es still.
   Bei der Reaktionsrunde gibt es zum Grün bewusst keinen Ton: Mit Ton hätten manche Geräte einen Vorteil. */
let BZ_K = null, BZ_RB = null, BZ_CD = 0;
function gBzSound(pub) {
  const k = pub.phase + '|' + pub.r + '|' + (pub.bk || '');
  if (k !== BZ_K) {
    const first = BZ_K === null, BZ_B = BZ_RB; BZ_RB = pub.phase === 'read' ? pub.bk : null; BZ_K = k; BZ_CD = 0;
    if (!first) {
      if (pub.phase === 'judge') { if (pub.bk !== BZ_B && (pub.hist || []).length) { SND.play('no'); setTimeout(() => SND.play('who', pub.wi), 1000); } else SND.play('who', pub.wi); }
      else if (pub.phase === 'sol') SND.play({ ok: 'ok', wrong: 'no', none: 'time', novote: 'time', react: 'react' }[pub.kind] || 'time');
      else if (pub.phase === 'end') SND.play('end');
      else if (pub.phase === 'read' && (pub.hist || []).length) SND.play('no');
      else if (pub.phase === 'react') SND.play('intro3');
      else if (pub.phase === 'read') SND.play('intro' + pub.r % 3);
    }
  }
  if (pub.phase === 'read' && pub.q && !(pub.q.e0 > 0)) {
    const l = Math.ceil((pub.q.at - DB.now()) / 1000);
    if (l > 0 && l < 3 && BZ_CD !== l) { BZ_CD = l; SND.play('tick', l); }
    else if (l <= 0 && BZ_CD === 1) { BZ_CD = -1; SND.play('go'); }
  }
}

/* ---------- Anzeige ---------- */
const gBzPubNow = () => VIEW === 'host' ? H && H.bzp : P && P.pub;
/* Steht die Frage nur beim Spielleiter und er spielt mit, sieht er sie auch auf seinem Spielfeld (zum Vorlesen) */
const gBzQ = pub => VIEW === 'play' && hostPlays() && H.bzp && H.bzp.bk === pub.bk && H.bzp.q ? { ...pub.q, t: H.bzp.q.t } : pub.q;
function gBzTextHtml(q, now) {
  const a = gBzAt(q, now), w = gBzWords(q.t), n = q.fix || a.n;
  if (!q.t) return '<span class="mute">👂 Die Frage steht beim Spielleiter – hör gut zu!</span>';
  if (!n) return `<span class="mute">Achtung … ${a.sec}</span>`;
  return esc(w.slice(0, n).join(' ')) + (n < w.length ? ' <span class="mute">…</span>' : '');
}
function gBzHead(pub) {
  return `<div class="row between"><span><span class="badge">Runde ${pub.r + 1} / ${pub.rn}</span><span class="catb">${esc((pub.q && pub.q.c) || pub.c || (pub.phase === 'react' || pub.kind === 'react' ? '⚡ Reaktion' : ''))}</span></span>${pub.phase === 'read' ? '<span class="bzval"><b id="bzV"></b> Punkte</span>' : pub.phase === 'judge' ? `<span class="cd" data-end="${pub.dl}" data-lim="${pub.lim}"></span>` : ''}</div>`;
}
const gBzHist = pub => (pub.hist || []).length ? `<p class="bzhist">${pub.hist.map(h => `<span class="${h.ok ? 'ok' : 'no'}">${h.ok ? '✅' : '❌'} ${esc(h.n)} ${h.p > 0 ? '+' + h.p : h.p || '±0'}</span>`).join('')}</p>` : '';
const gBzQueHtml = pub => (pub.que || []).length ? `<p class="center small">Danach: ${pub.que.map((x, i) => `<b>${i + 2}. ${esc(x.n)}</b>`).join(' · ')}</p>` : '';
const gBzSol = a => `<p class="bzsol">Lösung: <b>${esc(a)}</b></p>`;
const gBzYesNo = act => `<div class="bzyn"><button class="btn big bzyes" data-act="${act}" data-v="1">✅ Richtig</button><button class="btn big bzno" data-act="${act}" data-v="0">❌ Falsch</button></div>`;
function gBzSolHtml(pub, me) {
  if (pub.kind === 'react') {
    const l = pub.rl || [];
    return `<h2 class="center">⚡ Wer war am schnellsten?</h2>${l.length ? `<ol class="bzrl">${l.map((x, i) => `<li class="${x.u === me ? 'me' : ''}"><span>${x.f ? '🚫' : i + 1 + '.'} ${esc(x.n)}</span><span>${x.f ? 'zu früh!' : (x.ms / 1000).toFixed(3).replace('.', ',') + ' s'}</span><b>${x.p > 0 ? '+' + x.p : x.p || 0}</b></li>`).join('')}</ol>` : '<p class="center mute">Niemand hat gedrückt.</p>'}`;
  }
  const t = { ok: `🎉 ${esc(pub.wn || '')} hat es gewusst! +${pub.val}`, wrong: 'Diesmal wusste es niemand.', none: '⏰ Niemand hat gebuzzert.', novote: 'Niemand hat abgestimmt – keine Wertung.', skip: 'Aufgelöst.' }[pub.kind] || '';
  return `<div class="qtitle">${esc(pub.qt)}</div><div class="center">${gBzSol(pub.a)}<div class="big-ok" style="font-size:1.6rem">${t}</div></div>${gBzHist(pub)}`;
}
function gHostBuzz() {
  if (H.phase === 'end') return gHostEnd();
  const pub = H.bzp || {}, see = !!gSet().bsee, plays = hostPlays();
  const eye = `<button class="btn sm" data-act="gBzSee">${see ? '🙈 Lösung verstecken' : '👁 Lösung zeigen'}</button>`;
  if (H.phase === 'kread' && H.rd) return rdHost() + `<div class="card"><h3 style="margin-top:0">Punktestand</h3>${boardList(gBoard(), 10)}</div>`;
  let body = '';
  if (H.phase === 'react') body = `<div class="card">${gBzHead(pub)}<div id="bzR" class="bzlight"></div><p class="center mute">Erst drücken, wenn es grün wird!</p></div>`;
  else if (H.phase === 'read') body = `<div class="card">${gBzHead(pub)}<div class="qtitle bzq" id="bzT">${gBzTextHtml(gBzQ(pub), DB.now())}</div>${gBzHist(pub)}
      ${plays ? '' : `<div class="center">${see ? gBzSol(H.q.a) : ''}${eye}</div>`}</div>`;
  else if (H.phase === 'judge') {
    const mine = H.vt === 'host';
    body = `<div class="card">${gBzHead(pub)}<div class="qtitle bzq">${gBzTextHtml(gBzQ(pub), DB.now())}</div>
      <div class="bzwho">🔴 ${esc(pub.wn)}!</div><p class="center">Antworte laut! Es geht um <b>${pub.val}</b> Punkte.</p>${gBzQueHtml(pub)}${gBzHist(pub)}
      ${mine ? `<div class="center">${see ? gBzSol(H.q.a) : ''}${eye}</div>${gBzYesNo('gBzJ')}` : `<p class="center">${H.vt === 'all' ? '👥 Alle anderen prüfen auf ihrem Handy' : '🛠 ' + esc(pub.vn || '') + ' prüft'}${pub.vc ? ' (' + pub.vc + ')' : ''} …</p>`}</div>`;
  } else body = `<div class="card">${gBzHead(pub)}${gBzSolHtml(pub, plays ? DB.uid : null)}</div>`;
  const btn = H.phase === 'sol' ? `<button class="btn bad" data-act="gStop" data-arm>Spiel beenden</button><button class="btn pri big" data-act="gBzNext">${H.r + 1 >= H.rn ? 'Endergebnis 🏁' : 'Nächste Runde ▶'}</button>` : '<button class="btn" data-act="gBzSkip" data-arm>Runde auflösen</button>';
  return `${body}<div class="card"><h3 style="margin-top:0">Punktestand</h3>${boardList(gBoard(), 10)}</div><div class="row end">${btn}</div>`;
}
/* Darf ich mich einreihen, während ein anderer antwortet? Nicht, wer die Lösung kennt. */
const gBzCanQ = pub => pub.phase === 'judge' && pub.who !== DB.uid && !(pub.out || {})[DB.uid] && !(pub.que || []).some(q => q.u === DB.uid) && P.bzs !== pub.bk
  && pub.vt !== DB.uid && !(pub.vt === 'all' && pub.sh) && !(pub.vt === 'host' && hostPlays());
function gPlayBuzz(pub) {
  const me = DB.uid, board = Array.isArray(pub.board) ? pub.board : [], mine = board.find(b => b.u === me);
  if (pub.phase === 'end') return gPlayEndBoard(board, mine);
  const pts = mine ? `<p class="center mute">Platz <b>${mine.r}</b> · <b>${mine.p}</b> Punkte</p>` : '';
  if (pub.phase === 'q' && pub.q) return rdPlay(pub) + pts;
  if (pub.phase === 'read' || pub.phase === 'react') {
    const re = pub.phase === 'react', out = !re && (pub.out || {})[me], done = P.bzs === pub.bk;
    return `<div class="card">${gBzHead(pub)}${re ? '<p class="center" style="font-weight:700">Drücke erst, wenn der Knopf GRÜN wird!</p>' : `<div class="qtitle bzq" id="bzT">${gBzTextHtml(gBzQ(pub), DB.now())}</div>${gBzHist(pub)}`}
      ${out ? '<p class="center bzlock">🔒 Du bist bei dieser Frage raus.</p>' : `<button class="bzb ${done ? 'done' : ''}" id="bzB" data-bz ${done ? 'disabled' : ''}>${done ? '✓' : re ? 'WARTEN' : 'BUZZ!'}</button>${!re && pub.q.lk && !pub.q.e0 ? '<p class="hint center">Buzzern geht für alle erst, wenn die ganze Frage dasteht.</p>' : ''}${done && re ? `<p class="center" id="bzMs">${gBzMyMs(pub)}</p>` : ''}`}${pts}</div>`;
  }
  if (pub.phase === 'judge') {
    const sec = P.gsec && P.gsec.r === pub.bk ? P.gsec.a : null, voter = pub.who !== me && (pub.vt === 'all' || pub.vt === me);
    let x = '';
    const qi = (pub.que || []).findIndex(q => q.u === me);
    if (qi >= 0) x = `<p class="center bzlock" style="padding:14px 10px">✋ Du bist als Nr. ${qi + 2} dran, falls die Antwort falsch ist.</p>`;
    else if (pub.vt === 'host' && hostPlays()) x = gBzSol(H.q.a) + gBzYesNo('gBzJ') + (pub.who === me ? '' : '<p class="hint center">Weil du die Lösung gesehen hast, bist du bei dieser Frage danach raus.</p>');
    else if (voter && sec != null) x = gBzSol(sec) + (P.bzv === pub.bk ? '<p class="center">✓ Danke – deine Stimme ist abgegeben.</p>' : `<p class="center">Hat ${esc(pub.wn)} richtig geantwortet?</p>` + gBzYesNo('gBzV'));
    else if (P.bzs === pub.bk && pub.who !== me && !pub.sh) x = '<p class="center">✋ Du reihst dich ein …</p>';
    else if (gBzCanQ(pub)) x = '<p class="center" style="margin-bottom:0">Weißt du es auch? Stell dich an!</p><button class="bzb q" id="bzB" data-bz>BUZZ!</button>';
    else if (pub.who !== me) x = '<p class="center mute">Warte auf die Entscheidung …</p>';
    return `<div class="card">${gBzHead(pub)}<div class="qtitle bzq">${gBzTextHtml(gBzQ(pub), DB.now())}</div>
      ${pub.who === me ? `<div class="bzwho me">DU bist dran!</div><p class="center" style="font-size:1.25rem"><b>Sag die Antwort laut!</b><br>Es geht um ${pub.val} Punkte.</p>` : `<div class="bzwho">🔴 ${esc(pub.wn)}!</div>`}
      ${x}${pub.vc ? `<p class="center mute small">Stimmen: ${pub.vc}</p>` : ''}${gBzQueHtml(pub)}</div>`;
  }
  const d = (pub.d || {})[me] || 0;
  return `<div class="card">${gBzHead(pub)}${gBzSolHtml(pub, me)}${d ? `<div class="center ${d > 0 ? 'big-ok' : 'big-bad'}">${d > 0 ? '+' : ''}${d}</div>` : ''}${pts}${boardList(board, 5, me)}<p class="center mute">Warte auf die nächste Runde …</p></div>`;
}
const gBzMyMs = pub => { const ms = Math.round((P.bzp || 0) - pub.go); return ms < 100 ? '🚫 Zu früh gedrückt!' : 'Deine Zeit: <b>' + (ms / 1000).toFixed(3).replace('.', ',') + ' s</b>'; };

/* laufende Anzeige: Wörter, Punktwert, Ampel */
function gBzPaint() {
  const sp = (VIEW === 'host' || VIEW === 'play') && gBzPubNow();
  if (sp && sp.game === 'buzz') gBzSound(sp); else BZ_K = null;
  const T = document.getElementById('bzT'), V = document.getElementById('bzV'), B = document.getElementById('bzB'), R = document.getElementById('bzR');
  if (!T && !V && !B && !R) return;
  const pub = gBzPubNow(); if (!pub || pub.game !== 'buzz') return;
  const now = DB.now(), put = (el, h) => { if (el && el.innerHTML !== h) el.innerHTML = h; };
  if (pub.phase === 'read' && pub.q) {
    const a = gBzAt(pub.q, now);
    put(T, gBzTextHtml(gBzQ(pub), now)); put(V, String(a.val));
    if (B && P && P.bzs !== pub.bk) { B.classList.toggle('wait', a.wait || a.lock || a.over); put(B, a.wait ? String(a.sec) : a.lock ? '🔒' : a.over ? '⏰' : 'BUZZ!'); }
  } else if (pub.phase === 'react') {
    const go = now >= pub.go;
    if (B && P && P.bzs !== pub.bk) { B.classList.toggle('go', go); put(B, go ? 'JETZT!' : 'WARTEN'); }
    if (R) { R.classList.toggle('go', go); put(R, go ? 'JETZT!' : 'WARTEN …'); }
  }
}
setInterval(gBzPaint, 40);
function gBzPress() {
  const pub = P && P.pub; if (VIEW !== 'play' || !pub || pub.game !== 'buzz' || P.bzs === pub.bk) return;
  const p = DB.now();
  if (pub.phase === 'read') { const a = gBzAt(pub.q, p); if (a.wait || a.lock || a.over || (pub.out || {})[DB.uid]) return; }
  else if (pub.phase === 'react') { if (p < pub.t0 + 900) return; }   // Tipper aus der Vorrunde ignorieren
  else if (!gBzCanQ(pub)) return;
  P.bzs = pub.bk; P.bzp = p;
  DB.set('buzz/' + P.code + '/' + pub.bk + '/' + DB.uid, { t: DB.TS, p }).catch(e => console.warn('Buzzer zu spät', e));
  if (pub.phase === 'judge') SND.play('tick', 2); else SND.play('buzz');
  if (navigator.vibrate) { try { navigator.vibrate(120); } catch (e) {} }
  render();
}
/* sofort beim Berühren reagieren, nicht erst beim Loslassen */
document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('[data-bz]')) { e.preventDefault(); gBzPress(); } });
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-bz]')) gBzPress(); });
document.addEventListener('keydown', e => {
  if ((e.key === ' ' || e.key === 'Enter') && !e.repeat && document.getElementById('bzB') && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); gBzPress(); }
});

/* ---------- Einrichtung und Warteraum ---------- */
function gBzSetup(s, seg) {
  const n = gBzPool(gBzCfg(s)).length, quiz = s.bmode !== 'react';
  return `<p>Die Frage erscheint <b>Wort für Wort</b>. Wer die Antwort weiß, drückt den Buzzer und sagt sie <b>laut</b>. Je früher, desto mehr Punkte (${BZ_MAX} bis ${BZ_MIN}). Bei einer falschen Antwort ist sofort der Nächste dran, der gebuzzert hat.</p>
    <label class="lbl">Was wird gespielt?</label>${seg('bmode', [['mix', '🔴⚡ Gemischt'], ['quiz', '🔴 Nur Buzzer-Fragen'], ['react', '⚡ Nur Reaktion']])}
    <p class="hint">⚡ Reaktion: Der Knopf wird irgendwann grün – der Schnellste gewinnt, wer zu früh drückt, hat Pech.${s.bmode === 'mix' ? ' Gemischt = jede 4. Runde ist eine Reaktionsrunde.' : ''}</p>
    ${quiz ? `<label class="lbl">Schwierigkeit</label>${seg('blvl', [['k', '🧒 Kinder'], ['kl', '🧒🙂 Kinder + Leicht'], ['l', '🙂 Leicht'], ['m', '🤔 Mittel'], ['s', '🧠 Schwer'], ['mix', '🎲 Leicht bis Schwer']])}
    <label class="lbl">Themen</label><div class="cats">${FR.kategorien.map(c => `<button class="cat ${s.bcats.includes(c.id) ? 'on' : ''}" data-act="gBzCat" data-c="${c.id}"><span class="ci">${c.icon}</span><span>${esc(c.name)}</span></button>`).join('')}</div>
    <p class="hint">${n} passende Fragen (nur solche, die man ohne Antwortauswahl lösen kann).</p>` : ''}
    <label class="lbl">Anzahl Runden</label>${seg('bn', [[8, '8'], [12, '12'], [16, '16'], [24, '24']])}
    <label class="lbl">Minuspunkte</label>${seg('bneg', [[1, 'Ja: falsch oder zu früh = −' + BZ_NEG], [0, 'Nein']])}
    <p class="hint">Spieler mit der Stufe 🧒 Kinder bekommen nie Minuspunkte.</p>
    ${quiz ? `<label class="lbl">Zeit zum Antworten</label>${seg('balim', [[5, '5 s'], [8, '8 s'], [12, '12 s']])}
    <label class="lbl">Vorsprung für Kinder</label>${seg('bkh', [[0, 'Nein'], [1, '🧒 1 Sekunde Vorsprung']])}
    <label class="lbl">Wo steht die Frage?</label>${seg('bshow', [[1, '📱 Auf allen Handys'], [0, '🖥 Nur beim Spielleiter']])}` : ''}
    <p class="hint"><b>Wer prüft?</b> Der Spielleiter tippt auf ✅ oder ❌. Spielt er selbst mit und hat gebuzzert, prüfen alle anderen gemeinsam – oder ein zweiter Spielleiter, den du im Warteraum bestimmst.</p>`;
}
function gBzLobby(ids, chip, bots) {
  const cand = ids.filter(u => u !== DB.uid && !H.players[u].bot), plays = !!H.players[DB.uid], ok = ids.length >= 2;
  if (H.cfg.j2 && !H.players[H.cfg.j2]) H.cfg.j2 = null;
  const opt = (u, t) => `<button class="${(H.cfg.j2 || '') === u ? 'on' : ''}" data-act="gBzJ2" data-u="${esc(u)}">${t}</button>`;
  return `<div class="card"><div class="row between"><h2 style="margin:0">Spieler (${ids.length})</h2>${bots}</div>
    <div class="pchips" style="margin-top:10px">${ids.length ? ids.map(chip).join('') : '<span class="mute">Warte auf Spieler …</span>'}</div></div>
    <div class="card"><h2 style="margin-top:0">Wer prüft die Antworten?</h2><p style="margin-top:0">Du als Spielleiter.${plays ? ' <b>Wenn du selbst buzzerst, prüft:</b>' : ' Tippe oben auf <b>🎮 Selbst mitspielen</b>, wenn du auch buzzern willst.'}</p>
    ${plays ? `<div class="seg">${opt('', '👥 Alle anderen zusammen')}${cand.map(u => opt(u, '🛠 ' + esc(H.players[u].n))).join('')}</div><p class="hint">Wer die Lösung zum Prüfen gesehen hat, kann bei dieser Frage nicht mehr buzzern. Prüfen alle, kann man sich noch 2,5 Sekunden lang als Nächster anstellen, dann erscheint die Lösung. Mit einem zweiten Spielleiter bleibt mehr Zeit.</p>` : ''}</div>
    ${H.cfg.show && H.cfg.mode !== 'react' ? rdLobby('buzz') : ''}
    <div class="row end"><button class="btn pri big" data-act="gStart" ${ok ? '' : 'disabled'}>Spiel starten ▶</button></div>${ok ? '' : '<p class="hint" style="text-align:right">Es braucht mindestens 2 Spieler.</p>'}`;
}
function gBzBar(b) {
  const n = Object.keys(H.players).length;
  if (H.phase === 'lobby') return [b('gStart', 'Spiel starten ▶', 1, n >= 2 ? '' : 'disabled')];
  if (H.phase === 'sol') return [b('gBzNext', H.r + 1 >= H.rn ? 'Endergebnis 🏁' : 'Nächste Runde ▶', 1)];
  if (H.phase === 'kread') return [b('rdGo', 'Für alle starten ▶', 1)];
  return H.phase === 'end' ? [] : [b('gBzSkip', 'Runde auflösen', 0, 'data-arm')];
}
Object.assign(GACT, {
  gBzCat: el => { const s = gSet(), c = el.dataset.c; s.bcats = s.bcats.includes(c) ? s.bcats.filter(x => x !== c) : s.bcats.concat(c); if (!s.bcats.length) { s.bcats = [c]; toast('Mindestens ein Thema muss gewählt sein.'); } lsSet('mygame-gset', s); render(); },
  gBzJ2: el => { H.cfg.j2 = el.dataset.u || null; saveHost(); render(); },
  gBzSee: () => { const s = gSet(); s.bsee = s.bsee ? 0 : 1; lsSet('mygame-gset', s); render(); },
  gBzJ: el => { if (H && H.vt === 'host') gBzJudge(el.dataset.v === '1'); },
  gBzV: el => { const pub = P && P.pub; if (!pub || pub.phase !== 'judge' || P.bzv === pub.bk) return; P.bzv = pub.bk; render(); DB.set('vote/' + P.code + '/' + pub.bk + '/' + DB.uid, el.dataset.v === '1').catch(e => { P.bzv = null; toast(errMsg(e)); render(); }); },
  gBzSkip: () => { if (H.phase === 'react') gBzReactEnd(); else gBzSolve('skip'); },
  gBzNext: () => gBzNext(),
  sndOn: () => { if (!SND.on()) sndToggle(); },
  sndOff: () => { if (SND.on()) sndToggle(); }
});
(function () {
  const st = document.createElement('style');
  st.textContent = `
.bzb{display:flex;align-items:center;justify-content:center;width:min(74vw,46vh,340px);aspect-ratio:1/1;margin:18px auto 26px;border-radius:50%;border:10px solid #7d1016;background:radial-gradient(circle at 38% 28%,#ff7a7a,#e5262e 45%,#a80f17);color:#fff;font-weight:400;font-size:clamp(3rem,17vw,5rem);line-height:1;font-family:var(--hf);letter-spacing:1px;box-shadow:0 14px 0 #5c0a0f,0 22px 34px rgba(0,0,0,.45);cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.bzb:active,.bzb.done{transform:translateY(11px);box-shadow:0 3px 0 #5c0a0f,0 6px 12px rgba(0,0,0,.4)}
.bzb.q{width:min(48vw,200px);font-size:2.4rem;margin:12px auto 22px}
.bzb.wait{filter:saturate(.35) brightness(.75)}
.bzb.go,.bzlight.go{background:radial-gradient(circle at 38% 28%,#8dffb0,#1fb155 45%,#0c7a35);border-color:#0a5a28}
.bzb.go{box-shadow:0 14px 0 #074a20,0 0 60px rgba(60,255,130,.6)}
.bzlight{display:flex;align-items:center;justify-content:center;height:38vh;border-radius:22px;margin:14px 0;background:radial-gradient(circle at 50% 30%,#ff7a7a,#c71c24 60%,#8c0c12);color:#fff;font-family:var(--hf);font-size:clamp(2.4rem,9vw,5rem)}
.bzq{min-height:3.2em;display:block}
.bzval b{font-family:var(--hf);font-size:1.7rem;color:var(--pri)}
.bzwho{text-align:center;font-family:var(--hf);font-size:clamp(2.4rem,11vw,5rem);line-height:1.05;margin:16px 0 6px;overflow-wrap:anywhere;animation:bzpop .35s ease-out}
.bzwho.me{color:var(--ok)}
@keyframes bzpop{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.08)}100%{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.bzwho{animation:none}}
.bzyn{display:flex;gap:12px;margin:14px 0}
.bzyn .btn{flex:1;min-height:76px;font-size:1.25rem;font-weight:800;color:#fff!important}
.btn.bzyes{background:#12805c!important;border-color:#12805c!important}.btn.bzno{background:#c5303a!important;border-color:#c5303a!important}
.bzsol{font-size:1.35rem;text-align:center;margin:12px 0}
.bzhist{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.bzhist span{padding:4px 12px;border-radius:999px;background:var(--soft);font-weight:700}
.bzlock{font-size:1.2rem;padding:34px 10px;font-weight:700}
.bzrl{list-style:none;padding:0;margin:12px 0}.bzrl li{display:grid;grid-template-columns:1fr auto 70px;gap:12px;padding:8px 12px;border-bottom:1px solid var(--line);font-size:1.1rem}.bzrl li b{text-align:right}.bzrl li.me{background:var(--soft);border-radius:12px}`;
  document.head.appendChild(st);
})();
