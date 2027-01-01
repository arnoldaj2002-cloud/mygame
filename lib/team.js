/* MyGame – „Team-Duell“: 2–6 Teams, Spielfeld mit Kategorien und 100–500 Punkten, Klauen per Buzzer, Joker, Doppelfeld, Finale.
   Ablauf (H.st): pick → (lese) → ask → [steal → sans]* → sol → … → bet → fin → finsol → Ende
   Eingaben:  answers/<code>/t<k>/<uid> = {a: Zahl, t: Serverzeit} (Feld, Joker, Urteil, Einsatz, Finalantwort); je Schritt ein neuer Schlüssel
   Klauen:    buzz/<code>/b<k>/<uid> = {t, p} wie beim Buzzer-Spiel
   Lösung:    nur beim Spielleiter; ein Vertreter bekommt sie über secret/<code>/<uid>. */
'use strict';

GTITLE.tq = 'Team-Duell'; GICON.tq = '🏆';
const TQT = [{ n: 'Team Rot', c: '#e5484d', f: '#fff' }, { n: 'Team Blau', c: '#3e63dd', f: '#fff' }, { n: 'Team Grün', c: '#1f8f55', f: '#fff' }, { n: 'Team Gelb', c: '#f5c542', f: '#241a00' }, { n: 'Team Lila', c: '#9a4fd6', f: '#fff' }, { n: 'Team Orange', c: '#e8720c', f: '#fff' }];
/* Schwierigkeit je Zeile, abhängig von der Höchststufe des Teams. Bei „Kinder“ gibt es nur eine Stufe: Dort zeigen die leichteren Felder 4 Antworten. */
const TQL = { k: ['k', 'k', 'k', 'k', 'k'], l: ['k', 'k', 'l', 'l', 'l'], m: ['l', 'l', 'm', 'm', 'm'], s: ['l', 'm', 'm', 's', 's'] };
const TQR = { 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 3, 4] };
const TQ_STEAL = 10000, TQ_HEAD = 3000, TQ_ANS = 12, TQ_BET = 60, TQ_FIN = 60;
const TQJ = { 101: ['4', '🅰️ 4 Antworten'], 102: ['T', '🔄 Frage tauschen'], 103: ['S', '🛡 Klauen verhindern'] };
let TQSEL = { k: null, i: null };

/* ---------- Teams ---------- */
const tqCfg = s => ({ n: 2, own: s.tqb !== 'one', ph: s.tqp, cats: s.tqc.slice(), nc: Math.min(s.tqnc, s.tqc.length), rows: s.tqr, think: s.tqth, x2: !!s.tqx2, jk: !!s.tqjk, fi: !!s.tqfi, neg: !!s.tqneg });
const tqIn = t => Object.keys(H.players).filter(u => H.tm[u] === t);
const tqHum = u => gOnline(u) && !H.players[u].bot;
const tqAct = u => gOnline(u) || H.players[u].bot;
const tqTeams = () => H.phase === 'lobby' || !H.ord ? Array.from({ length: H.cfg.n }, (_, i) => i) : H.ord;
function tqNm() { return TQT.map((x, t) => (H.tn && H.tn[t]) || (H.cfg.ph === 'one' && tqIn(t)[0] ? gName(tqIn(t)[0]) : x.n)); }
/* Höchststufe: vom Spielleiter gewählt, sonst die höchste Stufe im Team */
function tqLv(t) { const l = tqIn(t).map(u => LVS.indexOf(lvOf(u))); return (H.tl && H.tl[t]) || (l.length ? LVS[Math.max(0, ...l)] : 'm'); }
const tqKid = t => tqLv(t) === 'k';
function tqAssign() {
  const ids = Object.keys(H.players).sort((a, b) => (H.players[a].j || 0) - (H.players[b].j || 0)), old = JSON.stringify([H.tm, H.cfg.n]), lob = H.phase === 'lobby';
  if (lob) for (const u in H.tm) if (!H.players[u] || H.tm[u] >= (H.cfg.ph === 'one' ? 6 : H.cfg.n)) delete H.tm[u];
  if (lob && H.cfg.ph === 'one') { H.tm = {}; ids.forEach((u, i) => { H.tm[u] = i % 6; }); H.cfg.n = Math.max(2, Math.min(6, ids.length)); }
  else ids.forEach(u => { if (H.tm[u] == null) H.tm[u] = tqTeams().slice().sort((a, b) => tqIn(a).length - tqIn(b).length)[0]; });
  if (old !== JSON.stringify([H.tm, H.cfg.n])) { saveHost(); gPub({ tm: H.tm, nm: tqNm() }); return true; }
}
function tqOnPlayers() { if (tqAssign() && H.phase !== 'lobby') render(); if (['bet', 'fin'].includes(H.st)) tqCheck(); }
function tqBoard() {
  const nm = tqNm(), l = tqTeams().map(t => ({ u: 't' + t, n: nm[t], p: (H.ts || [])[t] || 0, d: 0 })).sort((a, b) => b.p - a.p);
  l.forEach(x => { x.r = 1 + l.filter(o => o.p > x.p).length; });
  return l;
}

