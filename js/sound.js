// „Sound an“: kleiner selbst erzeugter House-Beat (Web Audio), Startbild pulsiert im Takt
(() => {
  const btn = document.getElementById('snd');
  if (!btn) return;
  const BPM = 124, STEP = 60 / BPM / 4; // 16tel
  let ac = null, master = null, an = null, data = null, timer = null, step = 0, nextT = 0, kicks = [];
  const hero = document.querySelector('.hero'), bars = [...document.querySelectorAll('.hero .eq i')];
  const BASS = [0, 0, 12, 0, 0, 0, 10, 0, 0, 0, 12, 0, 7, 0, 10, 0]; // Halbtöne über A1
  const PROG = [0, 0, -4, -2]; // Am – Am – F – G

  window.SEV_BEAT = { on: false, bpm: BPM, level: () => 0.5 };

  const noiseBuf = () => { const b = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
  let NB = null;

  const kick = t => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    g.gain.setValueAtTime(1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
    o.connect(g).connect(master); o.start(t); o.stop(t + 0.45); kicks.push(t);
  };
  const hat = (t, open) => {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = NB; f.type = 'highpass'; f.frequency.value = 7500;
    g.gain.setValueAtTime(open ? 0.22 : 0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + (open ? 0.18 : 0.05));
    s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + 0.2);
  };
  const clap = t => {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = NB; f.type = 'bandpass'; f.frequency.value = 1600; f.Q.value = 0.8;
    g.gain.setValueAtTime(0.45, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + 0.22);
  };
  const bass = (t, semi) => {
    const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = 'sawtooth'; o.frequency.value = 55 * Math.pow(2, semi / 12);
    f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(180, t + 0.18); f.Q.value = 6;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.32, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    o.connect(f).connect(g).connect(master); o.start(t); o.stop(t + 0.22);
  };
  const stab = (t, root) => {
    [0, 3, 7].forEach(iv => {
      const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
      o.type = 'square'; o.frequency.value = 220 * Math.pow(2, (root + iv) / 12);
      f.type = 'lowpass'; f.frequency.value = 1800;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      o.connect(f).connect(g).connect(master); o.start(t); o.stop(t + 0.27);
    });
  };

  const schedule = () => {
    while (nextT < ac.currentTime + 0.12) {
      const s = step % 16, bar = Math.floor(step / 16) % 4, root = PROG[bar];
      if (s % 4 === 0) kick(nextT);
      if (s % 4 === 2) hat(nextT, true); else if (s % 2 === 1) hat(nextT, false);
      if (s === 4 || s === 12) clap(nextT);
      if (s % 2 === 0 && s % 4 !== 0) bass(nextT, BASS[s] + root);
      if (s === 6 || s === 14) stab(nextT, root);
      nextT += STEP; step++;
    }
    kicks = kicks.filter(k => k > ac.currentTime - 1);
  };

  const level = () => {
    if (!ac) return 0.5;
    const now = ac.currentTime; let since = 9;
    for (const k of kicks) if (k <= now) since = Math.min(since, now - k);
    return Math.max(0, 1 - since / 0.35);
  };

  const draw = () => {
    if (!window.SEV_BEAT.on) return;
    const lv = level();
    hero.style.setProperty('--beat', lv.toFixed(3));
    if (bars.length) {
      an.getByteFrequencyData(data);
      const n = bars.length;
      bars.forEach((b, i) => { const v = data[Math.floor(Math.pow(i / n, 1.6) * data.length * 0.7)] / 255; b.style.transform = `scaleY(${Math.max(0.06, v).toFixed(3)})`; });
    }
    requestAnimationFrame(draw);
  };

  const on = async () => {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      NB = noiseBuf();
      const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
      master = ac.createGain(); master.gain.value = 0;
      an = ac.createAnalyser(); an.fftSize = 256; data = new Uint8Array(an.frequencyBinCount);
      master.connect(comp); comp.connect(an); an.connect(ac.destination);
    }
    await ac.resume();
    master.gain.cancelScheduledValues(ac.currentTime); master.gain.setTargetAtTime(0.55, ac.currentTime, 0.15);
    step = 0; nextT = ac.currentTime + 0.06;
    clearInterval(timer); timer = setInterval(schedule, 25); schedule();
    window.SEV_BEAT.on = true; window.SEV_BEAT.level = level;
    document.documentElement.classList.add('beat-on');
    btn.setAttribute('aria-pressed', 'true'); btn.querySelector('.lb').textContent = 'Sound aus';
    requestAnimationFrame(draw);
  };
  const off = () => {
    if (!ac) return;
    master.gain.setTargetAtTime(0, ac.currentTime, 0.12);
    setTimeout(() => clearInterval(timer), 400);
    window.SEV_BEAT.on = false;
    document.documentElement.classList.remove('beat-on');
    hero.style.setProperty('--beat', '0'); bars.forEach(b => b.style.transform = '');
    btn.setAttribute('aria-pressed', 'false'); btn.querySelector('.lb').textContent = 'Sound an';
  };
  btn.addEventListener('click', () => (window.SEV_BEAT.on ? off() : on()));
  // nicht nerven: aus, sobald das Startbild weg ist oder der Tab im Hintergrund
  new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && window.SEV_BEAT.on) off(); }), { threshold: 0.15 }).observe(hero);
  document.addEventListener('visibilitychange', () => { if (document.hidden && window.SEV_BEAT.on) off(); });
})();
