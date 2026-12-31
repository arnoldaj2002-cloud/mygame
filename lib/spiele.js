/* MyGame – weitere Spielarten: Montagsmaler und Schiffe versenken
   Wird vor dem Hauptskript geladen; alle Funktionen greifen erst beim Aufruf
   auf die Grundbausteine des Hauptskripts zu (DB, H, P, render, esc, …). */
'use strict';

/* =========================================================
   Gemeinsames
   ========================================================= */
const GTEAM = [{ n: 'Team Rot', c: '#e5484d' }, { n: 'Team Blau', c: '#3e63dd' }];
const GTITLE = { draw: 'Montagsmaler', ships: 'Schiffe versenken', wheel: 'Dreh & Rate' };
const GICON = { draw: '🎨', ships: '🚢', wheel: '🎡' };
let GSET_ = null;
function gSet() {
  if (!GSET_) GSET_ = Object.assign({ lvl: 'l', lim: 80, dg: 1, size: 8, slim: 15, wlvl: 'n', wrn: 3, wlim: 30, wkeep: 0, bmode: 'mix', blvl: 'l', bcats: FR.kategorien.map(c => c.id).filter(c => c !== 'engl'), bn: 12, bneg: 1, balim: 8, bkh: 0, bshow: 1, bsee: 0, tqb: 'own', tqp: 'all', tqc: FR.kategorien.map(c => c.id).filter(c => c !== 'engl'), tqnc: 3, tqr: 4, tqth: 30, tqx2: 1, tqjk: 1, tqfi: 1, tqneg: 1 }, lsGet('mygame-gset', {}));
  return GSET_;
}
const gKey = () => String(Date.now()).padStart(13, '0') + rid(4);
const gName = u => (H && ((H.players[u] && H.players[u].n) || (H.names && H.names[u]))) || '?';
const gOnline = u => !!(H && H.players[u] && H.players[u].on);
const gTeamTag = t => t == null ? '' : `<span class="gtag" style="--tc:${GTEAM[t].c}">${GTEAM[t].n}</span>`;

/* Rangliste aus H.sc (Gesamtpunkte) und H.d (Punkte dieser Runde) */
function gBoard() {
  if (H.game === 'tq') return tqBoard();
  const ids = new Set([...Object.keys(H.players || {}), ...Object.keys(H.sc || {})]);
  const list = [...ids].map(u => ({ u, n: gName(u), p: (H.sc && H.sc[u]) || 0, d: (H.d && H.d[u]) || 0 }));
  list.sort((a, b) => b.p - a.p || a.n.localeCompare(b.n));
  list.forEach(t => { t.r = 1 + list.filter(o => o.p > t.p).length; });
  return list;
}
function gTeamScore(tsc, myTeam) {
  tsc = tsc || [0, 0];
  return `<div class="tscore">${GTEAM.map((t, i) => `<div style="--tc:${t.c}" class="${myTeam === i ? 'me' : ''}"><span>${t.n}${myTeam === i ? ' (du)' : ''}</span><b>${tsc[i] || 0}</b></div>`).join('')}</div>`;
}

/* =========================================================
   Einrichtung (vor dem Raum)
   ========================================================= */
function vGSetup() {
  const t = VIEWARG === 'ships' || VIEWARG === 'wheel' || VIEWARG === 'buzz' || VIEWARG === 'tq' ? VIEWARG : 'draw', s = gSet();
  const seg = (k, opts) => `<div class="seg">${opts.map(([v, l]) => `<button class="${s[k] === v ? 'on' : ''}" data-act="gSetOpt" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
  let body;
  if (t === 'buzz') body = gBzSetup(s, seg);
  else if (t === 'tq') body = gTqSetup(s, seg);
  else if (t === 'draw') {
    body = `<p>Reihum zeichnet ein Spieler auf seinem Handy einen Begriff. Alle anderen sehen das Bild live entstehen und raten. Je schneller jemand richtig rät, desto mehr Punkte – der Zeichner bekommt Punkte, wenn viele es erraten. Im Raum kannst du einstellen, ob <b>jeder gegen jeden</b> oder <b>zwei Teams</b> gegeneinander spielen.</p>
      <label class="lbl">Begriffe</label>${seg('lvl', [['each', '👥 Nach Stufe des Zeichners'], ['k', '🧒 Kinder'], ['l', 'Leicht'], ['s', 'Schwer'], ['mix', 'Gemischt']])}
      ${s.lvl === 'each' ? '<p class="hint">Jeder bekommt Begriffe passend zu der Stufe, die er beim Beitreten gewählt hat: 🧒 Kinder → Kinder-Begriffe, 🙂 Leicht → leichte, 🤔 Mittel → leichte und schwere gemischt, 🧠 Schwer → schwere. So können Kinder und Erwachsene zusammen spielen.</p>' : ''}
      <label class="lbl">Zeit zum Zeichnen</label>${seg('lim', [[60, '60 s'], [80, '80 s'], [100, '100 s'], [120, '120 s']])}
      <label class="lbl">Wie oft zeichnet jeder?</label>${seg('dg', [[1, '1 ×'], [2, '2 ×'], [3, '3 ×']])}`;
  } else if (t === 'wheel') {
    body = `<p>Ein Begriff oder Sprichwort ist verdeckt. Reihum ist jemand dran und kann:</p>
      <ul><li><b>🎡 Rad drehen</b> und einen Mitlaut nennen – jeder Treffer bringt den Wert des Feldes (z. B. 3 × „N“ bei 500 = 1500). Ist der Buchstabe nicht dabei, ist der Nächste dran.</li>
      <li><b>Vokal kaufen</b> für ${WCOST} Rundenpunkte.</li><li><b>Lösen</b> – wer richtig löst, bekommt ${WBONUS} Bonus.</li></ul>
      <p>Vorsicht vor <b>PLEITE</b> (Rundenpunkte weg) und <b>AUSSETZEN</b>.</p>
      <label class="lbl">Rätsel</label>${seg('wlvl', [['each', '👥 Nach Stufe der Spieler'], ['k', '🧒 Kinder (einzelne Wörter)'], ['n', 'Normal (Sprichwörter, Redewendungen …)']])}
      ${s.wlvl === 'each' ? '<p class="hint">Alle raten dasselbe Rätsel. Es richtet sich nach der Stufe des Spielers, der die Runde beginnt – der Start wechselt jede Runde: 🧒 Kinder → Kinder-Rätsel, 🙂 Leicht → mal so, mal so, 🤔 Mittel und 🧠 Schwer → normale Rätsel. Tipp: So viele Runden wie Spieler wählen, dann kommt jeder einmal dran.</p>' : ''}
      <label class="lbl">Punkte am Rundenende</label>${seg('wkeep', [[0, '🏆 Nur wer löst, bekommt seine Punkte'], [1, '🤝 Alle behalten ihre Punkte']])}
      <p class="hint">${s.wkeep ? 'Alle Rundenpunkte kommen am Ende jeder Runde aufs Konto – wer löst, bekommt zusätzlich den Bonus. Freundlicher, z. B. für Kinder.' : 'Wie in der Fernsehshow: Nur wer das Rätsel löst, bekommt seine Rundenpunkte plus Bonus aufs Konto. Die anderen verlieren ihre Rundenpunkte – spannender!'}</p>
      <label class="lbl">Anzahl Runden</label>${seg('wrn', [[3, '3'], [5, '5'], [7, '7']])}
      <label class="lbl">Zeit pro Zug</label>${seg('wlim', [[20, '20 s'], [30, '30 s'], [45, '45 s'], [60, '60 s']])}`;
  } else {
    body = `<p>Zwei Spielarten – du wählst im Raum, sobald alle da sind:</p>
      <ul><li><b>Alle gegen die Flotte:</b> Die App versteckt eine Flotte. Jede Runde schießen alle gleichzeitig einmal. Treffer = 100 Punkte, wer ein Schiff versenkt, bekommt 200 extra.</li>
      <li><b>Duell</b> (genau 2 Spieler): Jeder setzt seine eigene Flotte, dann wird abwechselnd geschossen. Bei einem Treffer darf man nochmal.</li></ul>
      <label class="lbl">Spielfeld</label>${seg('size', [[8, '8 × 8 (schneller)'], [10, '10 × 10 (klassisch)']])}
      <label class="lbl">Zeit pro Schuss</label>${seg('slim', [[10, '10 s'], [15, '15 s'], [20, '20 s'], [30, '30 s']])}`;
  }
  return `${topbar(GICON[t] + ' ' + GTITLE[t])}<div class="card">${body}</div>
    <div class="row end"><button class="btn pri big" data-act="gCreate" data-t="${t}">▶ Raum öffnen</button></div>`;
}

async function gCreate(type) {
  try {
    await DB.init();
    let code = null;
    for (let k = 0; k < 10 && !code; k++) {
      const c = String(100000 + Math.floor(Math.random() * 900000));
      if (!(await DB.get('rooms/' + c + '/owner'))) code = c;
    }
    if (!code) throw new Error('Kein freier Code gefunden');
    const s = gSet();
    const cfg = type === 'buzz' ? gBzCfg(s) : type === 'tq' ? tqCfg(s) : type === 'wheel' ? { lvl: s.wlvl, rn: s.wrn, lim: s.wlim, keep: !!s.wkeep } : type === 'draw' ? { lvl: s.lvl, lim: s.lim, dg: s.dg } : { size: s.size, lim: s.slim, ships: s.size === 10 ? [5, 4, 3, 3, 2] : [4, 3, 3, 2, 2] };
    stopHost();
    H = { code, game: type, title: GTITLE[type], cfg, mode: type === 'ships' ? 'all' : type === 'tq' ? 'tq' : 'ffa', tm: {}, phase: 'lobby', players: {}, answers: {}, names: {}, sc: {}, d: {}, tsc: [0, 0], used: [], created: Date.now() };
    await DB.set('rooms/' + code, { owner: DB.uid, type, title: H.title, created: DB.TS, updated: DB.TS, pub: gBasePub({ phase: 'lobby' }) });
    saveHost();
    hostOpen();
  } catch (e) { toast(errMsg(e)); }
}
function gBasePub(extra) {
  return Object.assign({ game: H.game, title: H.title, theme: myTheme(), mode: H.mode, tm: H.mode === 'team' || H.game === 'tq' ? H.tm : null, nm: H.game === 'tq' ? tqNm() : null }, extra);
}
async function gPub(obj) {
  try { await DB.update('rooms/' + H.code + '/pub', obj); } catch (e) { toast(errMsg(e)); }
}
/* Startzeit vom Server holen (für Zeitlimits) */
async function gStartTime() {
  try { H.start = (await DB.get('rooms/' + H.code + '/pub/start')) || DB.now(); } catch (e) { H.start = DB.now(); }
  saveHost();
}

/* Host: Abonnements nach Öffnen/Fortsetzen */
function gHostOpen() {
  if (H.game === 'buzz') gBzHostOpen();
  else if (H.game === 'tq') tqHostOpen();
  else if (H.game === 'wheel') gWHostOpen();
  else if (H.game === 'draw') {
    hostOff.push(DB.on('draw/' + H.code + '/s', v => { if (!H) return; H._st = v || {}; gRedraw(); }));
    hostOff.push(DB.on('draw/' + H.code + '/pick', v => { if (H && H.phase === 'pick' && typeof v === 'number') gDrawBegin(v); }));
    if (H.phase === 'draw') gSubGuesses();
  } else {
    if (H.phase === 'aim') gSubShots();
    if (H.phase === 'place') gSubFleets();
    if (H.phase === 'hit') gLater(gShotsNext, 2500);
  }
}
function gLater(f, ms) { botTimers.push(setTimeout(() => { if (H) f(); }, ms)); }

/* Host: Spielerliste hat sich geändert */
function gOnPlayers() {
  if (!H || !H.game) return;
  if (H.phase === 'lobby' && H.mode === 'team') {
    const ids = Object.keys(H.players);
    let ch = false;
    for (const u in H.tm) if (!H.players[u]) { delete H.tm[u]; ch = true; }
    ids.forEach(u => {
      if (H.tm[u] == null) { const a = ids.filter(x => H.tm[x] === 0).length, b = ids.filter(x => H.tm[x] === 1).length; H.tm[u] = a <= b ? 0 : 1; ch = true; }
    });
    if (ch) { saveHost(); gPub({ tm: H.tm }); }
  }
  if (H.game === 'draw' && H.phase === 'draw') gDrawCheckDone();
  if (H.game === 'wheel') gWOnPlayers();
  if (H.game === 'buzz') gBzOnPlayers();
  if (H.game === 'tq') tqOnPlayers();
  if (H.game === 'ships' && H.phase === 'aim' && H.mode === 'all') gShotsCheck();
}