/* ---------- Ablauf beim Spielleiter ---------- */
function tqPull(cat, lv) {
  for (const l of [lv, ...LVS.slice(0, LVS.indexOf(lv)).reverse(), ...LVS]) {
    const c = ((FR.daten[cat] || {})[l] || []).map((line, i) => ({ line, src: cat + '.' + l + '.' + i })).filter(x => gBzOk(x.line) && !H.used.includes(x.src));
    if (!c.length) continue;
    const x = catFresh(c)[0], q = catParse(x.line, cat, x.src);
    H.used.push(x.src); catRemember([x.src]);
    return { t: q.t, a: q.o.find(o => o.ok).t, o: shuffle(q.o.map(o => o.t)) };
  }
  H.used = []; return tqPull(cat, lv);
}
function tqStart() {
  tqAssign();
  const c = H.cfg, ord = tqTeams().filter(t => tqIn(t).length);
  if (ord.length < 2) return toast('Es braucht mindestens 2 Teams mit Spielern.');
  H.ord = shuffle(ord); H.phase = 'tq'; H.k = H.k || 0; H.used = H.used || []; H.tu = 0;
  H.cats = shuffle(c.cats).slice(0, c.nc); const cells = H.cats.length * c.rows;
  H.tot = c.own ? ord.length * cells : Math.floor(cells / ord.length) * ord.length;   // gemeinsames Feld: jedes Team gleich oft
  H.bd = TQT.map(() => '.'.repeat(cells)); H.ts = TQT.map(() => 0); H.jk = TQT.map(() => '');
  H.x2 = TQT.map((_, t) => !c.x2 ? [] : c.own ? [Math.floor(Math.random() * cells)] : t ? [] : shuffle([...Array(cells).keys()]).slice(0, ord.length));
  H.q = null; H.bets = {}; H.fa = null;
  tqPick(true);
}
const tqB = () => H.cfg.own ? H.t : 0;
const tqOpenCells = () => [...H.bd[tqB()]].map((c, i) => c === '.' ? i : -1).filter(i => i >= 0);
function tqGo(st, x, more) {
  if (ansOff) { ansOff(); ansOff = null; }
  H.st = st; H.k++; H._v = {}; H._bot = {}; H._win = false;
  const nm = tqNm(), pub = gBasePub(Object.assign({
    phase: st === 'steal' ? 'read' : st === 'sol' || st === 'finsol' ? 'sol' : 'q', st, qk: 't' + H.k, bk: 'b' + H.k, ord: H.ord, sc: H.ts, t: H.t, tu: H.tu, tot: H.tot,
    cats: H.cats, rows: H.cfg.rows, own: H.cfg.own, bd: H.bd, jk: H.cfg.jk ? H.jk : null, kd: TQT.map((_, t) => tqKid(t) ? 1 : 0), nm
  }, x));
  H.tqp = pub; saveHost();
  const sec = pub.jd && pub.jd !== 'host' ? { [pub.jd]: { r: pub.qk, a: H.q.a } } : null;
  DB.update('', Object.assign({ ['rooms/' + H.code + '/pub']: clone(pub), ['secret/' + H.code]: sec, ['buzz/' + H.code]: null }, more || {})).catch(e => toast(errMsg(e)));
  if (pub.phase !== 'sol') { tqSub(); tqBots(); }
  render();
}
function tqSub() {
  const k = H.k;
  if (ansOff) ansOff();
  ansOff = DB.on(H.st === 'steal' ? 'buzz/' + H.code + '/b' + k : 'answers/' + H.code + '/t' + k, v => { if (H && H.game === 'tq' && H.k === k) { H._v = v || {}; tqCheck(); } });
}
function tqHostOpen() { H._v = {}; H._bot = {}; H._win = false; if (H.phase === 'tq' && H.tqp && H.tqp.phase !== 'sol') tqSub(); }
function tqPick(first) {
  H.t = H.ord[H.tu % H.ord.length]; H.q = null; H.tried = []; H.seen = {}; H.shd = false; H.d = {};
  tqGo('pick', {}, first ? { ['answers/' + H.code]: null } : null);
}
const tqPubQ = () => ({ t: H.q.t, c: H.q.c, i: H.q.i, pts: H.q.pts, dbl: H.q.dbl ? 1 : 0, o: H.q.show ? H.q.o : null });
function tqOpen(i) {
  if (!H || H.st !== 'pick' || H.bd[tqB()][i] !== '.') return;
  const nc = H.cats.length, row = Math.floor(i / nc);
  H.q = { i, c: H.cats[i % nc], row, lv: TQL[tqLv(H.t)][TQR[H.cfg.rows][row]], pts: (row + 1) * 100, dbl: H.x2[tqB()].includes(i) };
  tqLoad();
}
function tqLoad() {
  Object.assign(H.q, tqPull(H.q.c, H.q.lv)); H.q.show = tqLv(H.t) === 'k' && H.q.row < Math.floor(H.cfg.rows / 2);
  const rd = tqKid(H.t) ? rdSec('tq') : 0;
  if (rd) { H.dl = DB.now() + rd * 1000; tqGo('lese', { q: tqPubQ(), dl: H.dl, lim: rd }); } else tqAsk();
}
/* Wer prüft? Der Spielleiter – außer sein eigenes Team antwortet, dann jemand aus einem anderen Team */
function tqJudge(t) {
  if (!H.players[DB.uid] || H.tm[DB.uid] !== t) return 'host';
  const c = shuffle(Object.keys(H.players).filter(u => u !== DB.uid && tqHum(u) && H.tm[u] !== t));
  return c.sort((a, b) => (H.seen[b] ? 1 : 0) - (H.seen[a] ? 1 : 0) || tqIn(H.tm[b]).length - tqIn(H.tm[a]).length)[0] || 'host';
}
function tqAsk(keep) {
  if (!keep) H.dl = DB.now() + H.cfg.think * 1000;
  if (!keep || !H.jd) H.jd = tqJudge(H.t);
  tqGo('ask', { q: tqPubQ(), dl: H.dl, lim: H.cfg.think, jd: H.jd, jn: H.jd === 'host' ? null : gName(H.jd), shd: H.shd ? 1 : 0 });
}
function tqJoker(a) {
  const j = TQJ[a]; if (!j || !H.cfg.jk || H.st !== 'ask' || H.jk[H.t].includes(j[0]) || (a === 101 && H.q.show)) return;
  H.jk[H.t] += j[0];
  if (a === 102) return tqLoad();
  if (a === 101) H.q.show = true; else H.shd = true;
  tqAsk(true);
}
function tqAdd(t, p) { H.ts[t] += p; H.d[t] = (H.d[t] || 0) + p; }
function tqCell(ch) { const b = tqB(); H.bd[b] = H.bd[b].slice(0, H.q.i) + ch + H.bd[b].slice(H.q.i + 1); }
function tqJudged(ok) {
  if (!H || (H.st !== 'ask' && H.st !== 'sans')) return;
  const own = H.st === 'ask', t = own ? H.t : H.who, half = H.q.pts / 2;
  H.seen[H.jd === 'host' ? DB.uid : H.jd] = 1; H.jd = null;
  if (ok) { tqAdd(t, own ? H.q.pts * (H.q.dbl ? 2 : 1) : half); tqCell(String(t)); return tqSol(own ? 'ok' : 'steal', t); }
  if (!own && H.cfg.neg && !tqKid(t)) tqAdd(t, -half);
  H.tried.push(t);
  tqSteal();
}
/* Klauen: alle Teams, die es noch nicht versucht haben; wer die Lösung zum Prüfen gesehen hat, ist raus */
const tqOut = u => H.tried.includes(H.tm[u]) || !!H.seen[u];
function tqSteal() {
  if (H.shd) { tqCell('x'); return tqSol('shield'); }
  const el = H.ord.filter(t => tqIn(t).some(u => tqAct(u) && !tqOut(u)));
  if (!el.length) { tqCell('x'); return tqSol('none'); }
  const out = {}; Object.keys(H.players).forEach(u => { if (tqOut(u)) out[u] = 1; });
  H.at = DB.now() + 1500; H.hd = el.some(tqKid) && el.some(t => !tqKid(t)) ? TQ_HEAD : 0; H.dl = H.at + H.hd + TQ_STEAL;
  tqGo('steal', { q: tqPubQ(), out, at: H.at, hd: H.hd, dl: H.dl, lim: (H.hd + TQ_STEAL) / 1000, tried: H.tried, d: H.d });
}
const tqFree = t => H.at + (tqKid(t) ? 0 : H.hd);
function tqBuzzList() {
  const all = Object.assign({}, H._bot, H._v), l = [];
  for (const u in all) {
    const b = all[u]; if (!b || !H.players[u] || tqOut(u)) continue;
    const s = +b.t || DB.now(), p = Math.min(s, Math.max(s - 2500, +b.p || s));
    if (p + 300 >= tqFree(H.tm[u])) l.push({ u, p, t: s });
  }
  return l.sort((a, b) => a.p - b.p || a.t - b.t);
}
function tqSans(u) {
  H.who = H.tm[u]; H.dl = DB.now() + TQ_ANS * 1000; H.jd = tqJudge(H.who);
  tqGo('sans', { q: tqPubQ(), who: H.who, wn: gName(u), dl: H.dl, lim: TQ_ANS, jd: H.jd, jn: H.jd === 'host' ? null : gName(H.jd) });
}
function tqSol(kind, w) { tqGo('sol', { q: { ...tqPubQ(), o: null }, sol: H.q.a, kind, who: w == null ? null : w, d: H.d }); }
function tqNext() {
  if (!H || H.phase !== 'tq') return;
  if (H.st === 'finsol') return gEnd();
  if (H.st !== 'sol') return;
  H.tu++;
  if (H.tu < H.tot) return tqPick();
  if (!H.cfg.fi) return gEnd();
  H.fc = H.cats[Math.floor(Math.random() * H.cats.length)]; H.bets = {}; H.d = {}; H.t = null; H.dl = DB.now() + TQ_BET * 1000;
  tqGo('bet', { fc: H.fc, dl: H.dl, lim: TQ_BET, dn: [] });
}
/* Finale: erlaubter Höchsteinsatz = eigener Punktestand, mindestens 300 (Kinderteams höchstens 500, dafür ohne Verlust) */
const tqMax = (p, kid) => kid ? Math.min(500, Math.max(300, p)) : Math.max(300, p);
const tqBets = (p, kid) => { const m = tqMax(p, kid); return [...new Set([0, 100, 200, 300, 500, 1000].filter(x => x < m).concat(m))]; };
function tqFinal() {
  const fq = {}, fl = {}; H.fa = {}; H.fr = {};
  H.ord.forEach(t => { const l = tqLv(t); fl['t' + t] = l; if (!fq[l]) { const q = tqPull(H.fc, l); fq[l] = { t: q.t, o: q.o }; H.fa[l] = q.a; } });
  H.fq = fq; H.fl = fl; H.dl = DB.now() + TQ_FIN * 1000;
  tqGo('fin', { fc: H.fc, fq, fl, bets: H.ord.map(t => H.bets[t] || 0), dl: H.dl, lim: TQ_FIN, dn: [] });
}
function tqFinSol() {
  const fr = H.ord.map(t => { const l = H.fl['t' + t], i = H.fr[t], ok = i != null && H.fq[l].o[i] === H.fa[l], b = H.bets[t] || 0, p = ok ? b : tqKid(t) ? 0 : -b; H.ts[t] += p; return { t, b, p, ok: ok ? 1 : 0, a: i != null ? H.fq[l].o[i] : '–' }; });
  tqGo('finsol', { fc: H.fc, fq: H.fq, fl: H.fl, fs: H.fa, fr });
}
const tqFirst = f => Object.keys(H._v).filter(u => H.players[u] && f(u)).sort((a, b) => (+H._v[a].t || 0) - (+H._v[b].t || 0));
function tqCheck() {
  if (!H || H.phase !== 'tq') return;
  const val = u => +(H._v[u] || {}).a, mine = u => H.tm[u] === H.t;
  if (H.st === 'pick') { const u = tqFirst(mine).find(x => H.bd[tqB()][val(x)] === '.'); if (u) tqOpen(val(u)); }
  else if (H.st === 'lese') { if (tqFirst(mine).length) tqAsk(); }
  else if (H.st === 'ask' || H.st === 'sans') {
    const j = H.jd !== 'host' && H._v[H.jd] ? val(H.jd) : 0;
    if (j === 200 || j === 201) return tqJudged(j === 201);
    if (H.st === 'ask') { const u = tqFirst(mine).find(x => TQJ[val(x)]); if (u) tqJoker(val(u)); }
  } else if (H.st === 'steal') {
    if (H._win || !tqBuzzList().length) return;
    const k = H.k; H._win = true;
    gLater(() => { if (H.k !== k) return; const b = tqBuzzList()[0]; if (b) tqSans(b.u); else H._win = false; }, 400);
  } else if (H.st === 'bet' || H.st === 'fin') {
    const store = H.st === 'bet' ? H.bets : H.fr, n = Object.keys(store).length;
    H.ord.forEach(t => {
      if (store[t] != null) return;
      const hum = tqIn(t).filter(tqHum), u = tqFirst(x => H.tm[x] === t)[0];
      if (u) store[t] = H.st === 'bet' ? Math.max(0, Math.min(tqMax(H.ts[t], tqKid(t)), val(u) || 0)) : val(u);
      else if (!hum.length && tqIn(t).some(x => H.players[x].bot)) store[t] = H.st === 'bet' ? 300 : Math.floor(Math.random() * H.fq[H.fl['t' + t]].o.length);
    });
    const dn = Object.keys(store).map(Number);
    if (dn.length !== n) { H.tqp.dn = dn; saveHost(); gPub({ dn }); render(); }
    if (H.ord.every(t => store[t] != null || !tqIn(t).some(tqHum))) { const k = H.k; gLater(() => { if (H.k === k) tqTimeout(); }, 900); }
  }
}
function tqTimeout() {
  if (H.st === 'lese') tqAsk();
  else if (H.st === 'steal') { tqCell('x'); tqSol('none'); }
  else if (H.st === 'bet') tqFinal();
  else if (H.st === 'fin') tqFinSol();
}
function tqTick() { if (H.phase === 'tq' && ['lese', 'steal', 'bet', 'fin'].includes(H.st) && !H._win && DB.now() > H.dl + (H.st === 'lese' ? 0 : 900)) tqTimeout(); }
function tqBots() {
  const k = H.k, bots = t => tqIn(t).filter(u => H.players[u].bot), later = (f, ms) => gLater(() => { if (H.k === k) f(); }, ms);
  if (H.st === 'pick' && bots(H.t).length && !tqIn(H.t).some(tqHum)) later(() => tqOpen(shuffle(tqOpenCells())[0]), 1500);
  if (H.st === 'steal') H.ord.forEach(t => { const u = bots(t).find(x => !tqOut(x)); if (u && Math.random() < .4) later(() => { H._bot[u] = { t: DB.now(), p: DB.now() }; tqCheck(); }, Math.max(0, tqFree(t) - DB.now()) + 1500 + Math.random() * 5000); });
  if (H.st === 'bet' || H.st === 'fin') later(tqCheck, 1200);
}

