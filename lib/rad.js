/* MyGame – „Dreh & Rate“: Glücksrad-artiges Wortratespiel (eigene Umsetzung)
   Reihum: Rad drehen → Mitlaut nennen (Punkte = Feldwert × Anzahl), Vokal kaufen (300) oder lösen.
   Der Lösungssatz liegt nur beim Spielleiter; Spieler schreiben ihren Zug nach move/<code>/<tk>. */
'use strict';

const WSEG = [500, 300, 'P', 700, 200, 900, 'A', 400, 600, 150, 1000, 250, 'P', 800, 350, 450, 'A', 550, 300, 650, 500, 200, 750, 400];
const WA = 360 / WSEG.length, WSPIN = 3400, WVOW = 'AEIOUÄÖÜ', WCONS = 'BCDFGHJKLMNPQRSTVWXYZ', WCOST = 300, WBONUS = 500;
const WCOL = ['#e5484d', '#f08c00', '#f5c542', '#2f9e5f', '#12a594', '#3e63dd', '#8e4ec6', '#d6409f'];
const WPZ = {
  k: [['Tier', 'ELEFANT'], ['Tier', 'GIRAFFE'], ['Tier', 'PINGUIN'], ['Tier', 'SCHMETTERLING'], ['Tier', 'KROKODIL'], ['Tier', 'EICHHÖRNCHEN'], ['Tier', 'MARIENKÄFER'],
    ['Essen', 'PFANNKUCHEN'], ['Essen', 'SPAGHETTI'], ['Essen', 'ERDBEERE'], ['Essen', 'SCHOKOLADE'], ['Essen', 'POMMES FRITES'], ['Essen', 'APFELSAFT'],
    ['Spielen', 'TEDDYBÄR'], ['Spielen', 'FUSSBALL'], ['Spielen', 'SANDBURG'], ['Spielen', 'LUFTBALLON'], ['Spielen', 'SCHNEEMANN'], ['Spielen', 'REGENBOGEN'], ['Spielen', 'TRAMPOLIN'],
    ['Märchen', 'ROTKÄPPCHEN'], ['Märchen', 'SCHNEEWITTCHEN'], ['Märchen', 'DORNRÖSCHEN'], ['Märchen', 'HÄNSEL UND GRETEL'], ['Märchen', 'FROSCHKÖNIG'],
    ['Fahrzeug', 'FEUERWEHRAUTO'], ['Fahrzeug', 'HUBSCHRAUBER'], ['Fahrzeug', 'TRAKTOR'], ['Fahrzeug', 'RAKETE']],
  n: [['Sprichwort', 'WER ZULETZT LACHT, LACHT AM BESTEN'], ['Sprichwort', 'MORGENSTUND HAT GOLD IM MUND'], ['Sprichwort', 'ÜBUNG MACHT DEN MEISTER'],
    ['Sprichwort', 'ALLER ANFANG IST SCHWER'], ['Sprichwort', 'DER APFEL FÄLLT NICHT WEIT VOM STAMM'], ['Sprichwort', 'LÜGEN HABEN KURZE BEINE'],
    ['Sprichwort', 'OHNE FLEISS KEIN PREIS'], ['Sprichwort', 'REDEN IST SILBER, SCHWEIGEN IST GOLD'], ['Sprichwort', 'VIELE KÖCHE VERDERBEN DEN BREI'],
    ['Sprichwort', 'DER FRÜHE VOGEL FÄNGT DEN WURM'], ['Sprichwort', 'GETEILTE FREUDE IST DOPPELTE FREUDE'], ['Sprichwort', 'IN DER RUHE LIEGT DIE KRAFT'], ['Sprichwort', 'KOMMT ZEIT, KOMMT RAT'],
    ['Redewendung', 'TOMATEN AUF DEN AUGEN HABEN'], ['Redewendung', 'DIE KATZE AUS DEM SACK LASSEN'], ['Redewendung', 'AUF WOLKE SIEBEN SCHWEBEN'],
    ['Redewendung', 'DEN NAGEL AUF DEN KOPF TREFFEN'], ['Redewendung', 'INS FETTNÄPFCHEN TRETEN'], ['Redewendung', 'MIT DEM FALSCHEN FUSS AUFSTEHEN'], ['Redewendung', 'JEMANDEM DIE DAUMEN DRÜCKEN'],
    ['Essen & Trinken', 'SCHWARZWÄLDER KIRSCHTORTE'], ['Essen & Trinken', 'SPAGHETTI BOLOGNESE'], ['Essen & Trinken', 'KARTOFFELSALAT MIT WÜRSTCHEN'], ['Essen & Trinken', 'APFELSTRUDEL MIT VANILLESOSSE'], ['Essen & Trinken', 'WIENER SCHNITZEL'],
    ['Bauwerk', 'BRANDENBURGER TOR'], ['Bauwerk', 'SCHLOSS NEUSCHWANSTEIN'], ['Bauwerk', 'KÖLNER DOM'], ['Bauwerk', 'FREIHEITSSTATUE'], ['Bauwerk', 'SCHIEFER TURM VON PISA'], ['Bauwerk', 'CHINESISCHE MAUER'],
    ['Sport', 'ELFMETERSCHIESSEN'], ['Sport', 'OLYMPISCHE SPIELE'], ['Sport', 'SIEBENMETERWURF'], ['Sport', 'HALBZEITPAUSE'], ['Sport', 'TOR DES MONATS'],
    ['Beruf', 'SCHORNSTEINFEGER'], ['Beruf', 'TIERÄRZTIN'], ['Beruf', 'ASTRONAUT'], ['Beruf', 'BÄCKERMEISTER'], ['Beruf', 'FEUERWEHRFRAU'],
    ['Weihnachten', 'LEBKUCHENHAUS'], ['Weihnachten', 'ADVENTSKALENDER'], ['Weihnachten', 'BESCHERUNG AM HEILIGABEND'], ['Weihnachten', 'STILLE NACHT, HEILIGE NACHT'],
    ['Film', 'DER KÖNIG DER LÖWEN'], ['Film', 'DIE EISKÖNIGIN'], ['Film', 'FINDET NEMO'], ['Film', 'ZURÜCK IN DIE ZUKUNFT'], ['Film', 'DIE UNENDLICHE GESCHICHTE']]
};
const gIsVow = c => WVOW.includes(c);
const gIsCons = c => gIsLetter(c) && !gIsVow(c);