/* Host-Ansicht */
function gHost() {
  const top = hostTop();
  if (H.phase === 'lobby') return top + hostInvite(H.title) + gLobby();
  return top + (H.game === 'buzz' ? gHostBuzz() : H.game === 'tq' ? gHostTq() : H.game === 'wheel' ? gHostWheel() : H.game === 'draw' ? gHostDraw() : gHostShips());
}
function gLobby() {
  const ids = Object.keys(H.players);
  const chip = u => `<span class="pchip ${H.players[u].on ? '' : 'off'}">${H.game === 'draw' && H.mode === 'team' ? `<button data-act="gTeamSw" data-u="${esc(u)}" title="Ins andere Team" aria-label="${esc(H.players[u].n)} ins andere Team">⇄</button>` : ''}${lvIco(H.players[u].lv)} ${esc(H.players[u].n)}<button data-act="kick" data-u="${esc(u)}" title="Entfernen" aria-label="${esc(H.players[u].n)} entfernen">✕</button></span>`;
  const bots = DB.local && !SOLO ? '<button class="btn sm" data-act="addBots">+3 Test-Spieler</button>' : '';
  if (H.game === 'buzz') return gBzLobby(ids, chip, bots);
  if (H.game === 'tq') return gTqLobby(ids, chip, bots);
  if (H.game === 'draw') {
    const team = H.mode === 'team';
    const tA = ids.filter(u => H.tm[u] === 0), tB = ids.filter(u => H.tm[u] === 1);
    const ok = team ? tA.length >= 2 && tB.length >= 2 : ids.length >= 2;
    return `<div class="card"><div class="row between"><h2 style="margin:0">Spieler (${ids.length})</h2>${bots}</div>
      <div class="seg" style="margin:10px 0"><button class="${team ? '' : 'on'}" data-act="gMode" data-m="ffa">Jeder gegen jeden</button><button class="${team ? 'on' : ''}" data-act="gMode" data-m="team">2 Teams</button>${team ? '<button data-act="gTeamMix">🔀 Neu mischen</button>' : ''}</div>
      ${team ? `<div class="gteams">${[tA, tB].map((l, i) => `<div class="gteam" style="--tc:${GTEAM[i].c}"><h3>${GTEAM[i].n} (${l.length})</h3><div class="pchips">${l.map(chip).join('') || '<span class="mute">noch leer</span>'}</div></div>`).join('')}</div>
        <p class="hint">Tippe auf ⇄, um jemanden ins andere Team zu schieben. Neue Spieler kommen automatisch ins kleinere Team. Die Teams zeichnen abwechselnd, geraten wird nur im eigenen Team.</p>`
        : `<div class="pchips">${ids.length ? ids.map(chip).join('') : '<span class="mute">Warte auf Spieler …</span>'}</div>`}</div>
      <div class="row end"><button class="btn pri big" data-act="gStart" ${ok ? '' : 'disabled'}>Spiel starten ▶</button></div>
      ${ok ? '' : `<p class="hint" style="text-align:right">${team ? 'Jedes Team braucht mindestens 2 Spieler.' : 'Es braucht mindestens 2 Spieler.'}</p>`}`;
  }
  if (H.game === 'wheel') {
    return `<div class="card"><div class="row between"><h2 style="margin:0">Spieler (${ids.length})</h2>${bots}</div>
      <div class="pchips" style="margin-top:10px">${ids.length ? ids.map(chip).join('') : '<span class="mute">Warte auf Spieler …</span>'}</div>
      <p class="hint">Die Reihenfolge wird beim Start ausgelost. Gut geeignet für 2–8 Spieler.</p></div>
      <div class="row end"><button class="btn pri big" data-act="gStart" ${ids.length ? '' : 'disabled'}>Spiel starten ▶</button></div>`;
  }
  const two = ids.length === 2;
  return `<div class="card"><div class="row between"><h2 style="margin:0">Spieler (${ids.length})</h2>${bots}</div>
    <div class="pchips" style="margin-top:10px">${ids.length ? ids.map(chip).join('') : '<span class="mute">Warte auf Spieler …</span>'}</div></div>
    <div class="row end"><button class="btn big" data-act="gStart" data-m="duel" ${two ? '' : 'disabled'}>⚔️ Duell (2 Spieler) ▶</button><button class="btn pri big" data-act="gStart" data-m="all" ${ids.length ? '' : 'disabled'}>🎯 Alle gegen die Flotte ▶</button></div>
    <p class="hint" style="text-align:right">${two ? 'Ihr seid genau zwei – ihr könnt auch ein Duell spielen.' : 'Das Duell geht nur mit genau 2 Spielern.'}</p>`;
}
function gRestart() {
  H.phase = 'lobby'; H.sc = {}; H.d = {}; H.tsc = [0, 0]; H.r = -1; H.rd = null;
  if (ansOff) { ansOff(); ansOff = null; }
  saveHost();
  if (H.game === 'buzz' || H.game === 'tq') DB.update('', { ['buzz/' + H.code]: null, ['vote/' + H.code]: null }).catch(() => {});
  DB.update('', { ['rooms/' + H.code + '/pub']: gBasePub({ phase: 'lobby' }), ['draw/' + H.code]: null, ['secret/' + H.code]: null, ['guess/' + H.code]: null, ['shot/' + H.code]: null, ['fleet/' + H.code]: null, ['move/' + H.code]: null }).catch(e => toast(errMsg(e)));
  render();
}
async function gEnd() {
  if (ansOff) { ansOff(); ansOff = null; }
  H.phase = 'end'; H.d = {}; saveHost(); logEnd(gBoard());
  const pub = gBasePub({ phase: 'end', board: gBoard(), tsc: H.tsc });
  if (H.game === 'ships') {
    if (H.mode === 'all') { pub.g = H.g; pub.fl = gFleetStr(H.fleet || []); pub.size = H.cfg.size; pub.ships = H.cfg.ships; pub.sunk = H.sunk || []; }
    else Object.assign(pub, gDuelPub(), { win: H.win || null, wn: H.win ? gName(H.win) : null, fl: gDuelFleets() });
  }
  await DB.update('', { ['rooms/' + H.code + '/pub']: pub, ['secret/' + H.code]: null });
  render();
}

/* Knöpfe für die Spielleiter-Leiste (Spielleiter spielt mit) */
function gBarBtns(b) {
  const ids = Object.keys(H.players), out = [];
  if (H.game === 'buzz') out.push(...gBzBar(b));
  else if (H.game === 'tq') out.push(...tqBar(b));
  else if (H.game === 'wheel') {
    if (H.phase === 'lobby') out.push(b('gStart', 'Spiel starten ▶', 1, ids.length ? '' : 'disabled'));
    else if (H.phase === 'turn') out.push(b('gWSkip', 'Runde auflösen', 0, 'data-arm'));
    else if (H.phase === 'solved') out.push(b('gWNextR', H.r + 1 >= H.rn ? 'Endergebnis 🏁' : 'Nächste Runde ▶', 1));
  } else if (H.game === 'draw') {
    if (H.phase === 'lobby') {
      const team = H.mode === 'team';
      const ok = team ? ids.filter(u => H.tm[u] === 0).length >= 2 && ids.filter(u => H.tm[u] === 1).length >= 2 : ids.length >= 2;
      out.push(b('gStart', 'Spiel starten ▶', 1, ok ? '' : 'disabled'));
    } else if (H.phase === 'pick' || H.phase === 'draw') out.push(b('gSkip', 'Runde beenden'));
    else if (H.phase === 'word') out.push(b('gNext', H.r + 1 >= H.rn ? 'Endergebnis 🏁' : 'Nächste Runde ▶', 1));
  } else {
    if (H.phase === 'lobby') {
      if (ids.length === 2) out.push(b('gStart', '⚔️ Duell', 0, 'data-m="duel"'));
      out.push(b('gStart', '🎯 Alle gegen die Flotte', 1, 'data-m="all"' + (ids.length ? '' : ' disabled')));
    } else if (H.phase === 'aim' && H.mode === 'all') out.push(b('gResolve', 'Jetzt auflösen'));
    if (['aim', 'hit', 'place'].includes(H.phase)) out.push(b('gStop', 'Spiel beenden', 0, 'data-arm'));
  }
  if (H.phase === 'end') out.push(b('gAgain', 'Nochmal'), b('hostEnd', 'Raum schließen', 1));
  return out;
}

/* Spieler: Pub-Änderungen */
function gOnPub(old, pub) {
  const p = P;
  if (pub && pub.game && !p.gsub) {
    p.gsub = true;
    if (pub.game === 'draw') {
      p.off.push(DB.on('draw/' + p.code + '/s', v => { if (P !== p) return; p.gst = v || {}; if (GD.pend && p.gst[GD.pend.k] && p.gst[GD.pend.k].p === GD.pend.s.p) GD.pend = null; gRedraw(); }));
      p.off.push(DB.on('secret/' + p.code + '/' + DB.uid, v => { if (P !== p) return; const had = JSON.stringify(p.gsec); p.gsec = v; if (had !== JSON.stringify(v) && p.pub && p.pub.drawer === DB.uid) rerenderPlay(); }));
    } else if (pub.game === 'buzz' || pub.game === 'tq') {
      p.off.push(DB.on('secret/' + p.code + '/' + DB.uid, v => { if (P !== p) return; p.gsec = v; rerenderPlay(); }));
    } else {
      p.off.push(DB.on('fleet/' + p.code + '/' + DB.uid, v => { if (P !== p) return; const had = p.gfl; p.gfl = v; if (had !== v) rerenderPlay(); }));
    }
  }
  if (pub && old && pub.sk !== old.sk) { p.gsel = null; }
  if (pub && pub.phase === 'lobby') { p.gpl = null; p.gsh = null; }
  // Während des Zeichnens nur Teile neu zeichnen (Leinwand und Eingabefeld bleiben)
  const gotMe = x => !!(x && (x.got || []).some(g => g.u === DB.uid));
  if (VIEW === 'play' && old && pub && pub.game === 'draw' && old.phase === pub.phase && old.r === pub.r && pub.phase === 'draw' && gotMe(old) === gotMe(pub) && old.theme === pub.theme && document.querySelector('[data-soft]')) {
    gSoft(gSoftParts(pub, false));
    return;
  }
  rerenderPlay();
  if (pub && old && pub.phase !== old.phase && navigator.vibrate) { try { navigator.vibrate(60); } catch (e) {} }
  if (pub && old && pub.game === 'ships' && pub.mode === 'duel' && pub.phase === 'aim' && pub.turn === DB.uid && old.turn !== DB.uid && navigator.vibrate) { try { navigator.vibrate([60, 60, 60]); } catch (e) {} }
}
function gSoft(parts) {
  document.querySelectorAll('[data-soft]').forEach(el => { const h = parts[el.dataset.soft]; if (h != null && el.innerHTML !== h) el.innerHTML = h; });
}
function gPlay(pub) {
  if (pub.phase === 'lobby') {
    const t = pub.mode === 'team' && pub.tm ? pub.tm[DB.uid] : null;
    return `<div class="card center"><p class="mute">${GICON[pub.game] || ''} ${esc(pub.title || '')}</p>
      <h1>Du bist dabei, ${esc(P.name)}! 🎉</h1>
      ${t != null ? `<p style="font-size:1.2rem">Du bist in ${gTeamTag(t)}</p>` : ''}${pub.game === 'tq' && pub.tm && pub.tm[DB.uid] != null ? `<p style="font-size:1.2rem">Dein Team: ${tqTag(pub, pub.tm[DB.uid])}</p>` : ''}
      <p>Warte, bis der Spielleiter startet …</p>
      <p class="mute"><span id="pcount">${P.nPlayers}</span> Spieler im Raum</p><p><span class="spin"></span></p></div>`;
  }
  return pub.game === 'buzz' ? gPlayBuzz(pub) : pub.game === 'tq' ? gPlayTq(pub) : pub.game === 'wheel' ? gPlayWheel(pub) : pub.game === 'draw' ? gPlayDraw(pub) : gPlayShips(pub);
}

/* =========================================================
   MONTAGSMALER
   ========================================================= */