/* ---------- Ton ---------- */
let TQ_K = null, TQ_T = null;
function tqSound(pub) {
  const k = pub.qk || pub.phase, first = TQ_K === null;
  if (k !== TQ_K) {
    const st = pub.st; TQ_K = k; TQ_T = null;
    if (!first) SND.play(pub.phase === 'end' ? 'end' : st === 'lese' || st === 'ask' ? 'intro' + (pub.tu % 4) : st === 'steal' ? 'no' : st === 'sans' ? 'who' : st === 'sol' ? (pub.kind === 'ok' || pub.kind === 'steal' ? 'ok' : 'time') : st === 'fin' || st === 'bet' ? 'introLast' : st === 'finsol' ? 'react' : '', pub.who || 0);
  }
  if ((pub.st === 'ask' || pub.st === 'sans') && TQ_T !== k && DB.now() > pub.dl) { TQ_T = k; if (!first) SND.play('time'); }
}
const tqPubNow = () => { const p = VIEW === 'host' ? H && (H.phase === 'tq' ? H.tqp : H.game === 'tq' ? { game: 'tq', phase: H.phase } : null) : VIEW === 'play' ? P && P.pub : null; return p && p.game === 'tq' && p.phase !== 'lobby' ? p : null; };
const tqMyFree = pub => pub.at + ((pub.kd || [])[(pub.tm || {})[DB.uid]] ? 0 : pub.hd || 0);
setInterval(() => {
  const pub = tqPubNow(); if (!pub) { TQ_K = null; return; }
  tqSound(pub);
  const b = document.getElementById('tqB'); if (!b || b.disabled) return;
  const now = DB.now(), fr = tqMyFree(pub), h = now < pub.at ? String(Math.ceil((pub.at - now) / 1000)) : now < fr ? '🔒' : 'KLAUEN!';
  b.classList.toggle('wait', now < fr); if (b.textContent !== h) b.textContent = h;
}, 60);
function tqPress() {
  const pub = P && P.pub; if (VIEW !== 'play' || !pub || pub.game !== 'tq' || pub.st !== 'steal' || P.tqk === pub.qk || (pub.out || {})[DB.uid] || DB.now() < tqMyFree(pub)) return;
  P.tqk = pub.qk; SND.play('buzz'); if (navigator.vibrate) { try { navigator.vibrate(120); } catch (e) {} }
  DB.set('buzz/' + P.code + '/' + pub.bk + '/' + DB.uid, { t: DB.TS, p: DB.now() }).catch(e => console.warn('zu spät', e));
  render();
}
document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('#tqB')) { e.preventDefault(); tqPress(); } });
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#tqB')) tqPress(); });
function tqSend(a) {
  const pub = P && P.pub; if (!pub || pub.game !== 'tq' || P.tqk === pub.qk) return;
  P.tqk = pub.qk; render();
  DB.set('answers/' + P.code + '/' + pub.qk + '/' + DB.uid, { a, t: DB.TS }).catch(e => { if (P && P.pub && P.pub.qk === pub.qk) { P.tqk = null; toast(errMsg(e)); render(); } });
}