/* ---------- Spielleiter ---------- */
function gWMask() { return [...H.pz.t].map(c => gIsLetter(c) ? (H.used.includes(c) ? c : '_') : c).join(''); }
function gWHidden(vow) { return new Set([...H.pz.t].filter(c => gIsLetter(c) && !H.used.includes(c) && (vow ? gIsVow(c) : !gIsVow(c)))); }
const gWCount = c => [...H.pz.t].filter(x => x === c).length;
function gWStart() {
  const ids = Object.keys(H.players).filter(u => H.players[u].on || H.players[u].bot);
  H.order = shuffle(ids.length ? ids : Object.keys(H.players));
  H.sc = {}; H.d = {}; H.rn = H.cfg.rn; H.tk = H.tk || 0;
  gWRound(0);
}
function gWRound(r) {
  const st = H.order[r % H.order.length], sl = lvOf(st);
  const lv = H.cfg.lvl === 'each' ? (sl === 'k' ? 'k' : sl === 'l' ? (Math.random() < .5 ? 'k' : 'n') : 'n') : H.cfg.lvl === 'k' ? 'k' : 'n', list = WPZ[lv];
  const done = H.usedPz || [];
  let free = list.map((_, i) => i).filter(i => !done.includes(lv + i));
  if (!free.length) { H.usedPz = []; free = list.map((_, i) => i); }
  const i = free[Math.floor(Math.random() * free.length)];
  H.usedPz = [...(H.usedPz || []), lv + i];
  H.pz = { c: list[i][0], t: list[i][1] };
  H.r = r; H.used = ''; H.rp = {}; H.order.forEach(u => { H.rp[u] = 0; }); H.d = {};
  H.phase = 'turn'; H.spin = null; H.solver = null;
  H.ti = r % H.order.length;
  gWTurn(H.order[H.ti], 'act', 'Neue Runde! ' + gName(H.order[H.ti]) + ' beginnt.' + (H.cfg.lvl === 'each' ? (lv === 'k' ? ' Ein Kinder-Rätsel 🧒' : ' Ein normales Rätsel') + ' – passend zur Stufe von ' + gName(st) + '.' : ''));
}
function gWTurn(u, st, msg) {
  H.turn = u; H.st = st; H.tk = (H.tk || 0) + 1;
  if (st !== 'cons') H.val = null;
  if (msg != null) H.msg = msg;
  H.dl = DB.now() + H.cfg.lim * 1000;
  saveHost(); gWPub(); render(); gWBots();
}
function gWNext(msg) {
  let k = H.ti;
  for (let i = 0; i < H.order.length; i++) { k = (k + 1) % H.order.length; const u = H.order[k]; if (H.players[u] && (H.players[u].on || H.players[u].bot)) break; }
  H.ti = k;
  gWTurn(H.order[k], 'act', msg);
}
function gWPub() {
  const names = {}; H.order.forEach(u => { names[u] = gName(u); });
  return gPub({
    phase: H.phase, r: H.r, rn: H.rn, cat: H.pz.c, mask: H.phase === 'solved' ? H.pz.t : gWMask(), used: H.used, turn: H.turn, tn: gName(H.turn),
    tk: 't' + H.tk, st: H.st, val: H.val, spin: H.spin || null, rp: H.rp, order: H.order, names, msg: H.msg, dl: H.st === 'spin' ? 0 : H.dl, lim: H.cfg.lim,
    board: gBoard(), noc: !gWHidden(false).size, solver: H.solver || null, keep: !!H.cfg.keep, d: H.phase === 'solved' ? H.d : null
  });
}
/* Rundenende: Punkte aufs Konto buchen. keep = alle behalten ihre Rundenpunkte, sonst nur der Löser */
function gWBank(u) {
  H.d = {}; const lost = [];
  H.order.forEach(x => {
    const rp = H.rp[x] || 0, win = (x === u ? rp + WBONUS : (H.cfg.keep ? rp : 0));
    if (win) { H.sc[x] = (H.sc[x] || 0) + win; H.d[x] = win; }
    if (!H.cfg.keep && x !== u && rp > 0) lost.push(gName(x) + ' verliert ' + rp);
  });
  H.lost = lost;
  return lost.length ? ' · ' + lost.join(', ') + ' Rundenpunkte (nicht gelöst).' : '';
}
function gWSolved(u, msg) {
  const rp = H.rp[u] || 0, extra = gWBank(u);
  H.phase = 'solved'; H.solver = u; H.msg = msg + ' +' + (rp + WBONUS) + ' aufs Konto (' + rp + ' Rundenpunkte + ' + WBONUS + ' Lösungsbonus)' + extra;
  H.st = 'done'; H.dl = 0;
  saveHost(); gWPub(); render();
}
function gWReveal() {
  const extra = gWBank(null);
  H.phase = 'solved'; H.solver = null; H.st = 'done'; H.dl = 0;
  H.msg = H.cfg.keep ? 'Aufgelöst – alle behalten ihre Rundenpunkte.' : 'Aufgelöst – niemand hat gelöst, die Rundenpunkte verfallen.' + extra;
  saveHost(); gWPub(); render();
}
function gWNextRound() {
  if (!H || H.phase !== 'solved') return;   // doppeltes Tippen überspringt keine Runde
  if (H.r + 1 >= H.rn) gEnd(); else gWRound(H.r + 1);
}
function gWMove(m) {
  if (!H || H.phase !== 'turn' || !m) return;
  const u = H.turn, n = gName(u), a = String(m.a || ''), v = String(m.v || '').trim().toUpperCase();
  if (a === 'spin' && H.st === 'act' && gWHidden(false).size) {
    const seg = Math.floor(Math.random() * WSEG.length);
    H.st = 'spin'; H.spin = { seg, at: DB.now(), k: H.tk }; H.tk++; H.dl = 0; H.msg = n + ' dreht am Rad …';
    saveHost(); gWPub(); render();
    gLater(() => { if (H && H.phase === 'turn' && H.st === 'spin' && H.spin && H.spin.seg === seg) gWSpun(seg); }, WSPIN + 500);
    return;
  }
  if (a === 'cons' && H.st === 'cons') {
    if (v.length !== 1 || !gIsCons(v)) return;
    if (H.used.includes(v)) return gWNext(n + ': „' + v + '“ war schon dran. ' + gName(gWPeek()) + ' ist dran.');
    H.used += v;
    const c = gWCount(v);
    if (!c) return gWNext(n + ': kein „' + v + '“ dabei. ' + gName(gWPeek()) + ' ist dran.');
    const win = H.val * c; H.rp[u] = (H.rp[u] || 0) + win;
    if (!gWMask().includes('_')) return gWSolved(u, n + ' deckt den letzten Buchstaben auf!');
    return gWTurn(u, 'act', n + ': ' + c + ' × „' + v + '“ – +' + win + '! Nochmal dran.');
  }
  if (a === 'vowel' && H.st === 'act') {
    if (v.length !== 1 || !gIsVow(v) || H.used.includes(v)) return;
    const free = !gWHidden(false).size;
    if (!free && (H.rp[u] || 0) < WCOST) return;
    if (!free) H.rp[u] -= WCOST;
    H.used += v;
    const c = gWCount(v);
    if (!c) return gWNext(n + ' kauft „' + v + '“ – leider nicht dabei. ' + gName(gWPeek()) + ' ist dran.');
    if (!gWMask().includes('_')) return gWSolved(u, n + ' deckt den letzten Buchstaben auf!');
    return gWTurn(u, 'act', n + (free ? ' nimmt' : ' kauft') + ' „' + v + '“ – ' + c + ' × dabei! Nochmal dran.');
  }
  if (a === 'solve' && H.st === 'act' && v) {
    if (gNorm(v) === gNorm(H.pz.t)) return gWSolved(u, n + ' löst das Rätsel!');
    return gWNext(n + ': „' + v.slice(0, 60) + '“ ist leider falsch. ' + gName(gWPeek()) + ' ist dran.');
  }
}
/* wer wäre als Nächstes dran (nur für die Meldung) */
function gWPeek() {
  let k = H.ti;
  for (let i = 0; i < H.order.length; i++) { k = (k + 1) % H.order.length; const u = H.order[k]; if (H.players[u] && (H.players[u].on || H.players[u].bot)) return u; }
  return H.turn;
}
function gWSpun(seg) {
  const s = WSEG[seg], u = H.turn, n = gName(u);
  if (s === 'P') { H.rp[u] = 0; return gWNext(n + ' dreht PLEITE – die Rundenpunkte sind weg! ' + gName(gWPeek()) + ' ist dran.'); }
  if (s === 'A') return gWNext(n + ' muss aussetzen. ' + gName(gWPeek()) + ' ist dran.');
  H.val = s;
  gWTurn(u, 'cons', n + ' dreht ' + s + ' – jetzt einen Mitlaut wählen!');
}
function gWTick() {
  if (H.phase !== 'turn') return;
  if (H.st !== 'spin' && H.dl && DB.now() > H.dl + 600) gWNext(gName(H.turn) + ': Zeit abgelaufen. ' + gName(gWPeek()) + ' ist dran.');
}
function gWOnPlayers() {
  if (H.phase !== 'turn' || H.st === 'spin') return;
  const p = H.players[H.turn];
  if (!p || (!p.on && !p.bot)) gWNext(gName(H.turn) + ' ist nicht mehr da. ' + gName(gWPeek()) + ' ist dran.');
}
function gWHostOpen() {
  hostOff.push(DB.on('move/' + H.code, v => {
    if (!H || !v) return;
    const key = 't' + H.tk;
    Object.keys(v).forEach(k => DB.remove('move/' + H.code + '/' + k).catch(() => {}));
    if (v[key]) gWMove(v[key]);
  }));
  if (H.phase === 'turn' && H.st === 'spin' && H.spin) gLater(() => gWSpun(H.spin.seg), 800);
}
/* Test-Spieler */
function gWBots() {
  const u = H.turn, tk = H.tk;
  if (!H.players[u] || !H.players[u].bot) return;
  gLater(() => {
    if (!H || H.turn !== u || H.tk !== tk || H.phase !== 'turn') return;
    if (H.st === 'cons') {
      const hid = [...gWHidden(false)], pool = [...WCONS].filter(c => !H.used.includes(c));
      const c = hid.length && Math.random() < botSkill() ? hid[Math.floor(Math.random() * hid.length)] : pool[Math.floor(Math.random() * pool.length)];
      return gWMove({ a: 'cons', v: c });
    }
    if (H.st !== 'act') return;
    const m = gWMask(), open = [...m].filter(c => c === '_').length / Math.max(1, [...m].filter(c => c === '_' || gIsLetter(c)).length);
    if (open < .15 + .3 * botSkill() && Math.random() < .5 + .4 * botSkill()) return gWMove({ a: 'solve', v: H.pz.t });
    const vh = [...gWHidden(true)];
    if (vh.length && (H.rp[u] >= WCOST || !gWHidden(false).size) && Math.random() < .4) return gWMove({ a: 'vowel', v: vh[0] });
    if (gWHidden(false).size) return gWMove({ a: 'spin' });
    return gWMove({ a: 'solve', v: H.pz.t });
  }, (1400 + Math.random() * 800) * botSpeed());
}