const GWORDS = {
  k: ['Haus', 'Baum', 'Sonne', 'Katze', 'Hund', 'Auto', 'Ball', 'Blume', 'Fisch', 'Apfel', 'Banane', 'Mond', 'Stern', 'Herz', 'Schiff', 'Zug', 'Flugzeug/Flieger', 'Vogel', 'Schmetterling', 'Schnecke', 'Maus', 'Elefant', 'Giraffe', 'Schlange', 'Eis', 'Kuchen/Torte', 'Brille', 'Hut', 'Schuh', 'Regenschirm/Schirm', 'Wolke', 'Regenbogen', 'Schneemann', 'Tannenbaum/Weihnachtsbaum', 'Geschenk', 'Kerze', 'Ei', 'Erdbeere', 'Kirsche', 'Pilz', 'Fahrrad/Rad', 'Rakete', 'Krone', 'Schlüssel', 'Tür', 'Bett', 'Stuhl', 'Tisch', 'Lampe', 'Uhr', 'Buch', 'Stift', 'Schere', 'Löffel', 'Tasse', 'Flasche', 'Hase', 'Ente', 'Kuh', 'Schwein', 'Pferd', 'Biene', 'Spinne', 'Igel', 'Frosch', 'Drache', 'Bagger', 'Traktor', 'Luftballon/Ballon', 'Zahn', 'Hand', 'Auge', 'Nase', 'Burg/Schloss', 'Leiter', 'Gitarre', 'Trommel', 'Pizza', 'Brot', 'Boot',
    'Affe', 'Löwe', 'Tiger', 'Bär', 'Zebra', 'Nashorn/Rhinozeros', 'Schaf', 'Ziege', 'Esel', 'Huhn', 'Hahn', 'Küken', 'Fuchs', 'Wolf', 'Eichhörnchen', 'Marienkäfer', 'Raupe', 'Käfer', 'Ameise', 'Fliege', 'Delfin', 'Krebs/Krabbe', 'Schwan', 'Storch', 'Teddybär/Teddy', 'Puppe', 'Roller', 'Bus', 'Lastwagen/Lkw', 'Motorrad', 'Schlitten', 'Turm', 'Zaun', 'Garten', 'Brunnen', 'Rose', 'Tulpe', 'Sonnenblume', 'Blatt', 'Gras', 'Berg', 'See/Teich', 'Regen', 'Blitz', 'Schnee', 'Feuer', 'Birne', 'Orange/Apfelsine', 'Gurke', 'Tomate', 'Kartoffel', 'Mais', 'Käse', 'Wurst', 'Nudeln/Spaghetti', 'Suppe', 'Keks/Plätzchen', 'Bonbon', 'Lutscher/Lolli', 'Schokolade', 'Milch', 'Saft', 'Teller', 'Gabel', 'Messer', 'Topf', 'Pfanne', 'Eimer', 'Schaufel', 'Besen', 'Kissen', 'Decke', 'Schrank', 'Fenster', 'Spiegel', 'Telefon', 'Tasche', 'Mütze', 'Schal', 'Handschuh', 'Socke', 'Hose', 'Kleid', 'T-Shirt', 'Jacke', 'Stiefel', 'Ring', 'Kette', 'Fuß', 'Ohr', 'Mund', 'Bauch', 'Haare', 'Finger', 'König', 'Prinzessin', 'Clown', 'Baby', 'Engel', 'Nikolaus', 'Osterei', 'Laterne', 'Drachen', 'Würfel', 'Flöte', 'Klavier', 'Glocke', 'Fahne/Flagge', 'Seil', 'Schwimmbad', 'Pflaster'],
  l: ['Leuchtturm', 'Schneeflocke', 'Kaktus', 'Palme', 'Insel', 'Vulkan', 'Brücke', 'Zelt', 'Lagerfeuer', 'Pinguin', 'Krokodil', 'Hai', 'Wal', 'Krake/Oktopus', 'Eule', 'Papagei', 'Känguru', 'Kamel', 'Schildkröte', 'Seestern', 'Roboter', 'Ritter', 'Pirat', 'Hexe', 'Gespenst/Geist', 'Zauberer', 'Einhorn', 'Meerjungfrau', 'Feuerwehrauto', 'Polizeiauto', 'Hubschrauber', 'U-Boot', 'Heißluftballon', 'Achterbahn', 'Riesenrad', 'Rutsche', 'Schaukel', 'Trampolin', 'Fußball', 'Skateboard', 'Angel', 'Hammer', 'Säge', 'Glühbirne', 'Handy/Smartphone', 'Fernseher/TV', 'Computer/Laptop', 'Kamera', 'Kopfhörer', 'Mikrofon', 'Zahnbürste', 'Badewanne', 'Dusche', 'Toilette/Klo', 'Sofa/Couch', 'Kühlschrank', 'Waschmaschine', 'Staubsauger', 'Koffer', 'Rucksack', 'Briefkasten', 'Ampel', 'Kirche', 'Pyramide', 'Popcorn', 'Hamburger/Burger', 'Pommes', 'Brezel', 'Spiegelei', 'Ananas', 'Wassermelone/Melone', 'Karotte/Möhre', 'Zitrone', 'Weintrauben/Trauben', 'Muschel', 'Schatztruhe', 'Kompass', 'Lupe', 'Anker', 'Sanduhr',
    'Libelle', 'Biber', 'Dachs', 'Waschbär', 'Nilpferd', 'Gorilla', 'Koala', 'Panda', 'Faultier', 'Strauß', 'Flamingo', 'Pfau', 'Specht', 'Adler', 'Qualle', 'Seepferdchen', 'Robbe/Seehund', 'Wildschwein', 'Reh', 'Hirsch', 'Hamster', 'Hufeisen', 'Sattel', 'Reiter', 'Cowboy', 'Indianerzelt/Tipi', 'Prinz', 'Polizist', 'Feuerwehrmann', 'Koch', 'Arzt/Doktor', 'Bauer', 'Gärtner', 'Fischer', 'Maler', 'Müllauto', 'Krankenwagen/Rettungswagen', 'Taxi', 'Straßenbahn', 'Wohnmobil', 'Segelboot', 'Floß', 'Kanu/Paddelboot', 'Rennauto/Rennwagen', 'Bahnhof', 'Flughafen', 'Tankstelle', 'Zebrastreifen', 'Tunnel', 'Hochhaus', 'Windmühle', 'Scheune', 'Zirkuszelt', 'Schwimmbecken/Pool', 'Spielplatz', 'Sandkasten', 'Wippe', 'Klettergerüst', 'Tor/Fußballtor', 'Tennisschläger/Schläger', 'Basketball', 'Schlittschuh', 'Ski/Skier', 'Pokal', 'Medaille', 'Inliner/Inlineskates', 'Schwimmring', 'Taucherbrille', 'Schnorchel', 'Sonnenschirm', 'Sonnenbrille', 'Badehose', 'Krawatte', 'Gürtel', 'Knopf', 'Reißverschluss', 'Nadel', 'Bügeleisen', 'Föhn/Haartrockner', 'Kamm', 'Bürste', 'Seife', 'Handtuch', 'Klopapier/Toilettenpapier', 'Mülleimer', 'Wecker', 'Radio', 'Taschenlampe', 'Steckdose', 'Batterie', 'Schraube', 'Schraubenzieher/Schraubendreher', 'Zange', 'Bohrmaschine', 'Pinsel', 'Radiergummi', 'Lineal', 'Tafel', 'Schulranzen/Ranzen', 'Globus', 'Zeitung', 'Brief', 'Kalender', 'Landkarte', 'Schach', 'Puzzle', 'Fernglas', 'Ufo', 'Planet', 'Komet', 'Blumentopf', 'Gießkanne', 'Rasenmäher', 'Vogelhaus', 'Nest', 'Hundehütte', 'Aquarium', 'Eiswürfel', 'Eiszapfen', 'Donut', 'Waffel', 'Pfannkuchen', 'Sandwich', 'Hotdog', 'Toast', 'Müsli', 'Kürbis', 'Brokkoli', 'Zwiebel', 'Paprika', 'Radieschen', 'Pfirsich', 'Himbeere', 'Kokosnuss', 'Nuss', 'Salzstreuer', 'Teekanne', 'Strohhalm', 'Korb', 'Fass', 'Knochen', 'Skelett', 'Totenkopf', 'Vampir', 'Mumie', 'Zauberstab', 'Zauberhut', 'Thron'],
  s: ['Fallschirm', 'Taucher', 'Astronaut', 'Feuerwerk', 'Gewitter', 'Tornado', 'Wasserfall', 'Dinosaurier/Dino', 'Fledermaus', 'Chamäleon', 'Vogelscheuche', 'Schornsteinfeger', 'Zahnarzt', 'Friseur', 'Bäcker', 'Schiedsrichter', 'Torwart', 'Elfmeter', 'Teleskop/Fernrohr', 'Mikroskop', 'Magnet', 'Windrad', 'Staudamm', 'Rolltreppe', 'Aufzug/Fahrstuhl', 'Einkaufswagen', 'Geldautomat', 'Briefmarke', 'Gartenzwerg', 'Hängematte', 'Liegestuhl', 'Sandburg', 'Schneeballschlacht', 'Seifenblase', 'Zirkus', 'Jongleur', 'Schatzkarte', 'Flaschenpost', 'Stau', 'Baustelle', 'Kran', 'Gabelstapler', 'Mähdrescher', 'Vogelnest', 'Spinnennetz', 'Bienenstock', 'Ameisenhaufen', 'Maulwurf', 'Wackelzahn', 'Muskelkater', 'Gänsehaut', 'Ohrwurm', 'Heimweh', 'Rückenwind', 'Geisterbahn', 'Kopfsprung', 'Purzelbaum', 'Handstand', 'Schlafwandler', 'Weihnachtsmann', 'Osterhase', 'Adventskranz', 'Zuckerwatte', 'Fondue', 'Döner', 'Regenwurm', 'Eisberg', 'Iglu', 'Kassette', 'Wetterhahn', 'Hochzeit', 'Geburtstagstorte', 'Picknick', 'Sonnenbrand', 'Schneckenhaus', 'Fußabdruck', 'Glücksklee/Kleeblatt', 'Kuckucksuhr', 'Bergsteiger', 'Kaffeemaschine',
    'Fernbedienung', 'Klebeband', 'Reißzwecke', 'Korkenzieher', 'Nussknacker', 'Mausefalle', 'Wäscheleine', 'Wäscheklammer', 'Bügelbrett', 'Dachrinne', 'Schornstein', 'Fußmatte', 'Türklingel', 'Vorhängeschloss', 'Tresor', 'Sparschwein', 'Kontrabass', 'Dudelsack', 'Akkordeon', 'Dirigent', 'Orchester', 'Schlagzeug', 'Bauchredner', 'Seiltänzer', 'Feuerspucker', 'Akrobat', 'Bogenschütze', 'Fechter', 'Gewichtheber', 'Hürdenlauf', 'Staffellauf', 'Stabhochsprung', 'Eishockey', 'Marathon', 'Freistoß', 'Eckball', 'Rote Karte', 'Siegerehrung', 'Bungee-Jumping/Bungeesprung', 'Wellenreiter/Surfer', 'Rodelbahn', 'Skilift', 'Gipfelkreuz', 'Wegweiser', 'Wanderer', 'Kreuzfahrtschiff', 'Zugspitze', 'Eiffelturm', 'Freiheitsstatue', 'Brandenburger Tor', 'Burggraben/Wassergraben', 'Ritterrüstung', 'Schwertkampf', 'Kanone', 'Galgenmännchen', 'Höhlenmalerei', 'Mammut', 'Pharao', 'Sphinx', 'Oase', 'Fata Morgana', 'Kamelkarawane', 'Safari', 'Dschungel', 'Regenwald', 'Überschwemmung', 'Erdbeben', 'Lawine', 'Nordlicht/Polarlicht', 'Sonnenfinsternis', 'Sonnenuntergang', 'Sternschnuppe', 'Satellit', 'Raumstation', 'Marsmensch/Alien', 'Zeitmaschine', 'Spiegelbild', 'Schatten', 'Traum', 'Albtraum', 'Schluckauf', 'Niesen', 'Schnarchen/Schnarcher', 'Zahnlücke', 'Gipsbein', 'Spritze', 'Röntgenbild', 'Verband', 'Rollstuhl', 'Kinderwagen', 'Babysitter', 'Einschulung', 'Zeugnis', 'Hausaufgaben', 'Klassenfahrt', 'Führerschein', 'Polizeikontrolle', 'Einbrecher', 'Gefängnis', 'Detektiv', 'Fingerabdruck', 'Richter', 'Schneider', 'Optiker', 'Imker', 'Förster', 'Müllabfuhr', 'Kellner', 'Kassiererin/Kassierer', 'Flohmarkt', 'Lottoschein/Lotto', 'Heiratsantrag', 'Brautstrauß', 'Flitterwochen', 'Zwillinge', 'Großfamilie', 'Stammbaum', 'Umzug', 'Frühjahrsputz', 'Kompost/Komposthaufen', 'Gewächshaus', 'Weinberg', 'Ernte', 'Kartoffelpuffer/Reibekuchen', 'Spaghettieis', 'Käsefondue', 'Currywurst', 'Sushi', 'Grillparty', 'Popcornmaschine', 'Ohrenschützer', 'Schneepflug', 'Eisfischen', 'Fasching/Karneval', 'Halloween', 'Silvester', 'Luftschlange', 'Wunderkerze', 'Knallbonbon', 'Überraschungsei', 'Löwenzahn', 'Pusteblume', 'Fliegenfalle', 'Glühwürmchen', 'Seeigel', 'Einsiedlerkrebs', 'Tausendfüßler', 'Stinktier', 'Ameisenbär', 'Papierflieger', 'Karussell', 'Kettenkarussell', 'Autoscooter', 'Losbude', 'Hufschmied', 'Schachmatt', 'Kartenhaus', 'Domino', 'Tauziehen', 'Eselsbrücke', 'Bücherwurm', 'Angsthase', 'Faulpelz', 'Wasserratte', 'Leseratte', 'Pechvogel', 'Glückspilz', 'Dickkopf', 'Naschkatze']
};
const GPEN = ['#1c1b29', '#e5484d', '#f08c00', '#f5c542', '#2f9e5f', '#3e63dd', '#8e4ec6', '#8b5a2b', '#ff8fb1', '#9aa3ad'];
const GWID = [5, 12, 28];
const GD = { c: '#1c1b29', w: 12, er: false, cur: null, key: null, pid: null, timer: null, pend: null };