/* ---------- Anzeige ---------- */
const tqTag = (pub, t) => `<span class="gtag" style="--tc:${TQT[t].c};color:${TQT[t].f}">${esc((pub.nm || [])[t] || TQT[t].n)}</span>`;
function tqScores(pub, my) {
  return `<div class="tqs">${(pub.ord || []).map(t => `<div class="${pub.t === t ? 'on' : ''}" style="--tc:${TQT[t].c}"><span>${pub.t === t ? '▶ ' : ''}${my === t ? 'Ihr: ' : ''}${esc(pub.nm[t])}</span><b>${(pub.sc || [])[t] || 0}</b></div>`).join('')}</div>`;
}
function tqGrid(pub, tap) {
  const b = pub.own ? pub.t : 0, s = pub.bd[b] || '', nc = pub.cats.length;
  return `<div class="tqg" style="--n:${nc}">${pub.cats.map(c => { const l = catLabel(c), i = l.indexOf(' '); return `<div class="tqh"><i>${l.slice(0, i)}</i><span lang="de">${esc(l.slice(i + 1))}</span></div>`; }).join('')}${[...s].map((c, i) => {
    const p = (Math.floor(i / nc) + 1) * 100;
    if (c === '.') return tap ? `<button class="tqc ${TQSEL.k === pub.qk && TQSEL.i === i ? 'sel' : ''}" data-act="tqCell" data-i="${i}">${p}</button>` : `<div class="tqc ${pub.q && pub.q.i === i ? 'sel' : ''}">${p}</div>`;
    if (c === 'x') return '<div class="tqc off">❌</div>';
    return `<div class="tqc won" style="background:${TQT[+c].c}" title="${esc(pub.nm[+c])}">${pub.own && +c !== b ? '🥷' : '✅'}</div>`;
  }).join('')}</div>`;
}
function tqQ(pub, hide) {
  const q = pub.q;
  return `<div class="row between" style="flex-wrap:nowrap"><span style="min-width:0">${tqTag(pub, pub.t)} <span class="catb">${esc(catLabel(q.c))} · ${q.pts}</span></span>${pub.dl && pub.st !== 'sol' ? `<span class="cd" data-end="${pub.dl}" data-lim="${pub.lim}"></span>` : ''}</div>
    ${q.dbl ? '<p class="center tqx2">⭐ Doppelfeld! Richtig beantwortet zählt es doppelt.</p>' : ''}
    ${hide ? '' : `<div class="qtitle">${esc(q.t)}</div>${q.o ? `<div class="ans">${q.o.map((x, i) => `<div class="ansbtn" style="--ac:${COLORS[i]};cursor:default"><span class="let">${LET[i]}</span><span>${esc(x)}</span></div>`).join('')}</div>` : ''}`}`;
}
const tqD = pub => { const d = pub.d || {}; return Object.keys(d).filter(t => d[t]).map(t => `<span class="tqd">${tqTag(pub, +t)} <b>${d[t] > 0 ? '+' : ''}${d[t]}</b></span>`).join(' '); };
/* host = Leitungs-Ansicht, sonst Spielfeld eines Mitspielers; mod = dieses Gerät leitet */
function tqView(pub, host) {
  const me = DB.uid, my = host ? null : (pub.tm || {})[me], mod = !!H && H.game === 'tq' && (host || hostPlays()), turn = my != null && my === pub.t, sent = !host && P.tqk === pub.qk;
  const tn = pub.t != null ? esc(pub.nm[pub.t]) : '', sol = a => `<p class="bzsol">Lösung: <b>${esc(a)}</b></p>`, card = h => `<div class="card">${h}</div>`;
  let h = '';
  const judge = () => {
    if (pub.jd === 'host') {
      if (!mod) return '';
      const see = !!gSet().bsee;
      return `<div class="center">${see ? sol(H.q.a) : ''}<button class="btn sm" data-act="gBzSee">${see ? '🙈 Lösung verstecken' : '👁 Lösung zeigen'}</button></div>${gBzYesNo('tqJ')}`;
    }
    if (!host && pub.jd === me) { const s = P.gsec && P.gsec.r === pub.qk ? P.gsec.a : null; return s == null ? '' : `<p class="center"><b>Du prüfst diese Antwort.</b> Nicht verraten!</p>${sol(s)}${sent ? '<p class="center">✓ Danke!</p>' : gBzYesNo('tqJ')}`; }
    return `<p class="center mute small">${esc(pub.jn || '')} prüft die Antwort.</p>`;
  };
  if (pub.st === 'pick') {
    const can = (turn && !sent) || host, i = TQSEL.k === pub.qk ? TQSEL.i : null;
    h = card(`<h2 class="center" style="margin-top:0">${turn ? 'Ihr seid dran! Wählt ein Feld' : 'Am Zug: ' + tqTag(pub, pub.t)}</h2>${tqGrid(pub, can)}
      ${can ? `<div class="row end" style="margin-top:12px">${host ? '<button class="btn" data-act="tqRnd">🎲 Zufall</button>' : ''}<button class="btn pri big" data-act="tqTake" ${i == null ? 'disabled' : ''}>${i == null ? 'Feld antippen' : (Math.floor(i / pub.cats.length) + 1) * 100 + ' Punkte spielen ▶'}</button></div>` : ''}`);
  } else if (pub.st === 'lese') {
    h = card(tqQ(pub, !turn) + (turn ? `<p class="center">📖 Lest in Ruhe. Danach startet eure Bedenkzeit.</p><button class="btn pri big full" data-act="tqRead" ${sent ? 'disabled' : ''}>✓ Fertig gelesen</button>` : `<div class="center" style="padding:14px 0"><div style="font-size:3rem">📖</div><p>Lesezeit für <b>${tn}</b>. Gleich seht ihr die Frage auch.</p>${mod ? '<button class="btn" data-act="tqSkip">Bedenkzeit starten ▶</button>' : ''}</div>`));
  } else if (pub.st === 'ask') {
    const used = pub.jk ? pub.jk[pub.t] || '' : null;
    const jk = turn && used != null ? `<div class="tqj">${Object.keys(TQJ).map(a => `<button class="btn sm" data-act="tqJk" data-a="${a}" data-arm ${sent || used.includes(TQJ[a][0]) || (a === '101' && pub.q.o) ? 'disabled' : ''}>${TQJ[a][1]}</button>`).join('')}</div>` : '';
    h = card(tqQ(pub) + `<p class="center" style="font-size:1.15rem">${turn ? '<b>Beratet euch und antwortet laut!</b>' : `Jetzt antwortet: <b>${tn}</b>.${pub.shd ? '' : ' Denkt mit, gleich könnt ihr vielleicht klauen!'}`}</p>${pub.shd ? '<p class="center">🛡 Joker: Diese Frage kann niemand klauen.</p>' : ''}${jk}${judge()}`);
  } else if (pub.st === 'steal') {
    const out = (pub.out || {})[me], hd = pub.hd && !(pub.kd || [])[my];
    h = card(tqQ(pub) + `<h2 class="center">🥷 Klauen für ${pub.q.pts / 2} Punkte!</h2>${host ? `<p class="center">Welches Team buzzert zuerst?${pub.hd ? ' Kinderteams dürfen 3 Sekunden früher.' : ''}</p>` : out ? `<p class="center bzlock">${(pub.tried || []).includes(my) ? '🔒 Euer Team hat es schon versucht.' : '🔒 Du kennst die Lösung. Dein Team darf klauen, wenn noch jemand buzzern kann.'}</p>` : `<button class="bzb ${sent ? 'done' : 'wait'}" id="tqB" ${sent ? 'disabled' : ''}>${sent ? '✓' : '…'}</button>${hd ? '<p class="hint center">Kinderteams dürfen 3 Sekunden früher.</p>' : ''}`}${mod ? '<div class="row end"><button class="btn sm" data-act="tqSkip">Niemand klaut ▶</button></div>' : ''}`);
  } else if (pub.st === 'sans') {
    h = card(tqQ(pub) + `<div class="bzwho" style="font-size:clamp(1.8rem,8vw,3.6rem)">🥷 ${esc(pub.nm[pub.who])}!</div><p class="center">${my === pub.who ? `<b>${pub.wn === P.name ? 'Du hast' : esc(pub.wn) + ' hat'} gebuzzert. Antwortet laut!</b>` : esc(pub.wn) + ' antwortet für das Team.'}</p>${judge()}`);
  } else if (pub.st === 'sol') {
    const w = pub.who != null ? esc(pub.nm[pub.who]) : '', m = { ok: `🎉 Richtig, ${w}!`, steal: `🥷 Geklaut von ${w}!`, none: 'Diesmal wusste es niemand.', shield: '🛡 Klauen war gesperrt.' }[pub.kind];
    h = card(tqQ(pub) + sol(pub.sol) + `<div class="center"><div class="big-ok" style="font-size:1.6rem">${m}</div>${tqD(pub)}</div>`) + card(tqGrid(pub));
  } else if (pub.st === 'bet') {
    const kid = my != null && pub.kd[my], done = (pub.dn || []).includes(my);
    h = card(`<div class="row between"><h2 style="margin:0">🔥 Finale</h2><span class="cd" data-end="${pub.dl}" data-lim="${pub.lim}"></span></div><p class="center" style="font-size:1.2rem">Das Thema ist <b>${esc(catLabel(pub.fc))}</b>.</p>
      ${host || my == null ? '<p class="center">Jedes Team setzt jetzt auf dem Handy Punkte auf die letzte Frage.</p>' : done || sent ? '<p class="center">✓ Euer Einsatz steht. Warten auf die anderen …</p>' : `<p class="center">Wie viel setzt ihr? Richtig: Einsatz gewonnen. ${kid ? 'Falsch: ihr verliert nichts.' : 'Falsch: Einsatz weg.'}</p><div class="tqj">${tqBets(pub.sc[my] || 0, kid).map(b => `<button class="btn big" data-act="tqBet" data-v="${b}">${b}</button>`).join('')}</div><p class="hint center">Sprecht euch ab: Der Erste, der tippt, entscheidet für das Team.</p>`}
      <p class="center mute">${(pub.dn || []).length} von ${pub.ord.length} Teams haben gesetzt</p>${mod ? '<div class="row end"><button class="btn sm" data-act="tqSkip">Weiter ohne die anderen ▶</button></div>' : ''}`);
  } else if (pub.st === 'fin') {
    const done = (pub.dn || []).includes(my), q = my != null ? pub.fq[pub.fl['t' + my]] : null, i = TQSEL.k === pub.qk ? TQSEL.i : null;
    h = card(`<div class="row between"><h2 style="margin:0">🔥 Finale</h2><span class="cd" data-end="${pub.dl}" data-lim="${pub.lim}"></span></div>${!q ? `<p class="center" style="font-size:1.2rem">${esc(catLabel(pub.fc))}: Jedes Team beantwortet seine Frage auf dem Handy.</p>` : `<div class="qtitle">${esc(q.t)}</div>${done || sent ? '<p class="center">✓ Eure Antwort ist abgegeben.</p>' : `<div class="ans">${q.o.map((x, k) => `<button class="ansbtn ${i === k ? 'sel' : ''}" style="--ac:${COLORS[k]}" data-act="tqCell" data-i="${k}"><span class="let">${LET[k]}</span><span>${esc(x)}</span>${i === k ? '<span class="tick">✓</span>' : ''}</button>`).join('')}</div><button class="btn pri big full" style="margin-top:12px" data-act="tqFin" ${i == null ? 'disabled' : ''}>Für das Team abschicken</button><p class="hint center">Sprecht euch leise ab: Die erste Antwort aus dem Team zählt.</p>`}`}
      <p class="center mute">${(pub.dn || []).length} von ${pub.ord.length} Teams haben geantwortet</p>${mod ? '<div class="row end"><button class="btn sm" data-act="tqSkip">Jetzt auflösen ▶</button></div>' : ''}`);
  } else if (pub.st === 'finsol') {
    h = card(`<h2 class="center" style="margin-top:0">🔥 Finale: ${esc(catLabel(pub.fc))}</h2>${Object.keys(pub.fq).map(l => `<div class="lvq"><div class="lvh">${lvInfo(l).icon} ${esc(lvInfo(l).name)}</div><b>${esc(pub.fq[l].t)}</b>${sol(pub.fs[l])}</div>`).join('')}
      ${pub.fr.map(x => `<div class="tqr">${tqTag(pub, x.t)}<span>${x.ok ? '✅' : '❌'} ${esc(x.a)}</span><b>${x.p > 0 ? '+' : ''}${x.p}</b></div>`).join('')}`);
  }
  const pg = pub.t != null ? `<p class="center mute small">Frage ${pub.tu + 1} von ${pub.tot}</p>` : '';
  return tqScores(pub, my) + h + (pub.st === 'ask' || pub.st === 'steal' || pub.st === 'sans' || pub.st === 'pick' ? pg : '');
}
const tqNextLbl = () => H.st === 'finsol' ? 'Endergebnis 🏁' : H.tu + 1 < H.tot ? 'Nächstes Team ▶' : H.cfg.fi ? 'Zum Finale 🔥' : 'Endergebnis 🏁';
function gHostTq() {
  if (H.phase === 'end') return gHostEnd();
  const n = H.tqp.phase === 'sol';
  return tqView(H.tqp, true) + `<div class="row end"><button class="btn bad" data-act="gStop" data-arm>Spiel beenden</button>${n ? `<button class="btn pri big" data-act="tqNext">${tqNextLbl()}</button>` : ''}</div>`;
}
function gPlayTq(pub) {
  const t = (pub.tm || {})[DB.uid];
  if (pub.phase === 'end') {
    const l = Array.isArray(pub.board) ? pub.board : [], m = l.find(x => x.u === 't' + t);
    return `<div class="card center"><h1>🏁 Spiel beendet</h1>${m ? `<div style="font-size:2.6rem;font-weight:900;color:var(--pri)">${m.r === 1 ? '🏆 ' : ''}Platz ${m.r}</div><p><b>${esc(m.n)}</b> · ${m.p} Punkte</p>` : ''}${podium(l)}</div><div class="card">${boardList(l, 6, 't' + t)}</div><button class="btn full" data-act="playLeave">Zur Startseite</button>`;
  }
  return tqView(pub, false);
}
function tqBar(b) {
  if (H.phase === 'lobby') return [b('gStart', 'Spiel starten ▶', 1, tqReady() ? '' : 'disabled')];
  return H.phase === 'tq' && H.tqp.phase === 'sol' ? [b('tqNext', tqNextLbl(), 1)] : [];
}