/* ---------- Anzeige ---------- */
function gWheelSvg() {
  const P0 = (deg, r) => { const t = deg * Math.PI / 180; return (100 + r * Math.sin(t)).toFixed(2) + ' ' + (100 - r * Math.cos(t)).toFixed(2); };
  const segs = WSEG.map((v, i) => {
    const a0 = i * WA - WA / 2, a1 = i * WA + WA / 2;
    const fill = v === 'P' ? '#111' : v === 'A' ? '#f4f4f4' : WCOL[i % WCOL.length];
    const tc = v === 'A' ? '#111' : '#fff', lbl = v === 'P' ? 'PLEITE' : v === 'A' ? 'AUSSETZEN' : v;
    return `<path d="M100 100 L${P0(a0, 97)} A97 97 0 0 1 ${P0(a1, 97)} Z" fill="${fill}" stroke="#fff" stroke-width=".6"/>
      <text transform="rotate(${(i * WA - 90).toFixed(2)} 100 100)" x="191" y="100" text-anchor="end" dominant-baseline="middle" fill="${tc}" font-size="${typeof v === 'number' ? 9.5 : 6.4}" font-weight="900" font-family="inherit">${lbl}</text>`;
  }).join('');
  return `<div class="wheelw"><svg viewBox="0 0 200 200" class="wheel"><g id="gWheel">${segs}<circle cx="100" cy="100" r="97" fill="none" stroke="#f5c542" stroke-width="3"/></g><circle cx="100" cy="100" r="13" fill="#f5c542" stroke="#fff" stroke-width="2"/></svg><div class="wptr"></div></div>`;
}
let WROT = { k: null, from: 0, to: 0, at: 0 };
function gWheelMount() {
  const el = document.getElementById('gWheel'); if (!el) return;
  const sp = VIEW === 'host' ? H && H.spin : P && P.pub && P.pub.spin;
  const set = (deg, ms) => { el.style.transition = ms ? `transform ${ms}ms cubic-bezier(.33,1,.68,1)` : 'none'; el.style.transform = `rotate(${deg}deg)`; };
  el.style.transformOrigin = '100px 100px';
  if (!sp) { set(WROT.to, 0); return; }
  if (WROT.k !== sp.k) {
    const base = WROT.to, d = (((-sp.seg * WA) - base) % 360 + 360) % 360;
    WROT = { k: sp.k, from: base, to: base + 360 * 5 + d, at: sp.at };
  }
  const e = DB.now() - WROT.at;
  if (e >= WSPIN || e < -2000) { set(WROT.to, 0); return; }
  const t = Math.max(0, e) / WSPIN;
  set(WROT.from + (WROT.to - WROT.from) * (1 - Math.pow(1 - t, 3)), 0);
  void el.getBoundingClientRect();
  set(WROT.to, Math.max(50, WSPIN - Math.max(0, e)));
}
function gWBoardHtml(mask) {
  const words = String(mask || '').split(' '), wn = Math.min(12, Math.max(6, ...words.map(w => [...w].length)));   // sehr lange Wörter dürfen auf schmalen Handys umbrechen
  return `<div class="wbd" style="--wn:${wn}">${words.map(w => `<span class="ww">${[...w].map(c => c === '_' ? '<i class="wt h"></i>' : gIsLetter(c) ? `<i class="wt">${esc(c)}</i>` : `<i class="wt p">${esc(c)}</i>`).join('')}</span>`).join('')}</div>`;
}
function gWRpHtml(pub, me) {
  const ord = pub.order || [];
  return `<p class="hint" style="margin:0 0 8px">${pub.keep ? '🤝 Alle Rundenpunkte kommen am Rundenende aufs Konto.' : '🏆 Rundenpunkte zählen nur für den, der das Rätsel löst – alle anderen verlieren sie am Rundenende.'}</p><div class="wrp">${ord.map(u => `<span class="${u === pub.turn ? 'on' : ''} ${u === me ? 'me' : ''}">${esc((pub.names || {})[u] || '?')}<b>${(pub.rp || {})[u] || 0}</b></span>`).join('')}</div>`;
}
function gWHead(pub) {
  return `<div class="row between"><span><span class="badge">Runde ${pub.r + 1} / ${pub.rn}</span><span class="catb">${esc(pub.cat || '')}</span></span>${pub.dl ? `<span class="cd" data-end="${pub.dl}" data-lim="${pub.lim || 30}"></span>` : ''}</div>`;
}
function gWPubHost() {
  const names = {}; (H.order || []).forEach(u => { names[u] = gName(u); });
  return { r: H.r, rn: H.rn, cat: H.pz ? H.pz.c : '', mask: H.phase === 'solved' ? H.pz.t : gWMask(), used: H.used, turn: H.turn, tn: gName(H.turn), st: H.st, val: H.val, spin: H.spin, rp: H.rp, order: H.order, names, msg: H.msg, dl: H.st === 'spin' ? 0 : H.dl, lim: H.cfg.lim, solver: H.solver, keep: !!H.cfg.keep };
}
function gWUsed(used) {
  return `<div class="wused">${[...WCONS + WVOW].map(c => `<i class="${(used || '').includes(c) ? 'x' : ''} ${gIsVow(c) ? 'v' : ''}">${c}</i>`).join('')}</div>`;
}
function gHostWheel() {
  if (H.phase === 'end') return gHostEnd();
  const pub = gWPubHost();
  const solved = H.phase === 'solved';
  return `<div class="card">${gWHead(pub)}${gWBoardHtml(pub.mask)}<p class="wmsg">${esc(pub.msg || '')}</p></div>
    <div class="hostdraw"><div class="card center">${gWheelSvg()}</div>
    <div><div class="card"><h3 style="margin-top:0">${solved ? 'Rundenpunkte dieser Runde' : 'Rundenpunkte'}</h3>${gWRpHtml(pub)}${gWUsed(pub.used)}</div>
      <div class="card"><h3 style="margin-top:0">Gesamtstand</h3>${boardList(gBoard(), 10)}</div>
      <div class="row end">${solved ? `<button class="btn bad" data-act="gStop" data-arm>Spiel beenden</button><button class="btn pri big" data-act="gWNextR">${H.r + 1 >= H.rn ? 'Endergebnis 🏁' : 'Nächste Runde ▶'}</button>` : '<button class="btn" data-act="gWSkip" data-arm>Runde auflösen</button>'}</div></div></div>`;
}
function gPlayWheel(pub) {
  const me = DB.uid;
  if (pub.phase === 'end') return gPlayEndBoard(Array.isArray(pub.board) ? pub.board : [], (pub.board || []).find(b => b.u === me));
  const my = pub.turn === me, rp = (pub.rp || {})[me] || 0;
  let ctl = '';
  if (pub.phase === 'solved') {
    const mine = (pub.board || []).find(b => b.u === me);
    const rpMe = (pub.rp || {})[me] || 0, got = (pub.d || {})[me] || 0;
    const res = pub.solver === me ? `<div class="big-ok">Gelöst! 🎉 +${got} aufs Konto</div>`
      : got ? `<div class="big-ok" style="font-size:1.4rem">+${got} Rundenpunkte aufs Konto</div>`
      : rpMe ? `<div class="big-bad" style="font-size:1.3rem">Deine ${rpMe} Rundenpunkte sind verfallen – nur wer löst, bekommt sie.</div>` : '';
    ctl = `<div class="center">${res}<p class="mute">Warte auf die nächste Runde …</p></div>
      <h3>Gesamtstand</h3>${mine ? `<p class="center">Platz <b>${mine.r}</b> · <b>${mine.p}</b> Punkte</p>` : ''}${boardList(pub.board || [], 5, me)}`;
  } else if (my && pub.st === 'act') {
    const vfree = !!pub.noc, canV = vfree || rp >= WCOST;
    ctl = `<div class="big-ok" style="font-size:1.5rem">Du bist dran!</div>
      <button class="btn pri big full" data-act="gWSpin" ${pub.noc ? 'disabled' : ''}>🎡 Rad drehen</button>
      ${pub.noc ? '<p class="hint center">Alle Mitlaute sind aufgedeckt – nimm einen Vokal (gratis) oder löse.</p>' : ''}
      <p class="lbl" style="margin-top:12px">${vfree ? 'Vokal nehmen (gratis):' : 'Vokal kaufen (' + WCOST + ' Punkte)' + (canV ? ':' : ' – du hast noch zu wenig Punkte')}</p>
      <div class="wkeys">${[...WVOW].map(c => `<button class="btn" data-act="gWVow" data-c="${c}" ${!canV || (pub.used || '').includes(c) ? 'disabled' : ''}>${c}</button>`).join('')}</div>
      <p class="lbl" style="margin-top:12px">Lösen:</p>
      <div class="row"><input id="gWSol" class="grow" style="flex:1 1 160px;font-size:1.1rem" maxlength="60" autocomplete="off" placeholder="Lösung eintippen …"><button class="btn pri" data-act="gWSolve">Lösen</button></div>`;
  } else if (my && pub.st === 'cons') {
    ctl = `<div class="big-ok" style="font-size:1.4rem">${pub.val} pro Buchstabe – wähle einen Mitlaut:</div>
      <div class="wkeys">${[...WCONS].map(c => `<button class="btn" data-act="gWCons" data-c="${c}" ${(pub.used || '').includes(c) ? 'disabled' : ''}>${c}</button>`).join('')}</div>`;
  } else if (pub.st === 'spin') ctl = `<p class="center" style="font-size:1.2rem">🎡 ${esc(pub.tn)} dreht …</p>`;
  else ctl = `<p class="center" style="font-size:1.2rem">⏳ <b>${esc(pub.tn)}</b> ist dran.</p>`;
  return `<div class="card">${gWHead(pub)}${gWBoardHtml(pub.mask)}<p class="wmsg">${esc(pub.msg || '')}</p>
      <div class="wmini">${gWheelSvg()}</div>${ctl}</div>
    <div class="card"><h3 style="margin-top:0">Rundenpunkte</h3>${gWRpHtml(pub, me)}${gWUsed(pub.used)}</div>`;
}
function gWSend(a, v) {
  const pub = P && P.pub;
  if (!pub || pub.turn !== DB.uid || pub.phase !== 'turn') return;
  if (P.wsent === pub.tk) return;
  P.wsent = pub.tk; setTimeout(() => { if (P && P.wsent === pub.tk) P.wsent = null; }, 2500);
  DB.set('move/' + P.code + '/' + pub.tk, v != null ? { a, v: String(v).slice(0, 60) } : { a }).catch(e => { P.wsent = null; toast(errMsg(e)); });
}
Object.assign(GACT, {
  gWSpin: () => gWSend('spin'),
  gWCons: el => gWSend('cons', el.dataset.c),
  gWVow: el => gWSend('vowel', el.dataset.c),
  gWSolve: () => { const el = document.getElementById('gWSol'); const v = el && el.value.trim(); if (!v) return toast('Bitte die Lösung eintippen.'); gWSend('solve', v); },
  gWSkip: () => gWReveal(),
  gWNextR: () => gWNextRound()
});
(function () {
  const st = document.createElement('style');
  st.textContent = `
.wheelw{position:relative;width:min(100%,calc(100vh - 220px));max-width:560px;margin:0 auto;aspect-ratio:1/1}
.wmini .wheelw{width:min(62vw,240px)}
.wheel{width:100%;height:100%;display:block;filter:drop-shadow(0 6px 18px rgba(0,0,0,.35))}
.wptr{position:absolute;left:50%;top:-4px;transform:translateX(-50%);width:0;height:0;border-left:16px solid transparent;border-right:16px solid transparent;border-top:30px solid #f5c542;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}
.wbd{display:flex;flex-wrap:wrap;gap:6px 16px;justify-content:center;margin:12px 0 4px}
.ww{display:flex;flex-wrap:wrap;justify-content:center;gap:4px}
.wbd{container-type:inline-size;width:100%;--tw:min(46px,max(22px,7.5vh),calc((100cqw - (var(--wn) - 1) * 4px) / var(--wn)))}
.wt{width:clamp(22px,7.2vw,46px);height:clamp(32px,10vw,60px);background:#fff;color:#141224;border-radius:6px;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:900;font-size:clamp(1.05rem,5.2vw,2.1rem);box-shadow:inset 0 -3px 0 rgba(0,0,0,.15)}
@supports (width:1cqw){.wt{width:var(--tw);height:calc(var(--tw) * 1.32);font-size:calc(var(--tw) * .72);border-radius:calc(var(--tw) * .14)}.wt.p{font-size:calc(var(--tw) * .72)}}
.wt.h{background:var(--pri);box-shadow:inset 0 -3px 0 rgba(0,0,0,.25)}
.wt.p{background:transparent;color:var(--ink);box-shadow:none;width:auto;min-width:10px}
.wmsg{text-align:center;font-weight:700;min-height:1.4em;margin:6px 0}
.wrp{display:flex;flex-wrap:wrap;gap:6px}
.wrp span{padding:6px 10px;border-radius:12px;border:2px solid var(--line);display:flex;gap:8px;align-items:center}
.wrp span.on{border-color:var(--pri);box-shadow:0 0 0 2px var(--pri)}
.wrp span.me{font-weight:800}
.wused{display:flex;flex-wrap:wrap;gap:4px;margin-top:10px}
.wused i{font-style:normal;width:26px;height:28px;border-radius:6px;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.85rem}
.wused i.v{color:var(--pri)}
.wused i.x{opacity:.25;text-decoration:line-through}
.wkeys{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:6px}
.wkeys .btn{padding:10px 0;font-size:1.15rem;font-weight:900;min-width:0}`;
  document.head.appendChild(st);
})();