function gNorm(s) {
  return String(s || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]/g, '');
}
function gLev(a, b) {
  if (a === b) return 0;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
/* 2 = richtig, 1 = knapp daneben, 0 = falsch */
function gMatch(guess, word) {
  const g = gNorm(guess); if (!g) return 0;
  let best = 0;
  for (const alt of String(word).split('/')) {
    const w = gNorm(alt); if (!w) continue;
    const d = gLev(g, w);
    const tol = w.length >= 9 ? 2 : w.length >= 5 ? 1 : 0;
    if (d <= tol) return 2;
    if (d <= tol + 2 && w.length >= 4) best = 1;
  }
  return best;
}
const gShow = w => String(w || '').split('/')[0];
const gIsLetter = ch => /[A-Za-zÄÖÜäöüß]/.test(ch);
function gHint(word, rev) {
  return [...gShow(word)].map((ch, i) => gIsLetter(ch) ? (rev.includes(i) ? ch.toUpperCase() : '_') : ch).join('');
}
const gHintHtml = h => `<div class="ghint">${[...(h || '')].map(c => c === ' ' ? '<i class="sp"></i>' : c === '_' ? '<span>&nbsp;</span>' : `<span>${esc(c)}</span>`).join('')}</div><div class="mute small center">${[...(h || '')].filter(gIsLetter).length + [...(h || '')].filter(c => c === '_').length} Buchstaben</div>`;
function gPickWords(u) {
  let lv = H.cfg.lvl;
  if (lv === 'each') lv = ({ k: 'k', l: 'l', m: 'ls', s: 's' })[lvOf(u)] || 'l';
  let pool = lv === 'mix' ? [...GWORDS.k, ...GWORDS.l, ...GWORDS.s] : lv === 'ls' ? [...GWORDS.l, ...GWORDS.s] : GWORDS[lv] || GWORDS.l;
  // Gedächtnis über alle Spiele auf diesem Gerät: erst nie gespielte, dann nie/lange nicht angebotene, zuletzt die am längsten zurückliegenden Begriffe
  const played = lsGet('mygame-words', []), shown = lsGet('mygame-words-shown', []);
  const pick = shuffle(pool).map(w => ({ w, p: Math.max(played.lastIndexOf(w), H.used.includes(w) ? played.length : -1), s: shown.lastIndexOf(w) }))
    .sort((a, b) => a.p - b.p || a.s - b.s).slice(0, 3).map(x => x.w);
  lsSet('mygame-words-shown', shown.filter(w => !pick.includes(w)).concat(pick).slice(-2000));
  return shuffle(pick);
}
function gDrawerOf(r) {
  if (H.mode === 'team') {
    const t = r % 2, arr = t ? H.tB : H.tA;
    return arr.length ? arr[Math.floor(r / 2) % arr.length] : null;
  }
  return H.order.length ? H.order[r % H.order.length] : null;
}
/* Jeder gegen jeden: nächster Zeichner = wer am wenigsten gezeichnet hat (in fester Reihenfolge nach dem letzten).
   Wer gerade offline ist, kommt später dran; wer später beitritt, wird hinten angehängt. */
function gDrawSync() {
  Object.keys(H.players).filter(gOnline).forEach(u => { if (!H.order.includes(u)) H.order.push(u); });
  H.cnt = H.cnt || {};
}
function gDrawLeft() { return H.order.filter(gOnline).reduce((a, u) => a + Math.max(0, H.cfg.dg - (H.cnt[u] || 0)), 0); }
function gDrawPick() {
  const n = H.order.length, last = H.order.indexOf(H.drawer);
  let best = null, bc = Infinity;
  for (let i = 1; i <= n; i++) {
    const u = H.order[(last + i + n) % n], c = H.cnt[u] || 0;
    if (gOnline(u) && c < H.cfg.dg && c < bc) { best = u; bc = c; }
  }
  return best;
}

async function gDrawStart() {
  const ids = Object.keys(H.players).filter(gOnline);
  H.sc = {}; H.d = {}; H.tsc = [0, 0];
  if (H.mode === 'team') {
    H.tA = shuffle(ids.filter(u => H.tm[u] === 0)); H.tB = shuffle(ids.filter(u => H.tm[u] === 1));
    H.rn = 2 * Math.max(H.tA.length, H.tB.length) * H.cfg.dg;
  } else {
    H.order = shuffle(ids); H.cnt = {}; H.drawer = null;
    H.rn = H.order.length * H.cfg.dg;
  }
  await gDrawRound(0);
}
async function gDrawRound(r) {
  if (ansOff) { ansOff(); ansOff = null; }
  let u;
  if (H.mode === 'team') {
    while (r < H.rn && !gOnline(gDrawerOf(r))) r++;
    if (r >= H.rn) return gEnd();
    u = gDrawerOf(r);
  } else {
    gDrawSync();
    u = gDrawPick();
    if (!u) return gEnd();
    H.cnt[u] = (H.cnt[u] || 0) + 1;
    H.rn = r + 1 + gDrawLeft();
  }
  H.r = r; H.phase = 'pick'; H.drawer = u; H.dt = H.mode === 'team' ? (r % 2) : null;
  H.opts = gPickWords(u); H.word = null; H.got = {}; H.feed = []; H.seen = {}; H.rev = []; H.d = {}; H.start = 0; H.hint = '';
  saveHost();
  const pub = gBasePub({ phase: 'pick', r, rn: H.rn, drawer: u, dn: gName(u), dt: H.dt, start: DB.TS, lim: 20, tsc: H.tsc, board: gBoard() });
  try {
    await DB.update('', { ['rooms/' + H.code + '/pub']: pub, ['draw/' + H.code]: null, ['guess/' + H.code]: null, ['secret/' + H.code]: { [u]: { r, o: H.opts } } });
  } catch (e) { toast(errMsg(e)); }
  await gStartTime();
  render();
  if (H.players[u] && H.players[u].bot) gLater(() => { if (H.phase === 'pick' && H.r === r) gDrawBegin(Math.floor(Math.random() * 3)); }, 1200);
}
async function gDrawBegin(i) {
  if (!H || H.phase !== 'pick' || H._busy) return;
  H._busy = true;
  H.word = H.opts[i] || H.opts[0]; H.used.push(H.word);
  lsSet('mygame-words', lsGet('mygame-words', []).filter(w => w !== H.word).concat(H.word).slice(-2000));
  H.phase = 'draw'; H.rev = []; H.hint = gHint(H.word, []);
  saveHost();
  await gPub({ phase: 'draw', rk: String(H.r), pk: H.opts.indexOf(H.word), hint: H.hint, start: DB.TS, lim: H.cfg.lim, got: null, feed: null });
  await gStartTime();
  H._busy = false;
  gSubGuesses();
  render();
  if (DB.local) gBotsDraw();
}
function gSubGuesses() {
  if (ansOff) ansOff();
  const r = H.r;
  ansOff = DB.on('guess/' + H.code + '/' + r, v => { if (H && H.phase === 'draw' && H.r === r) gOnGuesses(v || {}); });
}
function gEligible() {
  return Object.keys(H.players).filter(u => gOnline(u) && u !== H.drawer && (H.mode !== 'team' || H.tm[u] === H.dt));
}
function gOnGuesses(v) {
  const fresh = [];
  for (const u in v) for (const k in v[u]) { if (!H.seen[u + k]) { H.seen[u + k] = 1; fresh.push({ u, k, g: String(v[u][k].g || ''), t: +v[u][k].t || DB.now() }); } }
  if (!fresh.length) return;
  fresh.sort((a, b) => a.t - b.t);
  let ch = false;
  for (const f of fresh) {
    if (f.u === H.drawer || H.got[f.u] != null) continue;
    if (H.mode === 'team' && H.tm[f.u] !== H.dt) continue;
    const m = gMatch(f.g, H.word);
    if (m === 2) H.got[f.u] = Math.max(0, f.t - (H.start || f.t));
    else H.feed.push(m === 1 ? { n: gName(f.u), c: 1 } : { n: gName(f.u), g: f.g.slice(0, 40) });
    ch = true;
  }
  if (!ch) return;
  H.feed = H.feed.slice(-8);
  saveHost();
  gPub({ got: gGotList(), feed: H.feed });
  gHostSoft();
  gDrawCheckDone();
}
function gGotList() { return Object.keys(H.got).sort((a, b) => H.got[a] - H.got[b]).map(u => ({ u, n: gName(u), ms: H.got[u], d: (H.d && H.d[u]) || 0 })); }
function gDrawCheckDone() {
  if (!H || H.phase !== 'draw' || H._ending) return;
  const n = Object.keys(H.got).length;
  if (H.mode === 'team' ? n > 0 : (n > 0 && gEligible().every(u => H.got[u] != null))) { H._ending = true; gLater(() => { H._ending = false; gDrawEnd(); }, 900); }
}
async function gDrawEnd() {
  if (!H || (H.phase !== 'draw' && H.phase !== 'pick')) return;
  if (ansOff) { ansOff(); ansOff = null; }
  const L = H.cfg.lim * 1000, pts = ms => Math.round(1000 - 500 * Math.min(ms, L) / L);
  H.d = {};
  const got = Object.keys(H.got);
  if (H.word && got.length) {
    if (H.mode === 'team') {
      const first = got.sort((a, b) => H.got[a] - H.got[b])[0];
      const p = pts(H.got[first]);
      H.tsc[H.dt] += p; H.d[first] = p;
    } else {
      got.forEach(u => { const p = pts(H.got[u]); H.sc[u] = (H.sc[u] || 0) + p; H.d[u] = p; });
      const E = Math.max(1, gEligible().length, got.length);
      const pd = Math.round(800 * got.length / E);
      H.sc[H.drawer] = (H.sc[H.drawer] || 0) + pd; H.d[H.drawer] = pd;
    }
  }
  H.phase = 'word'; saveHost();
  await gPub({ phase: 'word', word: H.word ? gShow(H.word) : null, got: gGotList(), feed: null, board: gBoard(), tsc: H.tsc, hint: null });
  render();
}
function gDrawNext() {
  if (!H || H.phase !== 'word') return;   // doppeltes Tippen darf keinen Zeichner überspringen
  if (H.mode !== 'team') { gDrawSync(); if (!gDrawPick()) return gEnd(); return gDrawRound(H.r + 1); }
  if (H.r + 1 >= H.rn) gEnd(); else gDrawRound(H.r + 1);
}

/* Hinweis-Buchstaben aufdecken (nach 50 % und 75 % der Zeit) */
function gHintTick() {
  if (!H.start || !H.word) return;
  const f = (DB.now() - H.start) / (H.cfg.lim * 1000);
  const want = f >= 0.75 ? 2 : f >= 0.5 ? 1 : 0;
  const letters = [...gShow(H.word)].map((c, i) => gIsLetter(c) ? i : -1).filter(i => i >= 0);
  if (letters.length < 4 || H.rev.length >= want) return;
  const free = letters.filter(i => !H.rev.includes(i));
  H.rev.push(free[Math.floor(Math.random() * free.length)]);
  H.hint = gHint(H.word, H.rev); saveHost();
  gPub({ hint: H.hint });
  gHostSoft();
}

/* Gemeinsame Bausteine für die Anzeige */
function gGotHtml(got, withPts) {
  if (!got || !got.length) return '<p class="mute">Noch niemand.</p>';
  return `<ul class="gfeed">${got.map(g => `<li class="ok">✓ ${esc(g.n)} <span class="mute small">${fmtS(g.ms)}</span>${withPts && g.d ? ` <b>+${g.d}</b>` : ''}</li>`).join('')}</ul>`;
}
function gFeedHtml(feed) {
  if (!feed || !feed.length) return '<p class="mute small">Hier erscheinen die falschen Tipps.</p>';
  return `<ul class="gfeed">${feed.slice().reverse().map(f => f.c ? `<li class="close">🔥 ${esc(f.n)} ist ganz knapp dran!</li>` : `<li><b>${esc(f.n)}:</b> ${esc(f.g)}</li>`).join('')}</ul>`;
}
function gSoftParts(pub, host) {
  return { hint: gHintHtml(pub.hint), got: gGotHtml(pub.got, false), feed: gFeedHtml(pub.feed) };
}
function gHostSoft() {
  if (VIEW !== 'host' || !H) return;
  if (document.querySelector('[data-soft]')) gSoft({ hint: gHintHtml(H.hint), got: gGotHtml(gGotList(), false), feed: gFeedHtml(H.feed) });
  else render();
}
function gRoundHead(r, rn, dt, end, lim) {
  return `<div class="row between"><span class="row"><span class="badge">Runde ${r + 1} / ${rn}</span>${gTeamTag(dt)}</span>${end ? `<span class="cd" data-end="${end}" data-lim="${lim}"></span>` : ''}</div>`;
}
const gPadHtml = pen => `<div class="gpadw ${pen ? 'pen' : ''} ${VIEW === 'host' ? 'hostpad' : ''}"><canvas id="gCanvas" class="gpad" ${pen ? 'data-pen="1"' : ''}></canvas>${pen ? '<div class="gpadbtn"><button data-act="gUndo" aria-label="Letzten Strich zurücknehmen" title="Zurück">↶</button><button class="del" data-act="gClear" aria-label="Alles löschen" title="Alles löschen">🗑</button></div>' : ''}</div>`;

/* Host-Ansicht Montagsmaler */
function gHostDraw() {
  const team = H.mode === 'team';
  const scoreCard = team ? `<div class="card">${gTeamScore(H.tsc)}</div>` : `<div class="card"><h3 style="margin-top:0">Punktestand</h3>${boardList(gBoard(), 10)}</div>`;
  if (H.phase === 'pick') {
    return `<div class="card">${gRoundHead(H.r, H.rn, H.dt)}<div class="center" style="padding:30px 0"><h2>✏️ ${esc(gName(H.drawer))} sucht sich ein Wort aus …</h2><span class="spin"></span></div>
      <div class="row end"><button class="btn sm" data-act="gSkip">Überspringen</button></div></div>${scoreCard}`;
  }
  if (H.phase === 'draw') {
    const end = H.start ? H.start + H.cfg.lim * 1000 : 0;
    return `<div class="card">${gRoundHead(H.r, H.rn, H.dt, end, H.cfg.lim)}<p style="margin:6px 0 0">✏️ Es zeichnet: <b>${esc(gName(H.drawer))}</b>${team ? ` · es rät ${GTEAM[H.dt].n}` : ''}</p></div>
      <div class="hostdraw"><div>${gPadHtml(false)}</div>
      <div><div class="card" data-soft="hint">${gHintHtml(H.hint)}</div>
        <div class="card"><h3 style="margin-top:0">Erraten</h3><div data-soft="got">${gGotHtml(gGotList())}</div></div>
        <div class="card"><h3 style="margin-top:0">Tipps</h3><div data-soft="feed">${gFeedHtml(H.feed)}</div></div>
        <div class="row end"><button class="btn" data-act="gSkip">Runde beenden</button></div></div></div>`;
  }
  if (H.phase === 'word') {
    const last = H.r + 1 >= H.rn;
    return `<div class="card center">${gRoundHead(H.r, H.rn, H.dt)}<p class="mute" style="margin-top:10px">Das Wort war</p><div class="gword">${esc(H.word ? gShow(H.word) : '– übersprungen –')}</div>
      <p>${Object.keys(H.got).length ? `${team ? `Punkte für ${GTEAM[H.dt].n}!` : ''}` : 'Niemand hat es erraten.'}</p></div>
      <div class="hostdraw"><div>${gPadHtml(false)}</div><div><div class="card"><h3 style="margin-top:0">Erraten</h3>${gGotHtml(gGotList(), true)}${!team && H.d[H.drawer] ? `<p>✏️ ${esc(gName(H.drawer))} (Zeichner): <b>+${H.d[H.drawer]}</b></p>` : ''}</div>${scoreCard}</div></div>
      <div class="row end"><button class="btn bad" data-act="gStop" data-arm>Spiel beenden</button><button class="btn pri big" data-act="gNext">${last ? 'Endergebnis 🏁' : 'Nächste Runde ▶'}</button></div>`;
  }
  if (H.phase === 'end') return gHostEnd();
  return '<div class="card">?</div>';
}
function gHostEnd() {
  const btns = `<div class="card row"><div class="grow"></div><button class="btn" data-act="gAgain">Nochmal spielen</button><button class="btn pri" data-act="hostEnd">Fertig – Raum schließen</button></div>`;
  if (H.game === 'draw' && H.mode === 'team') {
    const [a, b] = H.tsc, w = a === b ? null : (a > b ? 0 : 1);
    return `<div class="card center"><h1>🏁 Endergebnis – Montagsmaler</h1><div class="gword" style="color:${w == null ? 'var(--pri)' : GTEAM[w].c}">${w == null ? 'Unentschieden!' : '🏆 ' + GTEAM[w].n + ' gewinnt!'}</div>${gTeamScore(H.tsc)}</div>${btns}`;
  }
  const list = gBoard();
  let extra = '';
  if (H.game === 'ships' && H.mode === 'all') extra = `<div class="card"><h3 style="margin-top:0">Die Flotte</h3>${gGrid({ n: H.cfg.size, g: H.g, reveal: gCellSet(H.fleet) })}</div>`;
  if (H.game === 'ships' && H.mode === 'duel') {
    return `<div class="card center"><h1>🏁 ${H.win ? '🏆 ' + esc(gName(H.win)) + ' gewinnt!' : 'Spiel beendet'}</h1></div>${gDuelGrids(gDuelPub(), gDuelFleets(), null, true)}${btns}`;
  }
  return `<div class="card center"><h1>🏁 Endergebnis – ${esc(H.title)}</h1>${podium(list)}</div>
    <div class="card"><table class="res"><tr><th>Platz</th><th>Name</th><th class="n">Punkte</th></tr>${list.map(t => `<tr><td>${t.r}.</td><td>${esc(t.n)}</td><td class="n"><b>${t.p}</b></td></tr>`).join('')}</table></div>${extra}${btns}`;
}

/* Spieler-Ansicht Montagsmaler */
function gPlayDraw(pub) {
  const me = DB.uid, isDr = pub.drawer === me, team = pub.mode === 'team';
  const myT = team && pub.tm ? pub.tm[me] : null;
  const canGuess = !isDr && (!team || myT === pub.dt);
  const got = (pub.got || []).some(g => g.u === me);
  const head = gRoundHead(pub.r, pub.rn, pub.dt, pub.phase === 'draw' && pub.start ? pub.start + pub.lim * 1000 : 0, pub.lim);
  if (pub.phase === 'pick') {
    if (isDr) {
      const sec = P.gsec && P.gsec.r === pub.r ? P.gsec : null;
      return `<div class="card">${head}<h2 class="center">Du bist dran! ✏️ Such dir ein Wort aus:</h2>
        ${sec ? `<div class="gopts">${sec.o.map((w, i) => `<button class="btn big full" data-act="gPick" data-i="${i}">${esc(gShow(w))}</button>`).join('')}</div>` : '<p class="center"><span class="spin"></span></p>'}
        <p class="hint center">Nur du siehst das Wort. Danach zeichnest du es – ohne Buchstaben und Zahlen!</p></div>`;
    }
    return `<div class="card center">${head}<h2 style="margin-top:20px">✏️ ${esc(pub.dn)} sucht sich ein Wort aus …</h2>
      ${team ? `<p>${canGuess ? 'Dein Team ist dran – gleich raten!' : `Jetzt ist ${GTEAM[pub.dt].n} dran. Ihr schaut zu.`}</p>` : ''}<p><span class="spin"></span></p></div>`;
  }
  if (pub.phase === 'draw') {
    if (isDr) {
      const sec = P.gsec && P.gsec.r === pub.r ? P.gsec : null;
      const w = sec && pub.pk != null ? gShow(sec.o[pub.pk]) : '…';
      return `<div class="card">${head}<p class="center" style="margin:6px 0 0">Zeichne:</p><div class="gword">${esc(w)}</div>
        ${gPadHtml(true)}${gTools()}<h3>Erraten</h3><div data-soft="got">${gGotHtml(pub.got)}</div></div>`;
    }
    let inp;
    if (got) inp = `<div class="big-ok center">✓ Richtig erraten!</div>`;
    else if (canGuess) inp = `<div class="row" style="margin-top:8px"><input id="gGuess" class="grow" style="flex:1 1 160px;font-size:1.2rem" maxlength="40" autocomplete="off" autocapitalize="sentences" placeholder="Dein Tipp …"><button class="btn pri big" data-act="gGuess">Raten</button></div>`;
    else inp = `<p class="center mute">${GTEAM[pub.dt].n} rät gerade – ihr seid gleich wieder dran.</p>`;
    return `<div class="card">${head}<p class="mute small" style="margin:4px 0">✏️ ${esc(pub.dn)} zeichnet</p><div data-soft="hint">${gHintHtml(pub.hint)}</div>${gPadHtml(false)}${inp}</div>
      <div class="card"><div data-soft="feed">${gFeedHtml(pub.feed)}</div><div data-soft="got" hidden></div></div>`;
  }
  const board = Array.isArray(pub.board) ? pub.board : [];
  const mine = board.find(b => b.u === me);
  if (pub.phase === 'word') {
    let msg;
    if (isDr) msg = team ? ((pub.got || []).length ? '<div class="big-ok">Dein Team hat es erraten! 🎉</div>' : '<div class="big-bad">Leider nicht erraten</div>') : `<div class="big-ok">${mine && mine.d ? '+' + mine.d + ' für dein Bild!' : 'Diesmal keine Punkte'}</div>`;
    else if (got) { const g = pub.got.find(x => x.u === me); msg = `<div class="big-ok">Richtig! ${team ? '' : '+' + ((mine && mine.d) || 0)}</div><p class="mute">Deine Zeit: ${fmtS(g.ms)}</p>`; }
    else if (canGuess) msg = '<div class="big-bad">Nicht erraten</div>';
    else msg = '';
    return `<div class="card center">${head}<p class="mute" style="margin-top:8px">Das Wort war</p><div class="gword">${esc(pub.word || '– übersprungen –')}</div>${msg}</div>
      <div class="card">${team ? gTeamScore(pub.tsc, myT) : `<h2 class="center" style="margin-top:0">Zwischenstand</h2>${mine ? `<p class="center">Platz <b>${mine.r}</b> von ${board.length} · <b>${mine.p}</b> Punkte</p>` : ''}${boardList(board, 5, me)}`}</div>`;
  }
  if (pub.phase === 'end') {
    if (team) {
      const [a, b] = pub.tsc || [0, 0], w = a === b ? null : (a > b ? 0 : 1);
      return `<div class="card center"><h1>🏁 Spiel beendet</h1><div class="gword" style="color:${w == null ? 'var(--pri)' : GTEAM[w].c}">${w == null ? 'Unentschieden!' : (w === myT ? '🏆 Ihr habt gewonnen!' : GTEAM[w].n + ' gewinnt!')}</div>${gTeamScore(pub.tsc, myT)}</div>
        <button class="btn full" data-act="playLeave">Zur Startseite</button>`;
    }
    return gPlayEndBoard(board, mine);
  }
  return '<div class="card">Bitte die Seite neu laden.</div>';
}
function gPlayEndBoard(board, mine) {
  return `<div class="card center"><h1>🏁 Spiel beendet</h1>
    ${mine ? `<div style="font-size:3rem;font-weight:900;color:var(--pri)">${mine.r === 1 ? '🏆 ' : ''}Platz ${mine.r}</div><p style="font-size:1.1rem"><b>${mine.p}</b> Punkte</p>` : ''}
    ${podium(board)}</div><div class="card">${boardList(board, 5, DB.uid)}</div>
    <button class="btn full" data-act="playLeave">Zur Startseite</button>`;
}
function gTools() {
  return `<div class="gtools">${GPEN.map(c => `<button class="pc ${!GD.er && GD.c === c ? 'on' : ''}" style="background:${c}" data-act="gPen" data-c="${c}" aria-label="Farbe"></button>`).join('')}</div>
    <div class="gtools">${GWID.map(w => `<button class="pw ${!GD.er && GD.w === w ? 'on' : ''}" data-act="gWid" data-w="${w}" aria-label="Strichstärke"><i style="width:${Math.max(4, w * .9)}px;height:${Math.max(4, w * .9)}px"></i></button>`).join('')}
    <button class="btn sm ${GD.er ? 'pri' : ''}" data-act="gEraser">🧽 Radierer</button><button class="btn sm" data-act="gUndo">↶ Zurück</button><button class="btn sm bad" data-act="gClear">🗑 Alles löschen</button></div>`;
}

/* Leinwand */
/* nur Striche der aktuellen Runde – verspätete Striche einer alten Runde (schlechter Empfang) werden ignoriert */
function gCurR() { return VIEW === 'host' ? (H ? H.r : null) : (P && P.pub ? P.pub.r : null); }
function gStrokes() {
  const all = VIEW === 'host' ? (H && H._st) || {} : (P && P.gst) || {}, r = gCurR(), out = {};
  for (const k in all) { const s = all[k]; if (s && (s.r == null || s.r === r)) out[k] = s; }
  return out;
}
function gMount() {
  gBzPaint();
  if (typeof gWheelMount === 'function') gWheelMount();
  const cv = document.getElementById('gCanvas'); if (!cv) return;
  const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.max(10, Math.round(r.width * dpr)); cv.height = Math.max(10, Math.round(r.height * dpr));
  gRedraw();
  if (cv.dataset.pen === '1' && !cv._on) { cv._on = 1; gPenEvents(cv); }
}
function gPaint(x, W, Hh, s, pts) {
  if (!pts || pts.length < 2) return;
  x.strokeStyle = x.fillStyle = s.c; x.lineWidth = Math.max(1, s.w / 1000 * W); x.lineCap = 'round'; x.lineJoin = 'round';
  if (pts.length === 2) { x.beginPath(); x.arc(pts[0] / 1000 * W, pts[1] / 1000 * Hh, x.lineWidth / 2, 0, Math.PI * 2); x.fill(); return; }
  x.beginPath(); x.moveTo(pts[0] / 1000 * W, pts[1] / 1000 * Hh);
  for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i] / 1000 * W, pts[i + 1] / 1000 * Hh);
  x.stroke();
}
function gRedraw() {
  const cv = document.getElementById('gCanvas'); if (!cv) return;
  const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height);
  const st = Object.assign({}, gStrokes()), r = gCurR();
  if (GD.pend && GD.pend.s.r !== r) GD.pend = null;
  if (GD.cur && GD.cur.r !== r) { GD.cur = null; GD.key = null; }
  if (GD.pend) st[GD.pend.k] = GD.pend.s;
  if (GD.cur && GD.key) st[GD.key] = null;
  Object.keys(st).sort().forEach(k => { const s = st[k]; if (s && s.p) gPaint(x, cv.width, cv.height, s, s.p.split(',').map(Number)); });
  if (GD.cur) gPaint(x, cv.width, cv.height, GD.cur, GD.cur.pts);
}
function gCanDraw() { return VIEW === 'play' && P && P.pub && P.pub.game === 'draw' && P.pub.phase === 'draw' && P.pub.drawer === DB.uid; }
function gFlush(final) {
  const write = () => {
    if (!GD.cur || !P || !gCanDraw() || GD.cur.r !== P.pub.r) return;
    const s = { c: GD.cur.c, w: GD.cur.w, p: GD.cur.pts.join(','), r: GD.cur.r };
    GD.pend = { k: GD.key, s };
    DB.set('draw/' + P.code + '/s/' + GD.key, s).catch(e => toast(errMsg(e)));
  };
  if (final) { clearTimeout(GD.timer); GD.timer = null; write(); GD.cur = null; GD.key = null; return; }
  if (!GD.timer) GD.timer = setTimeout(() => { GD.timer = null; write(); }, 110);
}
function gPenEvents(cv) {
  const pos = e => { const r = cv.getBoundingClientRect(); return [Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * 1000), Math.round(Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)) * 1000)]; };
  cv.addEventListener('pointerdown', e => {
    if (!gCanDraw()) return;
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    GD.pid = e.pointerId; GD.key = gKey();
    GD.cur = { c: GD.er ? '#ffffff' : GD.c, w: GD.er ? 40 : GD.w, pts: pos(e), r: P.pub.r };
    gRedraw(); gFlush(false);
  });
  cv.addEventListener('pointermove', e => {
    if (!GD.cur || e.pointerId !== GD.pid) return;
    e.preventDefault();
    const [x, y] = pos(e), p = GD.cur.pts, lx = p[p.length - 2], ly = p[p.length - 1];
    if (Math.abs(x - lx) + Math.abs(y - ly) < 5) return;
    p.push(x, y);
    const ctx = cv.getContext('2d'); gPaint(ctx, cv.width, cv.height, GD.cur, [lx, ly, x, y]);
    if (p.length > 900) { const c = GD.cur; gFlush(true); GD.key = gKey(); GD.cur = { c: c.c, w: c.w, pts: [x, y], r: c.r }; }
    gFlush(false);
  });
  const up = e => { if (GD.cur && e.pointerId === GD.pid) gFlush(true); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
}
addEventListener('resize', () => { if (document.getElementById('gCanvas')) gMount(); });