/* ---------- Einrichtung und Warteraum ---------- */
function gTqSetup(s, seg) {
  const an = [[1, 'An'], [0, 'Aus']];
  return `<p>2 bis 6 Teams spielen reihum. Das Team an der Reihe wählt ein Feld – <b>je mehr Punkte, desto schwerer die Frage</b> – und antwortet laut. Weiß es die Antwort nicht, dürfen die anderen <b>klauen</b>: Wer zuerst buzzert, antwortet.</p>
    <label class="lbl">Spielfeld</label>${seg('tqb', [['own', '🗂 Jedes Team hat ein eigenes'], ['one', '🎯 Ein gemeinsames für alle']])}
    <label class="lbl">Handys</label>${seg('tqp', [['all', '📱 Jeder mit seinem eigenen'], ['one', '📱 Ein Handy pro Team']])}
    <label class="lbl">Mögliche Kategorien</label><div class="cats">${FR.kategorien.map(c => `<button class="cat ${s.tqc.includes(c.id) ? 'on' : ''}" data-act="tqCat" data-c="${c.id}"><span class="ci">${c.icon}</span><span>${esc(c.name)}</span></button>`).join('')}</div>
    <label class="lbl">Anzahl Kategorien im Spiel</label>${seg('tqnc', [[3, '3'], [4, '4'], [5, '5'], [6, '6']])}
    <p class="hint">${s.tqc.length > s.tqnc ? 'Aus deiner Auswahl werden ' + s.tqnc + ' ausgelost.' : 'Gespielt werden alle ' + s.tqc.length + ' ausgewählten Kategorien.'}</p>
    <label class="lbl">Fragen je Kategorie</label>${seg('tqr', [[3, '3 (100–300)'], [4, '4 (100–400)'], [5, '5 (100–500)']])}
    <label class="lbl">Bedenkzeit</label>${seg('tqth', [[20, '20 s'], [30, '30 s'], [45, '45 s'], [60, '60 s']])}
    <label class="lbl">Falsch geklaut</label>${seg('tqneg', [[1, 'Halbe Punktzahl Abzug'], [0, 'Kein Abzug']])}
    <label class="lbl">⭐ Doppelfelder (versteckt, zählen doppelt)</label>${seg('tqx2', an)}
    <label class="lbl">🃏 Joker (jeder einmal pro Team)</label>${seg('tqjk', an)}
    <label class="lbl">🔥 Finale mit Einsatz</label>${seg('tqfi', an)}
    <p class="hint">Die Teams und die <b>höchste Schwierigkeit</b> stellst du im Warteraum ein, für jedes Team einzeln. Kinderteams bekommen leichtere Fragen, nie Minuspunkte und beim Klauen 3 Sekunden Vorsprung.</p>`;
}
const tqReady = () => tqTeams().filter(t => tqIn(t).length).length >= 2;
function gTqLobby(ids, chip, bots) {
  const c = H.cfg, nm = tqNm(), ts = tqTeams(), one = c.ph === 'one', used = ts.filter(t => tqIn(t).length).length || c.n, cells = c.nc * c.rows, q = c.own ? used * cells : Math.floor(cells / used) * used, rd = rdSec('tq');
  const mv = u => chip(u).replace('<span class="pchip', one ? '<span class="pchip' : `<span data-u="${esc(u)}" class="pchip`).replace('>', one ? '>' : `><button data-act="tqMove" data-u="${esc(u)}" title="Nächstes Team" aria-label="${esc(H.players[u].n)} ins nächste Team">⇄</button>`);
  return `<div class="card"><div class="row between"><h2 style="margin:0">Teams</h2>${bots}</div>
    ${one ? '<p class="hint">Jedes Handy, das beitritt, ist ein eigenes Team (höchstens 6).</p>' : `<div class="seg" style="margin:10px 0">${[2, 3, 4, 5, 6].map(n => `<button class="${c.n === n ? 'on' : ''}" data-act="tqN" data-n="${n}">${n}</button>`).join('')}<button data-act="tqMix">🔀 Mischen</button></div>`}
    <div class="tqt">${ts.map(t => { const l = tqIn(t), a = (H.tl || {})[t] || ''; return `<div class="gteam${t === 3 ? ' tqg' : ''}" style="--tc:${TQT[t].c}"><h3>${esc(nm[t])} <button class="btn sm" data-act="tqName" data-t="${t}" aria-label="Team umbenennen">✏️</button></h3>
      <div class="pchips">${l.map(mv).join('') || '<span class="mute">noch leer</span>'}</div>
      <label class="lbl">Höchste Schwierigkeit</label><div class="seg tql">${[['', 'Auto ' + lvInfo(tqLvAuto(t)).icon]].concat(LVS.map(x => [x, lvInfo(x).icon + ' ' + lvInfo(x).name])).map(([v, n]) => `<button class="${a === v ? 'on' : ''}" data-act="tqTl" data-t="${t}" data-l="${v}">${esc(n)}</button>`).join('')}</div></div>`; }).join('')}</div>
    <p class="hint">${one ? '' : 'Mit ⇄ wandert jemand ins nächste Team. '}„Auto“ richtet sich nach der höchsten Stufe im Team. ${c.own ? '' : 'Auch beim gemeinsamen Feld passt sich die Frage dem Team an, das sie wählt. '}Bei der Stufe Kinder zeigen die leichteren Felder 4 Antworten.</p></div>
    ${ts.some(t => tqIn(t).length && tqKid(t)) ? `<div class="card"><h2 style="margin-top:0">🧒 Lesezeit für Kinderteams</h2><p style="margin-top:0">So lange lesen sie ihre Frage, bevor die Bedenkzeit startet:</p><div class="seg">${[0, 10, 15, 20, 30].map(n => `<button class="${rd === n ? 'on' : ''}" data-act="rdSet" data-g="tq" data-n="${n}">${n ? n + ' s' : 'Aus'}</button>`).join('')}</div></div>` : ''}
    <div class="card"><h2 style="margin-top:0">Gut zu wissen</h2><p style="margin:0"><b>${q} Fragen</b> bei ${used} Teams${c.fi ? ', dazu das Finale' : ''}. ${H.players[DB.uid] ? 'Du spielst selbst mit: Antwortet dein eigenes Team, prüft jemand aus einem anderen Team. Wer die Lösung zum Prüfen gesehen hat, kann bei dieser Frage nicht mehr klauen.' : 'Du prüfst die Antworten. Am schönsten ist es, wenn dein Bildschirm für alle sichtbar ist.'}</p></div>
    <div class="row end"><button class="btn pri big" data-act="gStart" ${tqReady() ? '' : 'disabled'}>Spiel starten ▶</button></div>${tqReady() ? '' : '<p class="hint" style="text-align:right">Es braucht mindestens 2 Teams mit Spielern.</p>'}`;
}
function tqLvAuto(t) { const s = H.tl; H.tl = null; const l = tqLv(t); H.tl = s; return l; }
const tqLobbySave = () => { saveHost(); gPub({ tm: H.tm, nm: tqNm() }); render(); };
Object.assign(GACT, {
  tqCat: el => { const s = gSet(), c = el.dataset.c, l = s.tqc.includes(c) ? s.tqc.filter(x => x !== c) : s.tqc.concat(c); if (l.length < 3) return toast('Mindestens 3 Kategorien auswählen.'); s.tqc = l; lsSet('mygame-gset', s); render(); },
  tqN: el => { H.cfg.n = +el.dataset.n; tqAssign(); tqLobbySave(); },
  tqMix: () => { H.tm = {}; shuffle(Object.keys(H.players)).forEach((u, i) => { H.tm[u] = i % H.cfg.n; }); tqLobbySave(); },
  tqMove: el => { const u = el.dataset.u; H.tm[u] = (H.tm[u] + 1) % H.cfg.n; tqLobbySave(); },
  tqName: el => { const t = +el.dataset.t, n = prompt('Name für das Team:', tqNm()[t]); if (n == null) return; H.tn = H.tn || {}; if (n.trim()) H.tn[t] = n.trim().slice(0, 20); else delete H.tn[t]; tqLobbySave(); },
  tqTl: el => { H.tl = H.tl || {}; if (el.dataset.l) H.tl[el.dataset.t] = el.dataset.l; else delete H.tl[el.dataset.t]; saveHost(); render(); },
  tqCell: el => { const p = tqPubNow(); if (!p) return; TQSEL = { k: p.qk, i: +el.dataset.i }; render(); },
  tqTake: () => { const p = tqPubNow(); if (!p || TQSEL.k !== p.qk || TQSEL.i == null) return; if (VIEW === 'host') tqOpen(TQSEL.i); else tqSend(TQSEL.i); },
  tqRnd: () => { if (H.st === 'pick') tqOpen(shuffle(tqOpenCells())[0]); },
  tqRead: () => tqSend(1),
  tqJk: el => tqSend(+el.dataset.a),
  tqJ: el => { const ok = el.dataset.v === '1'; if (H && H.game === 'tq' && H.jd === 'host') tqJudged(ok); else tqSend(ok ? 201 : 200); },
  tqBet: el => tqSend(+el.dataset.v),
  tqFin: () => { const p = tqPubNow(); if (p && TQSEL.k === p.qk && TQSEL.i != null) tqSend(TQSEL.i); },
  tqSkip: () => tqTimeout(),
  tqNext: () => tqNext()
});
(function () {
  const st = document.createElement('style');
  st.textContent = `
[data-theme=fresh] .tqg h3{color:#7a5900}
.tqs{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:8px;margin:0 0 12px}
.tqs>div{border:2px solid var(--tc);border-radius:14px;padding:6px 8px;text-align:center;min-width:0;background:var(--card)}
.tqs span{display:block;font-size:.82rem;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tqs b{font-family:var(--hf);font-size:1.6rem;line-height:1.1}
.tqs .on{box-shadow:0 0 0 3px var(--tc)}
.tqg{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:6px}
.tqh{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;min-width:0;padding:2px 0 4px}
.tqh i{font-style:normal;font-size:1.5rem;line-height:1.2}
.tqh span{font-size:clamp(.6rem,2.3vw,1rem);font-weight:700;line-height:1.15;max-width:100%;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:anywhere}
.tqc{display:flex;align-items:center;justify-content:center;min-width:0;min-height:52px;padding:0;border:2px solid var(--line);border-radius:12px;background:var(--soft);color:var(--pri);font-family:var(--hf);font-size:clamp(1.15rem,5.2vw,2.3rem);font-weight:700}
button.tqc{cursor:pointer;border-color:var(--pri)}
.tqc.sel{background:var(--pri);color:#1c0b42;transform:scale(1.04)}
html[data-theme=fresh] .tqc.sel{color:#fff}
.tqc.off{opacity:.4;font-size:1.1rem}.tqc.won{border-color:transparent;font-size:1.3rem}
@media (min-width:760px){.tqc{min-height:74px}.tqh i{font-size:2.2rem}}
.tqj{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}
.tqx2{font-weight:800;color:var(--pri);margin:8px 0 0}
.tqd{display:inline-block;margin:6px}
.tqr{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:8px 0;border-top:1px solid var(--line)}.tqr span{overflow-wrap:anywhere}
.tqt{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
.tqt .gteam{min-width:0}.tqt h3{display:flex;align-items:center;justify-content:space-between;gap:8px;overflow-wrap:anywhere}
.tql button{padding-left:9px;padding-right:9px;font-size:.85rem}
#tqB{font-size:clamp(2rem,11vw,3.4rem)}`;
  document.head.appendChild(st);
})();
