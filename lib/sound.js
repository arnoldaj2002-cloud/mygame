/* MyGame – Sounds. Alles wird im Browser erzeugt (WebAudio), keine Tondateien nötig.
   Abschaltbar je Gerät: Knopf 🔊/🔇 im Spiel oder unter Einstellungen (mygame-snd = 1/0). */
'use strict';
const SND = {
  ac: null, out: null, log: [],
  on() { try { return localStorage.getItem('mygame-snd') !== '0'; } catch (e) { return true; } },
  ctx() {
    if (!SND.ac) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
      SND.ac = new A(); SND.out = SND.ac.createDynamicsCompressor();
      const g = SND.ac.createGain(); g.gain.value = 1.1; SND.out.connect(g); g.connect(SND.ac.destination);
    }
    if (SND.ac.state === 'suspended') SND.ac.resume().catch(() => {});
    return SND.ac;
  },
  /* Ton: Frequenz f (gleitet nach f2), Beginn in s, Länge in s, Lautstärke, Wellenform */
  tone(f, at, len, vol, type, f2) {
    const a = SND.ac, t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
    o.type = type || 'triangle'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.015, len / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g); g.connect(SND.out); o.start(t); o.stop(t + len + .02);
  },
  /* Rauschen (Wusch, Trommel, Becken) mit wanderndem Filter */
  noise(at, len, vol, f1, f2, kind) {
    const a = SND.ac, t = a.currentTime + at, n = Math.max(1, Math.floor(a.sampleRate * len)), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(), q = a.createBiquadFilter(), g = a.createGain();
    s.buffer = b; q.type = kind || 'bandpass'; q.Q.value = 1; q.frequency.setValueAtTime(f1, t); q.frequency.exponentialRampToValueAtTime(f2 || f1, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + len * (kind ? .02 : .4)); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    s.connect(q); q.connect(g); g.connect(SND.out); s.start(t);
  },
  kick(at, vol) { SND.tone(150, at, .22, vol || .5, 'sine', 45); },
  play(name, x) {
    if (!SND.on()) return;
    SND.log.push(name); if (SND.log.length > 200) SND.log.shift();
    try { const a = SND.ctx(); if (!a || a.state === 'closed' || !SND.fx[name]) return; if (a.state !== 'running') return; SND.fx[name](x); } catch (e) { console.warn(e); }
  }
};
const sT = (...a) => SND.tone(...a), sN = (...a) => SND.noise(...a);
SND.fx = {
  /* Zwischen-Animation: je Stil ein eigener Auftakt */
  intro0() { sN(0, .7, .35, 300, 5000); SND.kick(.55, .6); [392, 523, 659].forEach((f, i) => sT(f, .55 + i * .02, .5, .14, 'sawtooth')); },
  intro1() { sN(0, .45, .4, 6000, 400); [330, 392, 494, 659].forEach((f, i) => sT(f, .35 + i * .09, .3, .2, 'square')); },
  intro2() { [262, 330, 392, 523].forEach((f, i) => { SND.kick(i * .12, .4); sT(f, i * .12, .35, .24, 'triangle'); sT(f * 2, i * .12, .2, .1, 'sine'); }); },
  intro3() { sT(110, 0, 1.1, .22, 'sawtooth', 440); sN(0, 1.1, .25, 400, 7000); SND.kick(1.05, .6); sT(880, 1.05, .4, .16, 'triangle'); },
  introLast() { for (let i = 0; i < 14; i++) sN(i * .06, .07, .08 + i * .02, 1800, 1600); [262, 330, 392, 523].forEach(f => sT(f, .9, .9, .13, 'sawtooth')); SND.kick(.9, .7); sN(.9, 1, .22, 7000, 5000, 'highpass'); },
  /* Countdown: 4, 3, 2, 1 – jede Sekunde höher */
  tick(n) { const f = { 1: 880, 2: 698, 3: 587 }[n] || 494; sT(f, 0, .16, .3, 'square'); sT(f * 2, 0, .1, .1, 'sine'); SND.kick(0, .3); },
  go() { [784, 988, 1175].forEach(f => sT(f, 0, .45, .16, 'triangle')); sT(1568, .05, .4, .12, 'sine'); sN(0, .3, .12, 8000, 6000, 'highpass'); },
  /* Buzzer: eigener Knopfdruck, dann für alle die Melodie des Spielers */
  buzz() { sT(150, 0, .4, .4, 'sawtooth', 120); sT(226, 0, .4, .25, 'square', 180); SND.kick(0, .7); },
  who(i) {
    const m = [[392, 523, 659], [659, 523, 784], [330, 415, 494], [587, 440, 880], [494, 740, 622], [262, 392, 784], [698, 880, 587], [523, 466, 932]][(i || 0) % 8], w = ['square', 'sawtooth', 'triangle'][(i || 0) % 3];
    sT(160, 0, .28, .3, 'sawtooth', 130); SND.kick(0, .7); sN(0, .25, .2, 5000, 900);
    m.forEach((f, k) => sT(f, .28 + k * .11, k === 2 ? .45 : .14, .22, w));
  },
  ok() { [523, 659, 784].forEach((f, i) => sT(f, i * .09, .16, .24, 'square')); [1047, 784, 659].forEach(f => sT(f, .28, .7, .15, 'triangle')); sN(.28, .5, .12, 9000, 7000, 'highpass'); },
  no() { [[311, 294], [294, 277], [277, 262], [262, 175]].forEach((f, i) => sT(f[0], i * .2, i === 3 ? .7 : .19, .24, 'sawtooth', f[1])); },
  time() { sT(440, 0, .2, .24, 'square'); sT(330, .22, .2, .24, 'square'); sT(220, .44, .6, .26, 'square', 180); },
  react() { [659, 880, 1319].forEach((f, i) => sT(f, i * .07, .3, .22, 'triangle')); sN(0, .3, .15, 1000, 8000); },
  end() { [[392, 0], [392, .15], [392, .3], [523, .45], [659, .75], [784, 1.05]].forEach(([f, t], i) => { sT(f, t, i > 2 ? .4 : .14, .22, 'square'); sT(f / 2, t, .3, .14, 'sawtooth'); }); [523, 659, 784, 1047].forEach(f => sT(f, 1.4, 1.2, .13, 'triangle')); sN(1.4, 1, .15, 8000, 5000, 'highpass'); }
};
/* Browser erlauben Ton erst nach dem ersten Antippen */
['pointerdown', 'keydown', 'touchend'].forEach(ev => document.addEventListener(ev, () => { if (SND.on()) { try { SND.ctx(); } catch (e) {} } }, { capture: true, passive: true }));
function sndToggle() {
  const on = !SND.on(); try { localStorage.setItem('mygame-snd', on ? '1' : '0'); } catch (e) {}
  if (on) { SND.ctx(); setTimeout(() => SND.play('go'), 60); } else if (SND.ac) { SND.ac.close().catch(() => {}); SND.ac = null; }
  sndBtn(); render();
}
/* kleiner Knopf unten links: während eines Spiels immer da, auch über der Zwischen-Animation */
function sndBtn() {
  let b = document.getElementById('sndB');
  if (!b) { b = document.createElement('button'); b.id = 'sndB'; b.type = 'button'; b.onclick = e => { e.stopPropagation(); sndToggle(); }; document.body.appendChild(b); }
  const g = typeof VIEW !== 'undefined' && (VIEW === 'play' || VIEW === 'host'), on = SND.on();
  b.hidden = !g; b.textContent = on ? '🔊' : '🔇'; b.title = b.ariaLabel = on ? 'Sounds ausschalten' : 'Sounds einschalten';
}
(function () {
  const st = document.createElement('style');
  st.textContent = '#sndB{position:fixed;left:10px;bottom:10px;z-index:9001;width:44px;height:44px;border-radius:50%;border:1.5px solid var(--line);background:var(--card);font-size:1.2rem;cursor:pointer;opacity:.75;padding:0}#sndB[hidden]{display:none}@media print{#sndB{display:none}}';
  document.head.appendChild(st);
})();