/* Test-Spieler beim Montagsmaler */
function gBotsDraw() {
  const r = H.r, word = H.word;
  const bots = Object.keys(H.players).filter(u => H.players[u].bot);
  if (H.players[H.drawer] && H.players[H.drawer].bot) {
    for (let k = 0; k < 6; k++) gLater(() => {
      if (H.phase !== 'draw' || H.r !== r) return;
      const pts = []; let x = 200 + Math.random() * 600, y = 200 + Math.random() * 600;
      for (let i = 0; i < 12; i++) { x = Math.max(20, Math.min(980, x + (Math.random() - .5) * 160)); y = Math.max(20, Math.min(980, y + (Math.random() - .5) * 160)); pts.push(Math.round(x), Math.round(y)); }
      DB.set('draw/' + H.code + '/s/' + gKey(), { c: GPEN[k % GPEN.length], w: 12, p: pts.join(','), r });
    }, 600 + k * 900);
  }
  const wrong = ['Hund', 'Baum', 'Haus', 'Wolke', 'Blume', 'Auto', 'Sonne'];
  bots.filter(u => u !== H.drawer && (H.mode !== 'team' || H.tm[u] === H.dt)).forEach(u => {
    gLater(() => { if (H.phase === 'draw' && H.r === r) DB.set('guess/' + H.code + '/' + r + '/' + u + '/' + gKey(), { g: wrong[Math.floor(Math.random() * wrong.length)], t: Date.now() }); }, 1500 + Math.random() * 3000);
    if (Math.random() < 0.7) gLater(() => { if (H.phase === 'draw' && H.r === r) DB.set('guess/' + H.code + '/' + r + '/' + u + '/' + gKey(), { g: gShow(word), t: Date.now() }); }, 4000 + Math.random() * 6000);
  });
}

