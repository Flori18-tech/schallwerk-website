// Lichtpult: Besucher steuern Moving Heads selbst – Dimmer, Farbe, Tempo, Nebel, Strobe, Bewegung, Szenen
(() => {
  const cv = document.getElementById('lab');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = id => document.getElementById(id);

  // ---------- Zustand ----------
  const S = { dim: 0.85, hue: 265, sat: 0.85, mix: true, speed: 1, haze: 0.7, strobe: 0, move: 'sweep', black: false };
  const R = { dim: 0.85, hue: 265, sat: 0.85, speed: 1, haze: 0.7, strobe: 0 }; // weich geglättete Werte
  const SCENES = {
    hochzeit: { dim: 0.7, hue: 30, sat: 0.55, mix: true, speed: 0.3, haze: 0.5, strobe: 0, move: 'still', label: 'Hochzeit', art: 'Hochzeiten' },
    party: { dim: 0.9, hue: 265, sat: 0.85, mix: true, speed: 1, haze: 0.75, strobe: 0, move: 'sweep', label: 'Party', art: 'Geburtstage' },
    club: { dim: 1, hue: 330, sat: 0.9, mix: true, speed: 1.7, haze: 1, strobe: 0.45, move: 'fan', label: 'Club', art: 'Partys & Clubnächte' },
    firma: { dim: 0.65, hue: 220, sat: 0.35, mix: false, speed: 0.25, haze: 0.35, strobe: 0, move: 'cross', label: 'Firmenfeier', art: 'Firmenfeiern' }
  };
  let scene = 'party';

  const hsl = (h, s, l) => { h = ((h % 360) + 360) % 360 / 360; const f = n => { const k = (n + h * 12) % 12, a = s * Math.min(l, 1 - l); return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }; return [f(0), f(8), f(4)]; };
  const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const lerp = (a, b, k) => a + (b - a) * k;
  const hueLerp = (a, b, k) => { const d = ((b - a + 540) % 360) - 180; return a + d * k; };

  let W = 0, H = 0, running = false, visible = false;
  const fogC = document.createElement('canvas'); fogC.width = 512; fogC.height = 256;
  (() => { const f = fogC.getContext('2d'); for (let i = 0; i < 80; i++) { const x = Math.random() * 512, y = Math.random() * 256, r = 40 + Math.random() * 120, g = f.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,0.03)'); g.addColorStop(1, 'rgba(255,255,255,0)'); f.fillStyle = g; f.beginPath(); f.arc(x, y, r, 0, 7); f.fill(); } })();
  let crowd = [];
  const makeCrowd = () => {
    crowd = []; const n = Math.round(W / (W < 600 ? 15 : 22));
    for (let row = 0; row < 3; row++) for (let i = 0; i < n; i++)
      crowd.push({ x: (i + Math.random() * 0.8) / n * W * 1.05 - W * 0.02, row, s: 0.8 + Math.random() * 0.35 + row * 0.18, ph: Math.random() * 6.28, hand: Math.random() < 0.3 ? (Math.random() < 0.5 ? -1 : 1) : 0 });
    crowd.sort((a, b) => a.row - b.row);
  };
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * d); cv.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0); makeCrowd(); };

  const beam = (x, y, ang, len, spread, col, a) => {
    const dx = Math.sin(ang), dy = Math.cos(ang), ex = x + dx * len, ey = y + dy * len;
    for (let k = 0; k < 3; k++) {
      const sp = spread * (0.5 + k * 0.6), al = a / (1 + k * 1.4), px = dy * len * sp, py = -dx * len * sp;
      const g = ctx.createLinearGradient(x, y, ex, ey);
      g.addColorStop(0, rgba(col, al)); g.addColorStop(0.5, rgba(col, al * 0.5)); g.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 2, y); ctx.lineTo(ex - px, ey - py); ctx.lineTo(ex + px, ey + py); ctx.lineTo(x + 2, y); ctx.closePath(); ctx.fill();
    }
    const hs = ctx.createRadialGradient(x, y, 0, x, y, 18);
    hs.addColorStop(0, `rgba(255,255,255,${Math.min(1, a * 3.5)})`); hs.addColorStop(0.35, rgba(col, Math.min(1, a * 2))); hs.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = hs; ctx.beginPath(); ctx.arc(x, y, 18, 0, 7); ctx.fill();
  };
  const pool = (x, y, rx, col, a) => { ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.2); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill(); ctx.restore(); };

  let last = 0, phase = 0, strobeOn = true, strobeT = 0, hueDrift = 0;
  const frame = ms => {
    if (!running) return;
    const dt = Math.min(0.05, (ms - last) / 1000 || 0.016); last = ms;
    const k = Math.min(1, dt * 4);
    ['dim', 'sat', 'speed', 'haze', 'strobe'].forEach(p => R[p] = lerp(R[p], S[p], k)); R.hue = hueLerp(R.hue, S.hue, k);
    const beatOn = window.SEV_BEAT && window.SEV_BEAT.on;
    phase += dt * R.speed; hueDrift += dt * R.speed * 18;
    const t = phase, beat = beatOn ? window.SEV_BEAT.level() : 0.5 + 0.5 * Math.cos(phase * Math.PI * 2.07);
    if (R.strobe > 0.03) { strobeT += dt; const per = 1 / (2 + R.strobe * 14); if (strobeT > per) { strobeT = 0; strobeOn = !strobeOn; } } else strobeOn = true;
    const master = S.black ? 0 : R.dim * (strobeOn ? 1 : 0.04);

    const floorY = H * 0.74, trussY = H * 0.13, heads = W < 600 ? 4 : 6;
    const cols = [0, 1, 2].map(i => hsl(R.hue + (S.mix ? [0, 55, -70][i] + Math.sin(hueDrift / 40 + i) * 10 : 0), R.sat, 0.5 + (1 - R.sat) * 0.42));
    ctx.globalCompositeOperation = 'source-over';
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#040309'); bg.addColorStop(0.7, '#0a0814'); bg.addColorStop(1, '#030207');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    const ups = W < 600 ? 5 : 8;
    for (let i = 0; i < ups; i++) {
      const x = (i + 0.5) / ups * W, c = cols[i % 3], g = ctx.createLinearGradient(0, floorY, 0, floorY - H * 0.5);
      g.addColorStop(0, rgba(c, 0.18 * master)); g.addColorStop(0.6, rgba(c, 0.04 * master)); g.addColorStop(1, rgba(c, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - W * 0.012, floorY); ctx.lineTo(x - W * 0.035, floorY - H * 0.5); ctx.lineTo(x + W * 0.035, floorY - H * 0.5); ctx.lineTo(x + W * 0.012, floorY); ctx.fill();
    }
    const hz = ctx.createRadialGradient(W / 2, floorY, 0, W / 2, floorY, W * 0.7); hz.addColorStop(0, rgba(cols[0], 0.14 * R.haze * master)); hz.addColorStop(1, rgba(cols[1], 0));
    ctx.fillStyle = hz; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    const bw = Math.min(220, W * 0.28), bx = W / 2 - bw / 2, by = floorY - H * 0.13;
    ctx.fillStyle = '#07060c'; ctx.fillRect(bx, by, bw, H * 0.13);
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = `rgba(139,92,246,${0.3 + beat * 0.35})`; ctx.fillRect(bx + 10, by, bw - 20, 2);
    const len = floorY - trussY + H * 0.05, vis = 0.06 + 0.2 * R.haze;
    for (let i = 0; i < heads; i++) {
      const x = W * (0.1 + 0.8 * i / (heads - 1)), side = x < W / 2 ? 1 : -1, c = (i - (heads - 1) / 2) / heads;
      let ang;
      switch (S.move) {
        case 'still': ang = side * 0.1 + Math.sin(t * 0.6 + i) * 0.03; break;
        case 'sweep': ang = Math.sin(t * 2.2 + i * 0.7) * 0.55; break;
        case 'fan': ang = c * 1.5 * Math.sin(t * 1.6) + Math.sin(t * 3.1) * 0.06; break;
        case 'cross': ang = side * (0.3 + 0.12 * Math.sin(t * 1.8 + i)); break;
        default: ang = Math.sin(t * 2.6 + i * 1.1) * 0.45 + Math.cos(t * 1.7 + i) * 0.15;
      }
      const col = cols[i % 3], a = vis * master * (0.75 + 0.5 * beat);
      const l = S.move === 'circle' ? len * (0.85 + 0.15 * Math.sin(t * 2.6 + i)) : len;
      beam(x, trussY + 10, ang, l / Math.cos(ang), S.move === 'fan' ? 0.05 : 0.09, col, a);
      const fx = x + Math.tan(ang) * (floorY - trussY);
      pool(fx, floorY + H * 0.02, W * 0.09, col, (0.25 + 0.2 * beat) * master);
      const rg = ctx.createLinearGradient(0, floorY, 0, H); rg.addColorStop(0, rgba(col, 0.08 * master)); rg.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = rg; ctx.fillRect(fx - W * 0.02, floorY, W * 0.04, H - floorY);
    }
    if (R.haze > 0.05) { ctx.globalAlpha = R.haze * 0.6; const off = (ms / 1000 * 14) % W; ctx.drawImage(fogC, -off, H * 0.15, W * 1.05, H * 0.75); ctx.drawImage(fogC, W - off, H * 0.15, W * 1.05, H * 0.75); ctx.globalAlpha = 1; }
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = '#2a2638'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W * 0.05, trussY); ctx.lineTo(W * 0.95, trussY); ctx.moveTo(W * 0.05, trussY + 8); ctx.lineTo(W * 0.95, trussY + 8); ctx.stroke();
    ctx.lineWidth = 1; ctx.beginPath(); for (let x = W * 0.05; x < W * 0.95; x += 12) { ctx.moveTo(x, trussY); ctx.lineTo(x + 6, trussY + 8); ctx.lineTo(x + 12, trussY); } ctx.stroke();
    for (let i = 0; i < heads; i++) { const x = W * (0.1 + 0.8 * i / (heads - 1)); ctx.fillStyle = '#16131f'; ctx.fillRect(x - 9, trussY + 4, 18, 12); }
    const fl = ctx.createLinearGradient(0, floorY, 0, H); fl.addColorStop(0, 'rgba(0,0,0,0)'); fl.addColorStop(1, 'rgba(0,0,0,0.6)'); ctx.fillStyle = fl; ctx.fillRect(0, floorY, W, H - floorY);
    ctx.fillStyle = '#020104'; ctx.strokeStyle = '#020104'; ctx.lineCap = 'round';
    const bpm = beatOn ? window.SEV_BEAT.bpm : 124, bounce = Math.min(1.4, 0.15 + R.speed * 0.8);
    for (const p of crowd) {
      const sc = p.s * Math.min(1.25, H / 380) * Math.max(0.6, Math.min(1, W / 900)), base = H - (2 - p.row) * H * 0.045 + 4;
      const bob = Math.abs(Math.sin(ms / 1000 * bpm / 60 * Math.PI + p.ph)) * 6 * bounce * sc, hy = base - 58 * sc - bob;
      ctx.beginPath(); ctx.ellipse(p.x, hy, 8 * sc, 9.5 * sc, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(p.x - 17 * sc, base); ctx.quadraticCurveTo(p.x - 16 * sc, hy + 14 * sc, p.x, hy + 11 * sc); ctx.quadraticCurveTo(p.x + 16 * sc, hy + 14 * sc, p.x + 17 * sc, base); ctx.fill();
      if (p.hand && bounce > 0.7) { ctx.lineWidth = 5 * sc; ctx.beginPath(); ctx.moveTo(p.x + p.hand * 9 * sc, hy + 16 * sc); ctx.lineTo(p.x + p.hand * 12 * sc, hy - 22 * sc - Math.sin(ms / 1000 * bpm / 60 * Math.PI + p.ph) * 4); ctx.stroke(); }
    }
    requestAnimationFrame(frame);
  };
  const start = () => { if (!running && visible) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
  new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; if (visible) start(); else running = false; })).observe(cv);
  new ResizeObserver(() => { size(); if (reduce) { running = true; frame(4000); running = false; } }).observe(cv);
  size();

  // ---------- Pult-Bedienung ----------
  const F = { dim: $('f-dim'), hue: $('f-hue'), speed: $('f-speed'), haze: $('f-haze'), strobe: $('f-strobe') };
  const show = () => {
    const pct = v => Math.round(v * 100) + '%';
    const out = { dim: pct(S.dim), hue: S.mix ? 'Mix' : (S.sat < 0.2 ? 'Weiß' : Math.round(S.hue) + '°'), speed: S.speed < 0.15 ? 'Stopp' : (S.speed * 62 + 60 | 0) + ' BPM', haze: pct(S.haze), strobe: S.strobe < 0.03 ? 'Aus' : (2 + S.strobe * 14).toFixed(0) + ' Hz' };
    Object.keys(F).forEach(k => { const o = document.querySelector(`[data-out="${k}"]`); if (o) o.textContent = out[k]; });
    document.querySelectorAll('[data-move]').forEach(b => b.classList.toggle('on', b.dataset.move === S.move));
    document.querySelectorAll('[data-scene]').forEach(b => b.classList.toggle('on', b.dataset.scene === scene));
    const bo = $('dk-black'); if (bo) { bo.classList.toggle('on', S.black); bo.setAttribute('aria-pressed', S.black ? 'true' : 'false'); }
    const sc = SCENES[scene], lbl = sc ? sc.label : 'Eigene Show';
    const cta = $('labcta'); if (cta) cta.href = 'kontakt.html?art=' + encodeURIComponent(sc ? sc.art : 'Etwas anderes') + '&paket=' + encodeURIComponent('Lichtshow „' + lbl + '“ vom Lichtpult');
    const txt = $('labtxt'); if (txt) txt.textContent = sc ? `Szene „${lbl}“ geladen – schiebt die Regler und baut eure eigene Show.` : 'Eure eigene Show – genau so können wir sie bei eurem Event umsetzen.';
  };
  const setF = () => { F.dim.value = S.dim * 100; F.hue.value = S.mix ? 360 : S.hue; F.speed.value = S.speed * 50; F.haze.value = S.haze * 100; F.strobe.value = S.strobe * 100; };
  F.dim.addEventListener('input', () => { S.dim = F.dim.value / 100; S.black = false; scene = ''; show(); });
  F.hue.addEventListener('input', () => { const v = +F.hue.value; S.mix = v >= 355; if (!S.mix) { S.hue = v; S.sat = 0.85; } scene = ''; show(); });
  F.speed.addEventListener('input', () => { S.speed = F.speed.value / 50; scene = ''; show(); });
  F.haze.addEventListener('input', () => { S.haze = F.haze.value / 100; scene = ''; show(); });
  F.strobe.addEventListener('input', () => { S.strobe = F.strobe.value / 100; scene = ''; show(); });
  document.querySelectorAll('[data-move]').forEach(b => b.addEventListener('click', () => { S.move = b.dataset.move; scene = ''; show(); }));
  document.querySelectorAll('[data-color]').forEach(b => b.addEventListener('click', () => {
    const c = b.dataset.color; if (c === 'mix') S.mix = true; else if (c === 'white') { S.mix = false; S.hue = 40; S.sat = 0.05; } else { S.mix = false; S.hue = +c; S.sat = 0.85; }
    scene = ''; setF(); show();
  }));
  document.querySelectorAll('[data-scene]').forEach(b => b.addEventListener('click', () => { scene = b.dataset.scene; Object.assign(S, SCENES[scene], { black: false }); setF(); show(); }));
  const bo = $('dk-black'); if (bo) bo.addEventListener('click', () => { S.black = !S.black; show(); });
  setF(); show();
})();
