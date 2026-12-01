// Licht-Konfigurator: kleiner Saal mit Truss, Moving Heads, Nebel und Crowd
(() => {
  const cv = document.getElementById('lab');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const MOODS = {
    hochzeit: { label: 'Hochzeit', art: 'Hochzeiten', cols: [[255, 196, 150], [255, 150, 200], [255, 232, 205]], up: [255, 170, 120], speed: 0.28, mode: 'soft', width: 0.16, haze: 0.55, bounce: 0.25, strobe: 0,
      text: 'Warmes Licht, sanfte Bewegungen, goldene Uplights an den Wänden – romantisch und edel.' },
    party: { label: 'Party', art: 'Geburtstage', cols: [[139, 92, 246], [236, 72, 153], [59, 130, 246]], up: [139, 92, 246], speed: 1, mode: 'sweep', width: 0.1, haze: 0.8, bounce: 1, strobe: 0,
      text: 'Bunte Moving Heads im Takt, Nebel und volle Tanzfläche – perfekt für Geburtstage und Feste.' },
    club: { label: 'Club', art: 'Partys & Clubnächte', cols: [[255, 255, 255], [139, 92, 246], [255, 50, 90]], up: [255, 40, 80], speed: 1.9, mode: 'fan', width: 0.05, haze: 1, bounce: 1.5, strobe: 1,
      text: 'Scharfe Beams, Strobe-Akzente und dichter Nebel – Clubfeeling für Maturabälle und Partys.' },
    firma: { label: 'Firmenfeier', art: 'Firmenfeiern', cols: [[205, 222, 255], [139, 92, 246], [170, 200, 255]], up: [110, 140, 255], speed: 0.18, mode: 'cross', width: 0.12, haze: 0.4, bounce: 0.15, strobe: 0,
      text: 'Kühles, elegantes Licht mit Firmenfarben-Akzenten – stilvoll für Feiern und Präsentationen.' }
  };

  let W = 0, H = 0, DPR = 1, running = false, visible = false;
  let cur = null, tgt = MOODS.party, fog = true;
  const lerp = (a, b, k) => a + (b - a) * k;
  const mix = (A, B, k) => A.map((v, i) => lerp(v, B[i], k));
  const clone = m => ({ cols: m.cols.map(c => c.slice()), up: m.up.slice(), speed: m.speed, width: m.width, haze: m.haze, bounce: m.bounce, strobe: m.strobe, mode: m.mode });
  cur = clone(tgt);

  // Nebel-Textur einmal erzeugen
  const fogC = document.createElement('canvas'); fogC.width = 512; fogC.height = 256;
  (() => {
    const f = fogC.getContext('2d');
    for (let i = 0; i < 70; i++) {
      const x = Math.random() * 512, y = Math.random() * 256, r = 40 + Math.random() * 110;
      const g = f.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0.035)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      f.fillStyle = g; f.beginPath(); f.arc(x, y, r, 0, 7); f.fill();
    }
  })();

  // Crowd einmal erzeugen
  let crowd = [];
  const makeCrowd = () => {
    crowd = []; const n = Math.round(W / (W < 600 ? 15 : 22));
    for (let row = 0; row < 3; row++)
      for (let i = 0; i < n; i++)
        crowd.push({ x: (i + Math.random() * 0.8) / n * W * 1.05 - W * 0.02, row, s: 0.8 + Math.random() * 0.35 + row * 0.18, ph: Math.random() * 6.28, hand: Math.random() < 0.28 ? (Math.random() < 0.5 ? -1 : 1) : 0 });
    crowd.sort((a, b) => a.row - b.row);
  };

  const size = () => {
    DPR = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); ctx.setTransform(DPR, 0, 0, DPR, 0, 0); makeCrowd();
  };

  const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

  const beam = (x, y, ang, len, spread, col, a) => {
    const dx = Math.sin(ang), dy = Math.cos(ang);
    for (let k = 0; k < 3; k++) {
      const sp = spread * (0.55 + k * 0.55), al = a / (1 + k * 1.3), ex = x + dx * len, ey = y + dy * len;
      const px = dy * len * sp, py = -dx * len * sp;
      const g = ctx.createLinearGradient(x, y, ex, ey);
      g.addColorStop(0, rgba(col, al)); g.addColorStop(0.55, rgba(col, al * 0.45)); g.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 3, y); ctx.lineTo(ex - px, ey - py); ctx.lineTo(ex + px, ey + py); ctx.lineTo(x + 3, y); ctx.closePath(); ctx.fill();
    }
    const hs = ctx.createRadialGradient(x, y, 0, x, y, 16);
    hs.addColorStop(0, `rgba(255,255,255,${Math.min(1, a * 3)})`); hs.addColorStop(0.4, rgba(col, a * 1.5)); hs.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = hs; ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.fill();
  };

  const pool = (x, y, rx, col, a) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.22);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill(); ctx.restore();
  };

  let last = 0, flash = 0, nextStrobe = 0;
  const frame = ms => {
    if (!running) return;
    const t = ms / 1000, dt = Math.min(0.05, (ms - last) / 1000 || 0.016); last = ms;
    // weich zur neuen Stimmung überblenden
    const k = Math.min(1, dt * 2.6);
    cur.cols = cur.cols.map((c, i) => mix(c, tgt.cols[i], k)); cur.up = mix(cur.up, tgt.up, k);
    ['speed', 'width', 'haze', 'bounce', 'strobe'].forEach(p => cur[p] = lerp(cur[p], tgt[p], k));
    cur.mode = tgt.mode;
    const beat = window.SEV_BEAT && window.SEV_BEAT.on ? window.SEV_BEAT.level() : 0.5 + 0.5 * Math.cos(t * Math.PI * 2 * (cur.speed * 1.05 + 0.4));

    const floorY = H * 0.74, trussY = H * 0.13;
    // Raum
    ctx.globalCompositeOperation = 'source-over';
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#05040a'); bg.addColorStop(0.7, '#0b0915'); bg.addColorStop(1, '#040308');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    // Uplights an der Rückwand
    ctx.globalCompositeOperation = 'lighter';
    const ups = W < 600 ? 5 : 8;
    for (let i = 0; i < ups; i++) {
      const x = (i + 0.5) / ups * W, g = ctx.createLinearGradient(0, floorY, 0, floorY - H * 0.55);
      g.addColorStop(0, rgba(cur.up, 0.16)); g.addColorStop(0.6, rgba(cur.up, 0.04)); g.addColorStop(1, rgba(cur.up, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - W * 0.012, floorY); ctx.lineTo(x - W * 0.035, floorY - H * 0.5); ctx.lineTo(x + W * 0.035, floorY - H * 0.5); ctx.lineTo(x + W * 0.012, floorY); ctx.fill();
    }
    // DJ-Pult mit Logo-Glow
    ctx.globalCompositeOperation = 'source-over';
    const bw = Math.min(220, W * 0.28), bx = W / 2 - bw / 2, by = floorY - H * 0.13;
    ctx.fillStyle = '#07060c'; ctx.fillRect(bx, by, bw, H * 0.13);
    ctx.globalCompositeOperation = 'lighter';
    const lg = ctx.createLinearGradient(bx, 0, bx + bw, 0); lg.addColorStop(0, 'rgba(139,92,246,0)'); lg.addColorStop(0.5, `rgba(139,92,246,${0.35 + beat * 0.3})`); lg.addColorStop(1, 'rgba(139,92,246,0)');
    ctx.fillStyle = lg; ctx.fillRect(bx, by, bw, 3);
    // Beams
    const heads = W < 600 ? 4 : 6, len = floorY - trussY + H * 0.05;
    for (let i = 0; i < heads; i++) {
      const x = W * (0.1 + 0.8 * i / (heads - 1)), side = x < W / 2 ? 1 : -1, s = cur.speed;
      let ang;
      if (cur.mode === 'soft') ang = Math.sin(t * s * 1.4 + i * 0.9) * 0.16 + side * 0.08;
      else if (cur.mode === 'sweep') ang = Math.sin(t * s * 2.2 + i * 0.7) * 0.55;
      else if (cur.mode === 'fan') ang = (i - (heads - 1) / 2) / heads * 1.4 * Math.sin(t * s * 1.6) + Math.sin(t * s * 3.3) * 0.08;
      else ang = side * (0.32 + 0.06 * Math.sin(t * s * 2 + i));
      const col = cur.cols[i % 3], a = (0.08 + 0.16 * cur.haze * (fog ? 1 : 0.35)) * (0.75 + 0.5 * beat);
      beam(x, trussY + 10, ang, len / Math.cos(ang), cur.width, col, a);
      const fx = x + Math.tan(ang) * (floorY - trussY);
      pool(fx, floorY + H * 0.02, W * 0.09, col, 0.22 + 0.18 * beat);
    }
    // farbiger Dunst im Raum
    if (fog) { const hz = ctx.createRadialGradient(W / 2, floorY, 0, W / 2, floorY, W * 0.7); hz.addColorStop(0, rgba(cur.cols[0], 0.12 * cur.haze)); hz.addColorStop(1, rgba(cur.cols[1], 0)); ctx.fillStyle = hz; ctx.fillRect(0, 0, W, H); }
    // Nebel
    if (fog) {
      ctx.globalAlpha = 0.25 + cur.haze * 0.35;
      const off = (t * 14) % W;
      ctx.drawImage(fogC, -off, H * 0.15, W * 1.05, H * 0.75); ctx.drawImage(fogC, W - off, H * 0.15, W * 1.05, H * 0.75);
      ctx.globalAlpha = 1;
    }
    // Truss mit Scheinwerfern
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = '#2a2638'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W * 0.05, trussY); ctx.lineTo(W * 0.95, trussY); ctx.moveTo(W * 0.05, trussY + 8); ctx.lineTo(W * 0.95, trussY + 8); ctx.stroke();
    ctx.lineWidth = 1; ctx.beginPath();
    for (let x = W * 0.05; x < W * 0.95; x += 12) { ctx.moveTo(x, trussY); ctx.lineTo(x + 6, trussY + 8); ctx.lineTo(x + 12, trussY); }
    ctx.stroke();
    for (let i = 0; i < heads; i++) { const x = W * (0.1 + 0.8 * i / (heads - 1)); ctx.fillStyle = '#16131f'; ctx.fillRect(x - 9, trussY + 4, 18, 12); }
    // Boden-Reflex
    const fl = ctx.createLinearGradient(0, floorY, 0, H); fl.addColorStop(0, 'rgba(20,16,34,0.0)'); fl.addColorStop(1, 'rgba(0,0,0,0.6)');
    ctx.fillStyle = fl; ctx.fillRect(0, floorY, W, H - floorY);
    // Crowd-Silhouetten
    ctx.fillStyle = '#020104';
    const bpm = window.SEV_BEAT && window.SEV_BEAT.on ? window.SEV_BEAT.bpm : 124 * Math.max(0.4, cur.speed);
    for (const p of crowd) {
      const sc = p.s * Math.min(1.25, H / 380) * Math.max(0.6, Math.min(1, W / 900)), base = H - (2 - p.row) * H * 0.045 + 4;
      const bob = Math.abs(Math.sin(t * bpm / 60 * Math.PI + p.ph)) * 6 * cur.bounce * sc;
      const hy = base - 58 * sc - bob;
      ctx.beginPath(); ctx.ellipse(p.x, hy, 8 * sc, 9.5 * sc, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(p.x - 17 * sc, base); ctx.quadraticCurveTo(p.x - 16 * sc, hy + 14 * sc, p.x, hy + 11 * sc); ctx.quadraticCurveTo(p.x + 16 * sc, hy + 14 * sc, p.x + 17 * sc, base); ctx.fill();
      if (p.hand && cur.bounce > 0.6) {
        const hx = p.x + p.hand * 12 * sc, up = hy - 22 * sc - Math.sin(t * bpm / 60 * Math.PI + p.ph) * 4;
        ctx.lineWidth = 5 * sc; ctx.lineCap = 'round'; ctx.strokeStyle = '#020104';
        ctx.beginPath(); ctx.moveTo(p.x + p.hand * 9 * sc, hy + 16 * sc); ctx.lineTo(hx, up); ctx.stroke();
      }
    }
    // Strobe
    if (cur.strobe > 0.5 && t > nextStrobe) { flash = 1; nextStrobe = t + 1.6 + Math.random() * 2.2; }
    if (flash > 0.01) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,255,255,${flash * 0.28})`; ctx.fillRect(0, 0, W, H); flash *= 0.72; }
    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(frame);
  };

  const start = () => { if (!running && visible) { running = true; requestAnimationFrame(frame); } };
  new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; if (visible) start(); else running = false; })).observe(cv);
  new ResizeObserver(() => { size(); if (reduce) { running = true; frame(4000); running = false; } }).observe(cv);
  size();

  // Bedienung
  const btns = [...document.querySelectorAll('[data-mood]')], txt = document.getElementById('labtxt'), cta = document.getElementById('labcta'), fogBtn = document.getElementById('labfog');
  const pick = key => {
    tgt = MOODS[key];
    btns.forEach(b => { const on = b.dataset.mood === key; b.classList.toggle('on', on); b.setAttribute('aria-checked', on ? 'true' : 'false'); });
    if (txt) txt.textContent = tgt.text;
    if (cta) cta.href = 'kontakt.html?art=' + encodeURIComponent(tgt.art) + '&paket=' + encodeURIComponent('Lichtstimmung ' + tgt.label);
    if (reduce) { cur = clone(tgt); running = true; frame(4000); running = false; }
  };
  btns.forEach(b => b.addEventListener('click', () => pick(b.dataset.mood)));
  if (fogBtn) fogBtn.addEventListener('click', () => { fog = !fog; fogBtn.setAttribute('aria-pressed', fog ? 'true' : 'false'); fogBtn.classList.toggle('on', fog); });
  pick('party');
})();