/* =========================================================
   SCHIFFE VERSENKEN
   ========================================================= */
const GCOL = 'ABCDEFGHIJ';
const gCellName = (c, n) => GCOL[c % n] + (Math.floor(c / n) + 1);
const gFleetStr = f => f.map(s => s.join(',')).join(';');
const gFleetParse = s => String(s || '').split(';').filter(Boolean).map(x => x.split(',').map(Number));
const gCellSet = f => new Set([].concat(...(f || [])));
function gFleetOk(f, n, ships) {
  if (!Array.isArray(f) || f.length !== ships.length) return false;
  const want = ships.slice().sort().join(), got = f.map(s => s.length).sort().join();
  if (want !== got) return false;
  const occ = new Map();
  for (let i = 0; i < f.length; i++) {
    const s = f[i].slice().sort((a, b) => a - b);
    if (s.some(c => !Number.isInteger(c) || c < 0 || c >= n * n)) return false;
    const rows = s.map(c => Math.floor(c / n)), cols = s.map(c => c % n);
    const hor = rows.every(r => r === rows[0]) && cols.every((c, k) => k === 0 || c === cols[k - 1] + 1);
    const ver = cols.every(c => c === cols[0]) && rows.every((r, k) => k === 0 || r === rows[k - 1] + 1);
    if (s.length > 1 && !hor && !ver) return false;
    for (const c of s) { if (occ.has(c)) return false; occ.set(c, i); }
  }
  for (const [c, i] of occ) {
    const r = Math.floor(c / n), k = c % n;
    for (let dr = -1; dr <= 1; dr++) for (let dk = -1; dk <= 1; dk++) {
      const rr = r + dr, kk = k + dk;
      if (rr < 0 || kk < 0 || rr >= n || kk >= n) continue;
      const o = occ.get(rr * n + kk);
      if (o != null && o !== i) return false;
    }
  }
  return true;
}
function gRandFleet(n, ships) {
  for (let tries = 0; tries < 500; tries++) {
    const f = [];
    let ok = true;
    for (const len of ships) {
      let placed = false;
      for (let k = 0; k < 200 && !placed; k++) {
        const v = Math.random() < 0.5, r = Math.floor(Math.random() * (v ? n - len + 1 : n)), c = Math.floor(Math.random() * (v ? n : n - len + 1));
        const s = []; for (let i = 0; i < len; i++) s.push((r + (v ? i : 0)) * n + c + (v ? 0 : i));
        if (gFleetOk([...f, s], n, [...f.map(x => x.length), len])) { f.push(s); placed = true; }
      }
      if (!placed) { ok = false; break; }
    }
    if (ok) return f;
  }
  return null;
}
/* Schuss auf ein Raster: setzt x/o und markiert versenkte Schiffe mit # */
function gApplyShot(g, fleet, c) {
  const a = g.split('');
  const ship = fleet.find(s => s.includes(c));
  a[c] = ship ? 'x' : 'o';
  let sunk = -1;
  if (ship && ship.every(k => a[k] === 'x' || a[k] === '#')) { ship.forEach(k => { a[k] = '#'; }); sunk = fleet.indexOf(ship); }
  return { g: a.join(''), hit: !!ship, sunk };
}

/* Spielfeld zeichnen */
function gGrid(o) {
  const n = o.n, g = o.g || '.'.repeat(n * n);
  let h = `<div class="sgrid ${o.small ? 'small' : ''}" style="--n:${n}"><span></span>${[...Array(n)].map((_, i) => `<span class="sh">${GCOL[i]}</span>`).join('')}`;
  for (let r = 0; r < n; r++) {
    h += `<span class="sh">${r + 1}</span>`;
    for (let k = 0; k < n; k++) {
      const c = r * n + k, s = g[c];
      let cls = s === '.' ? 'u' : s === 'o' ? 'o' : s === 'x' ? 'x' : 's';
      if (o.mine && o.mine.has(c)) cls += ' me';
      if (o.reveal && o.reveal.has(c) && s === '.') cls += ' rv';
      if (o.sel === c) cls += ' sel';
      if (o.ring === c) cls += ' ring';
      if (o.place && o.place.has(c)) cls += ' pl';
      const m = o.mark && o.mark[c];
      const txt = s === 'o' ? '•' : (s === 'x' || s === '#') ? '✕' : '';
      const attr = `class="gc ${cls}${m ? ' mk' : ''}" ${m ? `data-m="${esc(m)}"` : ''} aria-label="${gCellName(c, n)}"`;
      h += o.click && (s === '.' || o.place) ? `<button ${attr} data-act="gCell" data-c="${c}">${txt}</button>` : `<span ${attr}>${txt}</span>`;
    }
  }
  return h + '</div>';
}
function gShipList(ships, sunk) {
  return `<div class="gships">${ships.map((len, i) => `<span class="${(sunk || []).includes(i) ? 'down' : ''}">${'<i></i>'.repeat(len)}</span>`).join('')}</div>`;
}

/* --- Alle gegen die Flotte --- */
async function gShipsStart(mode) {
  H.mode = mode; H.sc = {}; H.d = {}; H.sk = 0; H.n = 0;
  const n = H.cfg.size, ships = H.cfg.ships;
  if (mode === 'all') {
    H.fleet = gRandFleet(n, ships); H.g = '.'.repeat(n * n); H.sunk = [];
    return gShotsRound();
  }
  const ids = Object.keys(H.players).slice(0, 2);
  H.pa = ids[0]; H.pb = ids[1]; H.fl = {}; H.gd = { [H.pa]: '.'.repeat(n * n), [H.pb]: '.'.repeat(n * n) }; H.win = null; H.last = null; H.st = {};
  H.phase = 'place'; saveHost();
  await DB.update('', { ['rooms/' + H.code + '/pub']: gBasePub({ phase: 'place', ...gDuelPub() }), ['fleet/' + H.code]: null, ['shot/' + H.code]: null });
  gSubFleets();
  // Test-Spieler setzen ihre Flotte sofort
  [H.pa, H.pb].forEach(u => { if (H.players[u] && H.players[u].bot) gLater(() => DB.set('fleet/' + H.code + '/' + u, gFleetStr(gRandFleet(n, ships))), 500); });
  render();
}
async function gShotsRound() {
  H.phase = 'aim'; H.n++; H._shots = {}; H.d = {}; H.lastShots = null; H._res = false;
  saveHost();
  await DB.update('', { ['rooms/' + H.code + '/pub']: gBasePub({ phase: 'aim', size: H.cfg.size, ships: H.cfg.ships, g: H.g, sk: String(H.sk), n: H.n, sunk: H.sunk, start: DB.TS, lim: H.cfg.lim, board: gBoard() }) });
  await gStartTime();
  gSubShots();
  render();
  if (DB.local) Object.keys(H.players).filter(u => H.players[u].bot).forEach(u => gLater(() => {
    if (H.phase !== 'aim') return;
    DB.set('shot/' + H.code + '/' + H.sk + '/' + u, gAiShot(H.g, H.cfg.size));
  }, (700 + Math.random() * 2500) * botSpeed()));
}
function gSubShots() {
  if (ansOff) ansOff();
  const sk = H.sk;
  ansOff = DB.on('shot/' + H.code + '/' + sk, v => {
    if (!H || H.phase !== 'aim' || H.sk !== sk) return;
    H._shots = v || {};
    if (H.mode === 'duel') { const c = H._shots[H.turn]; if (typeof c === 'number') gDuelShot(c); return; }
    const el = document.getElementById('gShotN'); if (el) el.textContent = Object.keys(H._shots).length;
    gShotsCheck();
  });
}
function gShotsCheck() {
  if (!H || H.phase !== 'aim' || H.mode !== 'all' || H._res) return;
  const on = Object.keys(H.players).filter(gOnline);
  if (on.length && on.every(u => typeof (H._shots || {})[u] === 'number')) { H._res = true; gLater(gShotsResolve, 500); }
}
async function gShotsResolve() {
  if (!H || H.phase !== 'aim') return;
  H._res = true;
  if (ansOff) { ansOff(); ansOff = null; }
  try { const v = await DB.get('shot/' + H.code + '/' + H.sk); if (v) H._shots = v; } catch (e) {}
  const n = H.cfg.size, shots = H._shots || {}, before = H.g;
  const by = {};
  for (const u in shots) { const c = shots[u]; if (Number.isInteger(c) && c >= 0 && c < n * n) (by[c] = by[c] || []).push(u); }
  let g = H.g; const sunkNow = [];
  Object.keys(by).map(Number).forEach(c => { if (before[c] !== '.') return; const r = gApplyShot(g, H.fleet, c); g = r.g; if (r.sunk >= 0) sunkNow.push(r.sunk); });
  H.g = g; H.d = {};
  const last = [];
  for (const u in shots) {
    const c = shots[u];
    if (!Number.isInteger(c) || before[c] !== '.') { last.push({ u, n: gName(u), c, h: 0 }); continue; }
    const ship = H.fleet.findIndex(s => s.includes(c));
    let p = 0, h = 0;
    if (ship >= 0) { p = 100; h = 1; if (sunkNow.includes(ship)) { p += 200; h = 2; } }
    H.d[u] = p; H.sc[u] = (H.sc[u] || 0) + p;
    last.push({ u, n: gName(u), c, h });
  }
  H.sunk = [...H.sunk, ...sunkNow];
  H.lastShots = last;
  H.phase = 'hit'; saveHost();
  await gPub({ phase: 'hit', g: H.g, last, sunk: H.sunk, board: gBoard(), live: null });
  render();
  gLater(gShotsNext, 3500);
}
function gShotsNext() {
  if (!H || H.phase !== 'hit') return;
  if (H.sunk.length >= H.cfg.ships.length) return gEnd();
  H.sk++; gShotsRound();
}

/* --- Duell --- */
function gDuelPub() {
  return { size: H.cfg.size, ships: H.cfg.ships, pa: H.pa, pb: H.pb, na: gName(H.pa), nb: gName(H.pb), rdy: { [H.pa]: !!H.fl[H.pa], [H.pb]: !!H.fl[H.pb] }, g: H.gd, turn: H.turn || null, tn: H.turn ? gName(H.turn) : null, last: H.last || null, st: H.st || {} };
}
function gDuelFleets() { return { [H.pa]: gFleetStr(H.fl[H.pa] || []), [H.pb]: gFleetStr(H.fl[H.pb] || []) }; }
function gSubFleets() {
  hostOff.push(DB.on('fleet/' + H.code, v => {
    if (!H || H.phase !== 'place') return;
    v = v || {};
    const n = H.cfg.size, ships = H.cfg.ships;
    let ch = false;
    [H.pa, H.pb].forEach(u => {
      if (!v[u] || H.fl[u]) return;
      let f = gFleetParse(v[u]);
      if (!gFleetOk(f, n, ships)) { f = gRandFleet(n, ships); DB.set('fleet/' + H.code + '/' + u, gFleetStr(f)).catch(() => {}); toast('Flotte von ' + gName(u) + ' war ungültig – zufällig neu gesetzt.'); }
      H.fl[u] = f; ch = true;
    });
    if (!ch) return;
    saveHost();
    if (H.fl[H.pa] && H.fl[H.pb]) {
      H.turn = Math.random() < 0.5 ? H.pa : H.pb; H.sk = 0; H.st = { [H.pa]: { s: 0, h: 0 }, [H.pb]: { s: 0, h: 0 } };
      gDuelTurn();
    } else { gPub({ rdy: gDuelPub().rdy }); render(); }
  }));
}
async function gDuelTurn() {
  H.phase = 'aim'; H._shots = {}; H._auto = false; saveHost();
  await gPub({ phase: 'aim', ...gDuelPub(), sk: String(H.sk), start: DB.TS, lim: H.cfg.lim });
  await gStartTime();
  gSubShots();
  render();
  if (H.players[H.turn] && H.players[H.turn].bot) {
    const sk = H.sk;
    gLater(() => { if (H.phase === 'aim' && H.sk === sk) gDuelShot(gAiShot(H.gd[gOther(H.turn)], H.cfg.size)); }, 900 + 700 * botSpeed());
  }
}
const gOther = u => u === H.pa ? H.pb : H.pa;
/* Computer-Schuss: trifft er, sucht er rundherum weiter (je nach Stärke), sonst Schachbrett-Muster */
function gAiShot(g, n) {
  const free = [...g].map((s, i) => s === '.' ? i : -1).filter(i => i >= 0);
  if (!free.length) return 0;
  if (Math.random() > botSkill()) return free[Math.floor(Math.random() * free.length)];
  const hits = [...g].map((s, i) => s === 'x' ? i : -1).filter(i => i >= 0);
  const nb = c => [c % n ? c - 1 : -1, c % n < n - 1 ? c + 1 : -1, c - n, c + n].filter(k => k >= 0 && k < n * n);
  if (hits.length) {
    // Trefferlinie verlängern, wenn zwei Treffer nebeneinander liegen
    const line = [];
    hits.forEach(c => {
      [[1, c % n < n - 1], [n, true]].forEach(([d]) => {
        if (!hits.includes(c + d) || (d === 1 && Math.floor((c + 1) / n) !== Math.floor(c / n))) return;
        let a = c; while (hits.includes(a - d) && (d !== 1 || a % n)) a -= d;
        let b = c + d; while (hits.includes(b + d) && (d !== 1 || (b + 1) % n)) b += d;
        if (a - d >= 0 && (d !== 1 || a % n) && g[a - d] === '.') line.push(a - d);
        if (b + d < n * n && (d !== 1 || (b + 1) % n) && g[b + d] === '.') line.push(b + d);
      });
    });
    if (line.length) return line[Math.floor(Math.random() * line.length)];
    const around = [...new Set(hits.flatMap(nb))].filter(k => g[k] === '.');
    if (around.length) return around[Math.floor(Math.random() * around.length)];
  }
  const even = free.filter(c => (Math.floor(c / n) + c % n) % 2 === 0);
  const pool = even.length ? even : free;
  return pool[Math.floor(Math.random() * pool.length)];
}
const gRandomFree = g => { const f = [...g].map((s, i) => s === '.' ? i : -1).filter(i => i >= 0); return f[Math.floor(Math.random() * f.length)]; };
async function gDuelShot(c) {
  if (!H || H.phase !== 'aim' || H._busy) return;
  H._busy = true;
  if (ansOff) { ansOff(); ansOff = null; }
  const n = H.cfg.size, t = gOther(H.turn), g = H.gd[t];
  if (!Number.isInteger(c) || c < 0 || c >= n * n || g[c] !== '.') { H.sk++; H._busy = false; return gDuelTurn(); }
  const r = gApplyShot(g, H.fl[t], c);
  H.gd[t] = r.g;
  const st = H.st[H.turn] || (H.st[H.turn] = { s: 0, h: 0 });
  st.s++; if (r.hit) st.h++;
  H.last = { u: H.turn, c, h: r.sunk >= 0 ? 2 : r.hit ? 1 : 0 };
  H.sk++;
  if (!r.g.includes('x') && H.fl[t].every(s => s.every(k => r.g[k] === '#'))) {
    H.win = H.turn; H.sc = { [H.win]: 1 }; H._busy = false;
    return gEnd();
  }
  if (!r.hit) H.turn = t;
  H._busy = false;
  gDuelTurn();
}
function gShipsTick() {
  if (H.phase !== 'aim' || !H.start) return;
  if (DB.now() <= H.start + H.cfg.lim * 1000 + 600) return;
  if (H.mode === 'all') { if (!H._res) gShotsResolve(); }
  else if (!H._auto) { H._auto = true; gDuelShot(gRandomFree(H.gd[gOther(H.turn)])); }
}

/* Host-Ansicht Schiffe */
function gHostShips() {
  const n = H.cfg.size;
  if (H.phase === 'end') return gHostEnd();
  if (H.mode === 'all') {
    const board = `<div class="card"><h3 style="margin-top:0">Punktestand</h3>${boardList(gBoard(), 10)}</div>`;
    const ships = `<div class="card"><h3 style="margin-top:0">Flotte (${H.cfg.ships.length - H.sunk.length} von ${H.cfg.ships.length} Schiffen übrig)</h3>${gShipList(H.cfg.ships, H.sunk)}</div>`;
    if (H.phase === 'aim') {
      const end = H.start ? H.start + H.cfg.lim * 1000 : 0;
      return `<div class="card"><div class="row between"><span class="badge">Runde ${H.n}</span><span class="row"><b><span id="gShotN">${Object.keys(H._shots || {}).length}</span> / ${Object.keys(H.players).length} haben geschossen</b>${end ? `<span class="cd" data-end="${end}" data-lim="${H.cfg.lim}"></span>` : ''}</span></div></div>
        <div class="hostdraw"><div class="card">${gGrid({ n, g: H.g })}</div><div>${ships}${board}</div></div>
        <div class="row end"><button class="btn" data-act="gResolve">Jetzt auflösen</button><button class="btn bad" data-act="gStop" data-arm>Spiel beenden</button></div>`;
    }
    const mark = {}; (H.lastShots || []).forEach(s => { if (Number.isInteger(s.c)) mark[s.c] = (mark[s.c] ? mark[s.c] + ' ' : '') + s.n.slice(0, 2); });
    const hits = (H.lastShots || []).filter(s => s.h > 0);
    return `<div class="card"><div class="row between"><span class="badge">Runde ${H.n} – Auflösung</span><span class="mute">gleich geht's weiter …</span></div>
      <p style="font-size:1.2rem">${hits.length ? hits.map(s => `${s.h === 2 ? '🔥 <b>' + esc(s.n) + '</b> versenkt ein Schiff!' : '💥 <b>' + esc(s.n) + '</b> trifft'} (${gCellName(s.c, n)})`).join(' · ') : '🌊 Nur Wasser getroffen.'}</p></div>
      <div class="hostdraw"><div class="card">${gGrid({ n, g: H.g, mark })}</div><div>${ships}${board}</div></div>`;
  }
  if (H.phase === 'place') {
    const r = gDuelPub().rdy;
    return `<div class="card center"><h2>⚔️ Duell: ${esc(gName(H.pa))} gegen ${esc(gName(H.pb))}</h2><p>Beide setzen jetzt ihre Schiffe …</p>
      <p style="font-size:1.2rem">${[H.pa, H.pb].map(u => `${r[u] ? '✅' : '⏳'} ${esc(gName(u))}`).join(' &nbsp; ')}</p></div>
      <div class="row end"><button class="btn bad" data-act="gStop" data-arm>Spiel beenden</button></div>`;
  }
  const end = H.start ? H.start + H.cfg.lim * 1000 : 0;
  return `<div class="card"><div class="row between"><h2 style="margin:0">🎯 ${esc(gName(H.turn))} ist dran</h2>${end ? `<span class="cd" data-end="${end}" data-lim="${H.cfg.lim}"></span>` : ''}</div>${gLastShot(H.last, n)}</div>
    ${gDuelGrids(gDuelPub(), null, null, true)}
    <div class="row end"><button class="btn bad" data-act="gStop" data-arm>Spiel beenden</button></div>`;
}
function gLastShot(last, n) {
  if (!last) return '';
  const who = esc(gNameOf(last.u));
  return `<p style="font-size:1.1rem;margin:8px 0 0">${last.h === 2 ? `🔥 ${who} versenkt ein Schiff` : last.h === 1 ? `💥 ${who} trifft` : `🌊 ${who} schießt ins Wasser`} (${gCellName(last.c, n)})</p>`;
}
function gNameOf(u) { const pub = P && P.pub; if (pub && pub.pa) return u === pub.pa ? pub.na : pub.nb; return gName(u); }
/* Beide Felder im Duell (Zuschauer, Spielleiter, Ende) */
function gDuelGrids(pub, fl, meU, big) {
  const n = pub.size;
  const one = (u, nm) => {
    const st = (pub.st || {})[gOtherOf(pub, u)] || { s: 0, h: 0 };
    return `<div class="card"><h3 style="margin-top:0">Flotte von ${esc(nm)}${u === meU ? ' (du)' : ''}</h3>${gGrid({ n, g: (pub.g || {})[u], reveal: fl ? gCellSet(gFleetParse(fl[u])) : null, small: !big })}<p class="mute small center">${esc(u === pub.pa ? pub.nb : pub.na)}: ${st.s} Schüsse, ${st.h} Treffer</p></div>`;
  };
  return `<div class="gduel">${one(pub.pa, pub.na)}${one(pub.pb, pub.nb)}</div>`;
}
const gOtherOf = (pub, u) => u === pub.pa ? pub.pb : pub.pa;

/* Spieler-Ansicht Schiffe */
function gPlayShips(pub) {
  const me = DB.uid, n = pub.size;
  const board = Array.isArray(pub.board) ? pub.board : [];
  const mine = board.find(b => b.u === me);
  if (pub.mode === 'all') {
    const head = `<div class="row between"><span class="badge">Runde ${pub.n || 1}</span><span class="row">${gShipList(pub.ships || [], pub.sunk)}${pub.phase === 'aim' && pub.start ? `<span class="cd" data-end="${pub.start + pub.lim * 1000}" data-lim="${pub.lim}"></span>` : ''}</span></div>`;
    const rank = mine ? `<p class="center">Platz <b>${mine.r}</b> von ${board.length} · <b>${mine.p}</b> Punkte</p>` : '';
    if (pub.phase === 'aim') {
      const shot = P.gsh && P.gsh.sk === pub.sk ? P.gsh.c : null;
      if (shot != null) {
        return `<div class="card">${head}<div class="center"><div class="big-ok">🎯 Schuss auf ${gCellName(shot, n)}</div><p class="mute">Warte auf die anderen …</p></div>${gGrid({ n, g: pub.g, sel: shot })}</div><div class="card">${rank}</div>`;
      }
      const sel = P.gsel;
      return `<div class="card">${head}<p class="center" style="margin:6px 0">Tippe auf ein Feld und dann auf <b>Feuer!</b></p>${gGrid({ n, g: pub.g, click: true, sel })}
        <button class="btn pri big full" data-act="gFire" ${sel == null ? 'disabled' : ''}>${sel == null ? 'Feld wählen …' : '🎯 Feuer auf ' + gCellName(sel, n) + '!'}</button></div><div class="card">${rank}</div>`;
    }
    if (pub.phase === 'hit') {
      const my = (pub.last || []).find(s => s.u === me);
      const mark = {}; (pub.last || []).forEach(s => { if (Number.isInteger(s.c)) mark[s.c] = (mark[s.c] ? mark[s.c] + ' ' : '') + s.n.slice(0, 2); });
      const msg = !my ? '<div class="big-bad">Kein Schuss abgegeben</div>' : my.h === 2 ? `<div class="big-ok">🔥 Versenkt! +${(mine && mine.d) || 300}</div>` : my.h === 1 ? `<div class="big-ok">💥 Treffer! +${(mine && mine.d) || 100}</div>` : '<div class="big-bad" style="color:var(--mute)">🌊 Wasser</div>';
      return `<div class="card">${head}<div class="center">${msg}</div>${gGrid({ n, g: pub.g, mark, ring: my ? my.c : null })}</div>
        <div class="card"><h2 class="center" style="margin-top:0">Zwischenstand</h2>${rank}${boardList(board, 5, me)}</div>`;
    }
    if (pub.phase === 'end') {
      return `<div class="card"><h3 style="margin-top:0">Alle Schiffe versenkt!</h3>${gGrid({ n, g: pub.g, reveal: gCellSet(gFleetParse(pub.fl)) })}</div>` + gPlayEndBoard(board, mine);
    }
  }
  // Duell
  const player = me === pub.pa || me === pub.pb;
  if (!player) {
    if (pub.phase === 'place') return `<div class="card center"><h2>⚔️ ${esc(pub.na)} gegen ${esc(pub.nb)}</h2><p>Die beiden setzen gerade ihre Schiffe. Du schaust zu.</p></div>`;
    return `<div class="card">${pub.phase === 'end' ? `<h2 class="center">🏆 ${esc(pub.wn || '')} gewinnt!</h2>` : `<h2 class="center">🎯 ${esc(pub.tn)} ist dran</h2>`}${gLastShot(pub.last, n)}</div>${gDuelGrids(pub, pub.phase === 'end' ? pub.fl : null, null, false)}
      ${pub.phase === 'end' ? '<button class="btn full" data-act="playLeave">Zur Startseite</button>' : ''}`;
  }
  const opp = gOtherOf(pub, me), oppN = me === pub.pa ? pub.nb : pub.na;
  const myFleet = gFleetParse(P.gfl);
  if (pub.phase === 'place') {
    if (P.gfl || (pub.rdy && pub.rdy[me])) return `<div class="card center"><h2>✅ Deine Flotte steht!</h2><p>Warte auf ${esc(oppN)} …</p><p><span class="spin"></span></p></div>
      <div class="card">${gGrid({ n, g: '.'.repeat(n * n), mine: gCellSet(myFleet), small: true })}</div>`;
    const st = gPlState(pub);
    const placed = st.s.filter(Boolean);
    const all = st.s.every(Boolean);
    return `<div class="card"><h2 style="margin-top:0">⚔️ Setze deine Schiffe</h2>
      <p class="mute small">Schiff auswählen, dann auf das Startfeld tippen. Schiffe dürfen sich nicht berühren (auch nicht über Eck). Ein gesetztes Schiff antippen = wieder wegnehmen.</p>
      <div class="gshipsel">${pub.ships.map((len, i) => `<button class="${st.sel === i ? 'on' : ''} ${st.s[i] ? 'done' : ''}" data-act="gShipSel" data-i="${i}">${'<i></i>'.repeat(len)}</button>`).join('')}</div>
      <div class="row" style="margin:8px 0"><button class="btn sm" data-act="gRot">${st.v ? '↕ senkrecht' : '↔ waagerecht'}</button><button class="btn sm" data-act="gRand">🎲 Zufällig</button><button class="btn sm" data-act="gPlClear">Alle entfernen</button></div>
      ${gGrid({ n, g: '.'.repeat(n * n), click: true, place: gCellSet(placed) })}
      <button class="btn pri big full" data-act="gReady" ${all ? '' : 'disabled'}>${all ? '✓ Fertig – los geht\'s!' : `Noch ${st.s.filter(x => !x).length} Schiff(e) setzen`}</button></div>`;
  }
  const myTurn = pub.turn === me;
  if (pub.phase === 'aim') {
    const shot = P.gsh && P.gsh.sk === pub.sk ? P.gsh.c : null;
    const sel = P.gsel;
    const can = myTurn && shot == null;
    const end = pub.start ? pub.start + pub.lim * 1000 : 0;
    return `<div class="card"><div class="row between"><h2 style="margin:0">${myTurn ? '🎯 Du bist dran!' : '⏳ ' + esc(oppN) + ' ist dran'}</h2>${end ? `<span class="cd" data-end="${end}" data-lim="${pub.lim}"></span>` : ''}</div>${gLastShot(pub.last, n)}
      <h3>Flotte von ${esc(oppN)}</h3>${gGrid({ n, g: pub.g[opp], click: can, sel: can ? sel : shot })}
      ${can ? `<button class="btn pri big full" data-act="gFire" ${sel == null ? 'disabled' : ''}>${sel == null ? 'Feld wählen …' : '🎯 Feuer auf ' + gCellName(sel, n) + '!'}</button>` : ''}</div>
      <div class="card"><h3 style="margin-top:0">Deine Flotte</h3>${gGrid({ n, g: pub.g[me], mine: gCellSet(myFleet), small: true })}</div>`;
  }
  if (pub.phase === 'end') {
    const won = pub.win === me;
    return `<div class="card center"><h1>${won ? '🏆 Du hast gewonnen!' : pub.win ? '😢 ' + esc(oppN) + ' hat gewonnen' : 'Spiel beendet'}</h1></div>
      ${gDuelGrids(pub, pub.fl, me, false)}<button class="btn full" data-act="playLeave">Zur Startseite</button>`;
  }
  return '<div class="card">Bitte die Seite neu laden.</div>';
}
function gPlState(pub) {
  const k = pub.size + ':' + pub.ships.join();
  if (!P.gpl || P.gpl.k !== k) P.gpl = { k, s: pub.ships.map(() => null), sel: 0, v: false };
  return P.gpl;
}
function gPlace(c) {
  const pub = P.pub, n = pub.size, st = gPlState(pub);
  const at = st.s.findIndex(s => s && s.includes(c));
  if (at >= 0) { st.s[at] = null; st.sel = at; return render(); }
  if (st.sel == null) return toast('Erst ein Schiff oben auswählen.');
  const len = pub.ships[st.sel], r = Math.floor(c / n), k = c % n;
  const cells = [];
  for (let i = 0; i < len; i++) { const rr = r + (st.v ? i : 0), kk = k + (st.v ? 0 : i); if (rr >= n || kk >= n) return toast('Das Schiff passt hier nicht hin.'); cells.push(rr * n + kk); }
  const others = st.s.filter((s, i) => s && i !== st.sel);
  if (!gFleetOk([...others, cells], n, [...others.map(s => s.length), len])) return toast('Schiffe dürfen sich nicht berühren.');
  st.s[st.sel] = cells;
  const next = st.s.findIndex(s => !s);
  st.sel = next >= 0 ? next : null;
  render();
}

/* =========================================================
   Aktionen
   ========================================================= */
const GACT = {
  gSetup: el => go('gsetup', el.dataset.t),
  gSetOpt: el => { const s = gSet(); const v = el.dataset.v; s[el.dataset.k] = /^\d+$/.test(v) ? +v : v; lsSet('mygame-gset', s); render(); },
  gCreate: el => {
    const t = el.dataset.t;
    const old = lsGet(K_HOST, null);
    if (old) { if (!confirm('Es läuft noch ein anderes Spiel. Das alte Spiel schließen und ein neues starten?')) return; hostCloseRoom(old.code).then(() => gCreate(t)); return; }
    gCreate(t);
  },
  gMode: el => {
    H.mode = el.dataset.m;
    if (H.mode === 'team') ACT.gTeamMix(); else { saveHost(); gPub({ mode: 'ffa', tm: null }); render(); }
  },
  gTeamMix: () => {
    H.mode = 'team'; H.tm = {};
    shuffle(Object.keys(H.players)).forEach((u, i) => { H.tm[u] = i % 2; });
    saveHost(); gPub({ mode: 'team', tm: H.tm }); render();
  },
  gTeamSw: el => { const u = el.dataset.u; H.tm[u] = H.tm[u] === 0 ? 1 : 0; saveHost(); gPub({ tm: H.tm }); render(); },
  gStart: el => { logStart(); if (H.game === 'buzz') gBzStart(); else if (H.game === 'tq') tqStart(); else if (H.game === 'wheel') gWStart(); else if (H.game === 'draw') gDrawStart(); else gShipsStart(el.dataset.m); },
  gSkip: () => gDrawEnd(),
  gNext: () => gDrawNext(),
  gAgain: () => { if (confirm('Nochmal mit denselben Spielern spielen? Die Punkte werden auf 0 gesetzt.')) gRestart(); },
  gStop: () => gEnd(),
  gResolve: () => gShotsResolve(),
  gPick: el => { if (!P || !P.pub || P.pub.phase !== 'pick') return; el.disabled = true; DB.set('draw/' + P.code + '/pick', +el.dataset.i).catch(e => { toast(errMsg(e)); el.disabled = false; }); },
  gGuess: () => {
    const el = document.getElementById('gGuess'); if (!el || !P || !P.pub) return;
    const g = el.value.trim().replace(/\s+/g, ' ').slice(0, 40); if (!g) return;
    if (Date.now() - (P.gLastG || 0) < 400) return;
    P.gLastG = Date.now(); el.value = ''; el.focus();
    DB.set('guess/' + P.code + '/' + P.pub.rk + '/' + DB.uid + '/' + gKey(), { g, t: DB.TS }).catch(e => toast(errMsg(e)));
  },
  gPen: el => { GD.c = el.dataset.c; GD.er = false; gToolsUpd(); },
  gWid: el => { GD.w = +el.dataset.w; GD.er = false; gToolsUpd(); },
  gEraser: () => { GD.er = !GD.er; gToolsUpd(); },
  gUndo: () => {
    if (!P) return;
    const ks = Object.keys(gStrokes()).sort();
    // direkt nach „Alles löschen“: Bild wiederherstellen
    if (!ks.length && GD.bak && GD.bak.r === P.pub.r) { const b = GD.bak.s; GD.bak = null; return DB.set('draw/' + P.code + '/s', b).catch(e => toast(errMsg(e))); }
    if (ks.length) DB.remove('draw/' + P.code + '/s/' + ks[ks.length - 1]).catch(e => toast(errMsg(e)));
  },
  gClear: () => {
    if (!P) return;
    const st = gStrokes(); if (!Object.keys(st).length) return;
    GD.bak = { r: P.pub.r, s: clone(st) };
    DB.remove('draw/' + P.code + '/s').then(() => toast('Bild gelöscht – mit ↶ holst du es zurück.')).catch(e => toast(errMsg(e)));
  },
  gCell: el => {
    const c = +el.dataset.c, pub = P && P.pub; if (!pub) return;
    if (pub.phase === 'place') return gPlace(c);
    if (pub.phase !== 'aim') return;
    P.gsel = P.gsel === c ? null : c; render();
  },
  gFire: () => {
    const pub = P && P.pub; if (!pub || pub.phase !== 'aim' || P.gsel == null) return;
    const c = P.gsel, sk = pub.sk;
    P.gsh = { sk, c }; P.gsel = null; render();
    DB.set('shot/' + P.code + '/' + sk + '/' + DB.uid, c).catch(e => { P.gsh = null; toast(errMsg(e)); render(); });
  },
  gShipSel: el => { const st = gPlState(P.pub); st.sel = +el.dataset.i; render(); },
  gRot: () => { const st = gPlState(P.pub); st.v = !st.v; render(); },
  gRand: () => { const st = gPlState(P.pub); const f = gRandFleet(P.pub.size, P.pub.ships); if (f) { st.s = f; st.sel = null; } render(); },
  gPlClear: () => { const st = gPlState(P.pub); st.s = st.s.map(() => null); st.sel = 0; render(); },
  gReady: () => {
    const st = gPlState(P.pub); if (!st.s.every(Boolean)) return;
    const s = gFleetStr(st.s);
    P.gfl = s; render();
    DB.set('fleet/' + P.code + '/' + DB.uid, s).catch(e => { P.gfl = null; toast(errMsg(e)); render(); });
  }
};
function gToolsUpd() {
  document.querySelectorAll('.gtools .pc').forEach(b => b.classList.toggle('on', !GD.er && b.dataset.c === GD.c));
  document.querySelectorAll('.gtools .pw').forEach(b => b.classList.toggle('on', !GD.er && +b.dataset.w === GD.w));
  const e = document.querySelector('[data-act=gEraser]'); if (e) e.classList.toggle('pri', GD.er);
}
function gTick() {
  if (!H || !H.game || VIEW === 'none') return;
  if (H.game === 'wheel') return gWTick();
  if (H.game === 'buzz') return gBzTick();
  if (H.game === 'tq') return tqTick();
  if (H.game === 'draw') {
    if (H.phase === 'pick' && H.start && DB.now() > H.start + 20000 + 600) gDrawBegin(0);
    if (H.phase === 'draw' && H.start) {
      if (DB.now() > H.start + H.cfg.lim * 1000 + 600) { if (!H._ending) { H._ending = true; gDrawEnd().finally(() => { if (H) H._ending = false; }); } }
      else gHintTick();
    }
  } else gShipsTick();
}
const GCSS = `
.gtag{display:inline-block;padding:3px 10px;border-radius:999px;background:var(--tc);color:#fff;font-weight:800;font-size:.85rem;margin-left:6px}
.gteams{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.gteam{border:3px solid var(--tc);border-radius:16px;padding:10px}
.gteam h3{color:var(--tc);margin-top:0}
.tscore{display:flex;gap:10px;justify-content:center;margin:10px 0}
.tscore div{flex:1;max-width:260px;border-radius:16px;padding:12px;text-align:center;background:var(--tc);color:#fff;font-weight:700}
.tscore div.me{box-shadow:0 0 0 4px var(--pri)}
.tscore b{font-size:2.6rem;display:block;line-height:1.1}
.gword{font-size:clamp(1.8rem,7vw,3.4rem);font-weight:900;text-align:center;color:var(--pri);line-height:1.1;margin:4px 0 10px;overflow-wrap:anywhere}
html[data-theme=show] .gword{font-family:var(--hf);font-weight:400;letter-spacing:2px;font-size:clamp(2.6rem,10vw,4.6rem)}
html[data-theme=fresh] .gword{font-family:var(--hf);letter-spacing:-.5px}
.ghint{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:6px 0 2px}
.ghint span{min-width:1.1em;border-bottom:3px solid var(--ink);text-align:center;font-size:clamp(1.3rem,5vw,2.1rem);font-weight:900;line-height:1.1}
.ghint i.sp{width:.8em}
.gpadw{position:relative;width:100%;margin:8px auto;aspect-ratio:1/1;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 0 0 2px var(--line)}
.gpadw.pen{width:calc(100% + 24px);margin:8px -12px;max-width:none;border-radius:10px}
@media (min-width:700px){.gpadw.pen{width:100%;margin:8px auto;max-width:min(100%,calc(100vh - 150px))}}
.gpadw.hostpad{max-width:min(100%,calc(100vh - 110px))}
.gpadbtn{position:absolute;top:8px;right:8px;display:flex;gap:8px;z-index:2}
.gpadbtn button{width:52px;height:52px;border-radius:14px;border:2px solid #d5d3e0;background:rgba(255,255,255,.92);font-size:1.6rem;line-height:1;cursor:pointer;color:#1c1b29;box-shadow:0 2px 8px rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center;padding:0}
.gpadbtn button.del{border-color:#e0484a;color:#e0484a}
.gpad{width:100%;height:100%;display:block;touch-action:none;cursor:crosshair}
.gtools{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;margin:6px 0}
.gtools .pc{width:34px;height:34px;border-radius:999px;border:3px solid transparent;cursor:pointer;box-shadow:0 0 0 1px rgba(127,127,127,.5)}
.gtools .pc.on{border-color:var(--pri);transform:scale(1.15)}
.gtools .pw{width:42px;height:42px;border-radius:12px;border:2px solid var(--line);background:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
.gtools .pw.on{border-color:var(--pri);box-shadow:0 0 0 2px var(--pri)}
.gtools .pw i{display:block;border-radius:99px;background:#1c1b29}
.gfeed{list-style:none;padding:0;margin:4px 0;font-size:.95rem}
.gfeed li{padding:4px 6px;border-bottom:1px solid var(--line)}
.gfeed li.ok{color:var(--ok);font-weight:800}
.gfeed li.close{color:var(--warn);font-weight:700}
.gopts{display:grid;gap:10px;margin:12px 0}
.hostdraw{display:grid;gap:14px}
@media (min-width:900px){.hostdraw{grid-template-columns:minmax(0,2fr) minmax(280px,1fr)}}
.sgrid{display:grid;grid-template-columns:1.4em repeat(var(--n),1fr);gap:3px;max-width:560px;margin:8px auto;user-select:none}
.sgrid.small{max-width:320px;gap:2px}
.sgrid .sh{font-size:.72rem;color:var(--mute);display:flex;align-items:center;justify-content:center;font-weight:700}
.sgrid .gc{aspect-ratio:1/1;border-radius:6px;border:none;padding:0;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:clamp(.7rem,2.8vw,1.15rem);background:#2f6fae;color:#fff;position:relative;min-width:0;font-family:inherit}
.sgrid.small .gc{border-radius:4px;font-size:.75rem}
.sgrid button.gc{cursor:pointer}
.sgrid button.gc:hover{filter:brightness(1.2)}
.sgrid .gc.o{background:#b9d3ea;color:#2a5f93}
.sgrid .gc.x{background:#e5484d}
.sgrid .gc.s{background:#6e1b20;color:#ffb3b8}
.sgrid .gc.me,.sgrid .gc.pl{background:#8792a5}
.sgrid .gc.me.x{background:#e5484d;box-shadow:inset 0 0 0 3px #8792a5}
.sgrid .gc.me.s{background:#6e1b20}
.sgrid .gc.rv{background:#8792a5;opacity:.85}
.sgrid .gc.sel{box-shadow:inset 0 0 0 4px #ffd84d;background:#ffd84d;color:#1c1b29}
html .sgrid .gc.ring{box-shadow:inset 0 0 0 4px #ffd84d}
.sgrid .gc.sel.u::after{content:'🎯';font-size:1.1em}
.sgrid .gc.mk::before{content:attr(data-m);position:absolute;left:1px;right:1px;bottom:0;font-size:.52rem;line-height:1;font-weight:700;color:#fff;text-shadow:0 0 2px #000;white-space:nowrap;overflow:hidden}
.gships{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.gships span,.gshipsel button{display:inline-flex;gap:2px}
.gships i,.gshipsel i{display:block;width:12px;height:12px;border-radius:3px;background:#8792a5}
.gships span.down i{background:#e5484d;opacity:.45}
.gships span.down{position:relative}
.gships span.down::after{content:'';position:absolute;left:-2px;right:-2px;top:50%;height:2px;background:#e5484d}
.gshipsel{display:flex;flex-wrap:wrap;gap:8px}
.gshipsel button{border:2px solid var(--line);background:var(--card);border-radius:10px;padding:8px 10px;cursor:pointer}
.gshipsel button i{width:16px;height:16px}
.gshipsel button.on{border-color:var(--pri);box-shadow:0 0 0 2px var(--pri)}
.gshipsel button.done{opacity:.4}
.gduel{display:grid;gap:12px}
@media (min-width:760px){.gduel{grid-template-columns:1fr 1fr}}
`;
(function () { const s = document.createElement('style'); s.textContent = GCSS; document.head.appendChild(s); })();
