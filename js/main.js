{
  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const occ = ['Hochzeiten','Geburtstage','Firmenfeiern','Weihnachtsfeiern','Maturabälle','Vereinsfeste','Zeltfeste','Faschingsfeste','Partys & Clubnächte','Firmenpräsentationen'];

  // Navigation: Hintergrund beim Scrollen, Fortschrittsbalken, Burger-Menü
  const nav = $('nav'), bar = $('progress');
  const steps = [...document.querySelectorAll('.steps')];
  const onScroll = () => {
    nav.classList.toggle('solid', scrollY > 40);
    const h = document.documentElement.scrollHeight - innerHeight;
    const pct = h > 0 ? scrollY / h * 100 : 0;
    if (bar) bar.style.width = pct + '%';
    timeline();
  };
  function timeline() {
    steps.forEach(st => {
      const r = st.getBoundingClientRect(), kids = [...st.children].filter(c => c.tagName === 'DIV'), n = kids.length;
      const vh = innerHeight, atEnd = scrollY + vh >= document.documentElement.scrollHeight - 4;
      const pin = innerWidth > 860 && st.closest('.pin');
      let raw;
      if (pin) { const pr = pin.getBoundingClientRect(); raw = (-pr.top + vh * 0.1) / ((pr.height - vh) * 0.7); } // Abschnitt bleibt stehen, Linie wandert beim Scrollen
      else raw = (vh * 0.9 - r.top) / (r.height + vh * 0.5);   // Handy: langsam über fast 2 Bildschirmhöhen
      if (atEnd && r.top < vh) raw = 1;
      if (reduce) raw = 1;
      // schrittweise: Linie springt nicht, sondern fährt langsam zum nächsten Schritt
      const reached = raw <= 0 ? -1 : Math.min(n - 1, Math.floor(raw * (n - 1) + 0.0001));
      if (st._reached === reached) return;
      const up = reached > (st._reached ?? -1); st._reached = reached;
      st.style.setProperty('--p', reached <= 0 ? (reached === 0 ? 0 : 0) : (reached / (n - 1)).toFixed(3));
      (st._t || []).forEach(clearTimeout); st._t = [];
      kids.forEach((k, i) => {
        if (i <= reached) {
          if (!k.classList.contains('on')) st._t.push(setTimeout(() => k.classList.add('on'), up && i > 0 ? 1000 : 0));
        } else k.classList.remove('on');
      });
    });
  }

  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  // Intro überspringen per Klick/Taste
  if (document.documentElement.classList.contains('introplay')) {
    const skip = () => document.documentElement.classList.add('skip');
    addEventListener('pointerdown', skip, { once: true }); addEventListener('keydown', skip, { once: true });
  }
  const burger = $('burger'), links = $('links');
  if (burger) burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('menu-open', open);
  });
  const closeMenu = () => { if (!links || !links.classList.contains('open')) return; links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); };
  if (links) links.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  // Laufband
  if ($('ticker')) { const tk = occ.map(o => `<span>${o}</span>`).join(''); $('ticker').innerHTML = tk + tk; }

  // Orte
  if ($('towns')) {
    const towns = ['Ebensee','Gmunden','Bad Ischl','Altmünster','Traunkirchen','Vöcklabruck','Attersee','St. Wolfgang','Wels','Linz'];
    $('towns').innerHTML = towns.map((t, i) => `<span${i ? '' : ' class="home"'}>${t}</span>`).join('');
  }

  // Jahr im Footer
  document.querySelectorAll('.yr').forEach(el => el.textContent = new Date().getFullYear());

  // Equalizer
  document.querySelectorAll('.eq').forEach(eq => {
    const n = innerWidth < 600 ? 28 : 64;
    eq.innerHTML = Array.from({length: n}, (_, i) => {
      const c = 1 - Math.abs(i - n / 2) / (n / 2);
      return `<i style="--h:${(0.25 + c * 0.75).toFixed(2)};animation-duration:${(0.45 + ((i * 37) % 7) / 10).toFixed(2)}s;animation-delay:-${((i * 13) % 10) / 10}s"></i>`;
    }).join('');
  });

  // Violette Moving Heads (nur Startseite)
  const cv = $('beams');
  if (cv) {
    const ctx = cv.getContext('2d');
    let W = 0, H = 0, running = true, mx = 0, my = 0, last = -1e9, fw = 0;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const heroEl = cv.closest('header') || cv.parentElement;
    if (fine) heroEl.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; last = performance.now(); });
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    const beam = (x, y, ang, len, spread, col, a) => {
      const dx = Math.sin(ang), dy = Math.cos(ang), ex = x + dx * len, ey = y + dy * len;
      const px = Math.cos(ang) * len * spread, py = -Math.sin(ang) * len * spread;
      const g = ctx.createLinearGradient(x, y, ex, ey);
      g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 2, y); ctx.lineTo(ex - px, ey - py); ctx.lineTo(ex + px, ey + py); ctx.lineTo(x + 2, y); ctx.fill();
      const r = ctx.createRadialGradient(x, y, 0, x, y, 22);
      r.addColorStop(0, `rgba(255,255,255,${Math.min(1, a * 2.2)})`); r.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = r; ctx.beginPath(); ctx.arc(x, y, 22, 0, 7); ctx.fill();
    };
    const frame = ms => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
      fw += ((ms - last < 1600 ? 1 : 0) - fw) * 0.06;
      const heads = W < 600 ? 4 : 6, beat = 0.5 + 0.5 * Math.cos(t * Math.PI * 2 * 2.1), mode = Math.floor(t / 7) % 3;
      for (let i = 0; i < heads; i++) {
        const x = W * (i + 0.5) / heads;
        const ang = mode === 0 ? Math.sin(t * 0.9 + i * 0.8) * 0.5 : mode === 1 ? Math.sin(t * 1.15) * 0.45 * (i % 2 ? 1 : -1) : (x < W / 2 ? 1 : -1) * (0.2 + 0.22 * Math.sin(t * 1.3));
        const tgt = Math.max(-1, Math.min(1, Math.atan2(mx - x, Math.max(40, my)))) + Math.sin(t * 2 + i) * 0.04;
        const aa = ang + (tgt - ang) * fw;
        beam(x, 0, aa, H * 1.2, 0.1, i % 2 ? '139,92,246' : '200,180,255', 0.12 + 0.12 * beat);
      }
      const fg = ctx.createRadialGradient(W / 2, H, 0, W / 2, H, W * 0.55);
      fg.addColorStop(0, `rgba(139,92,246,${0.12 + 0.12 * beat})`); fg.addColorStop(1, 'rgba(139,92,246,0)');
      ctx.fillStyle = fg; ctx.fillRect(0, 0, W, H);
      if (running && !reduce) requestAnimationFrame(frame);
    };
    new ResizeObserver(() => { size(); if (reduce) frame(3000); }).observe(cv);
    new IntersectionObserver(es => es.forEach(e => { const was = running; running = e.isIntersecting; if (running && !was && !reduce) requestAnimationFrame(frame); })).observe(cv);
    size(); requestAnimationFrame(frame);
  }

  // OpenStreetMap erst nach Klick
  const osm = $('osm');
  if (osm) osm.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.title = 'OpenStreetMap: Ebensee am Traunsee und Umgebung'; f.loading = 'lazy';
    f.src = 'https://www.openstreetmap.org/export/embed.html?bbox=13.35%2C47.62%2C14.2%2C48.05&layer=mapnik&marker=47.8086%2C13.7700';
    $('map').replaceChildren(f);
    osm.textContent = 'Größere Karte öffnen';
    osm.onclick = () => { location.href = 'https://www.openstreetmap.org/?mlat=47.8086&mlon=13.7700#map=11/47.81/13.77'; };
  }, { once: true });

  // Lichtschein auf Karten
  document.querySelectorAll('.tile, .pkc, .teaser a').forEach(t => t.addEventListener('pointermove', e => {
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));

  // Einblenden
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => rv.observe(el));

  // Kontaktformular -> office@ (über FormSubmit)
  const f = $('f');
  if (f) {
    const sel = $('t');
    sel.innerHTML = ['Bitte wählen', ...occ, 'Etwas anderes'].map(o => `<option>${o}</option>`).join('');
    const q = new URLSearchParams(location.search);
    if (q.get('art') && occ.includes(q.get('art'))) sel.value = q.get('art');
    if (q.get('paket')) $('m').value = 'Interesse am Paket „' + q.get('paket').slice(0, 40) + '“. ';
    if (q.get('gaeste') && /^\d{1,4}$/.test(q.get('gaeste'))) $('g').value = q.get('gaeste');
    // Auswahl aus dem Preisrechner: als Box über dem Formular zeigen und eigens mitschicken
    const konfig = (q.get('konfig') || '').slice(0, 700);
    if (konfig) {
      const box = document.createElement('div');
      box.className = 'cxin';
      const preis = (konfig.match(/Richtpreis ca\. ([\d.]+ €)/) || [])[1];
      box.innerHTML = '<span class="k">Eure Auswahl aus dem Preisrechner</span>' + (preis ? '<b class="p">ca. ' + preis + '</b>' : '') +
        '<p></p><a href="pakete.html#rechner">Auswahl ändern</a>';
      box.querySelector('p').textContent = konfig.replace(/^Preisrechner: /, '').replace(/ Richtpreis ca\. [\d.]+ €\.$/, '');
      f.prepend(box);
      $('m').placeholder = 'Noch Wünsche? Z. B. Location, Musikrichtung, besondere Programmpunkte …';
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) setTimeout(() => $('n').focus({ preventScroll: true }), 900);
      setTimeout(() => f.scrollIntoView({ behavior: 'smooth', block: 'start' }), 700);
    }
    const ENDPOINT = 'https://formsubmit.co/ajax/9a01ccdd92ead2db4255de3d1ce95d18';
    const ok = $('ok'), btn = $('sendbtn'), val = id => $(id).value.trim();
    f.addEventListener('submit', async e => {
      e.preventDefault();
      ok.classList.add('on');
      const nm = val('n'), c = val('c');
      if (!nm || !c) { ok.textContent = 'Bitte gebt zumindest Name und E-Mail oder Telefon an.'; return; }
      if (val('hp')) return;
      const data = { Name: nm, Kontakt: c, Art: val('t'), Datum: val('d'), Ort: val('o'), Gaeste: val('g'), Nachricht: val('m'),
        _subject: (konfig ? 'Neue Anfrage (Preisrechner' + ((konfig.match(/Richtpreis ca\. ([\d.]+ €)/) || [])[1] ? ', ca. ' + konfig.match(/Richtpreis ca\. ([\d.]+ €)/)[1] : '') + '): ' : 'Neue Anfrage über die Website: ') + nm, _template: 'table', _captcha: 'false' };
      if (konfig) data.Preisrechner = konfig;
      if (c.includes('@')) { data.email = c; data._replyto = c; }
      btn.disabled = true; btn.textContent = 'Wird gesendet …'; ok.textContent = '';
      // Zusätzlich in den Admin-Bereich (SEV Büro) speichern – darf nur einfügen, nichts lesen
      const toInt = v => { const n = parseInt(String(v || '').replace(/\D/g, ''), 10); return Number.isFinite(n) ? n : null; };
      const row = { name: nm.slice(0, 120), kontakt: c.slice(0, 160), art: data.Art && data.Art !== 'Bitte wählen' ? data.Art.slice(0, 60) : null,
        datum: /^\d{4}-\d{2}-\d{2}$/.test(data.Datum) ? data.Datum : null, ort: data.Ort ? data.Ort.slice(0, 160) : null,
        gaeste: toInt(data.Gaeste), nachricht: data.Nachricht ? data.Nachricht.slice(0, 3000) : null,
        preisrechner: konfig ? konfig.slice(0, 1200) : null, richtpreis: konfig ? toInt((konfig.match(/Richtpreis ca\. ([\d.]+) €/) || [])[1]) : null };
      if (row.gaeste !== null && row.gaeste > 20000) row.gaeste = null;
      const dbSave = fetch('https://azzeusqbuhzpskrubybx.supabase.co/rest/v1/anfragen', { method: 'POST',
        headers: { 'apikey': 'sb_publishable_3twP7nF_m4Ch9u-FlVONwA_Q8RCW_AE', 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
        body: JSON.stringify(row) }).then(r => r.ok).catch(() => false);
      try {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) });
        const j = await r.json().catch(() => ({}));
        if ((!r.ok || j.success === 'false' || j.success === false) && !(await dbSave)) throw new Error('fail');
        ok.textContent = 'Danke, ' + nm + '! Eure Anfrage ist bei uns angekommen. Wir melden uns innerhalb von 24 Stunden.';
        f.reset();
      } catch (err) {
        // Notfall: Anfrage fertig ausgefüllt per WhatsApp oder E-Mail weiterschicken – geht immer
        const txt = ['Neue Anfrage über die Website', 'Name: ' + nm, 'Kontakt: ' + c, 'Art: ' + data.Art, 'Datum: ' + data.Datum, 'Ort: ' + data.Ort, 'Gäste: ' + data.Gaeste, 'Nachricht: ' + data.Nachricht, 'Preisrechner: ' + (data.Preisrechner || '')].filter(l => !/: (Bitte wählen)?$/.test(l)).join('\n');
        ok.innerHTML = 'Der Versand hat gerade nicht geklappt – mit einem Klick geht es trotzdem:'
          + '<span class="alt"><a class="btn main" target="_blank" rel="noopener" href="https://wa.me/436641025354?text=' + encodeURIComponent(txt) + '">Per WhatsApp senden</a>'
          + '<a class="btn" href="mailto:office@eventvision-schallwerk.at?subject=' + encodeURIComponent('Anfrage: ' + nm) + '&body=' + encodeURIComponent(txt) + '">Per E-Mail senden</a></span>';
      } finally { btn.disabled = false; btn.textContent = 'Anfrage senden'; }
    });
  }
}

// Parallax für Seitenköpfe + 3D-Neigung der Karten
(() => {
  const red = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (red) return;
  const px = document.querySelectorAll('[data-px]');
  if (px.length) {
    let tick = false;
    const run = () => { const y = scrollY; px.forEach(el => { if (y < innerHeight * 1.2) el.style.transform = `translate3d(0,${y * 0.28}px,0)`; }); tick = false; };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  }
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('.teaser a, .pkc').forEach(el => {
    el.classList.add('tilt');
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(1000px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-4px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
})();

// Apple-Style: Abschnitte bleiben stehen, Inhalt läuft mit dem Scrollen
(() => {
  const secs = [...document.querySelectorAll('[data-pin]')];
  if (!secs.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const clamp = v => Math.min(1, Math.max(0, v));
  secs.forEach(s => { if (s.dataset.pin === 'scrub') s._w = [...s.querySelectorAll('.w')]; if (s.dataset.pin === 'hs') { s._t = s.querySelector('.htrack'); s._b = s.querySelector('.hbar'); } });
  let tick = false;
  const run = () => {
    tick = false;
    const vh = innerHeight;
    secs.forEach(s => {
      const r = s.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) return;
      const p = clamp(-r.top / (r.height - vh));
      const kind = s.dataset.pin;
      if (kind === 'scrub') {
        const n = s._w.length, lit = Math.round(clamp(p * 1.25 - 0.05) * n);
        s._w.forEach((w, i) => { w.classList.toggle('lit', i < lit); w.classList.toggle('hot', i < lit && i >= lit - 3 && lit < n); });
      } else if (kind === 'zoom') {
        const z = clamp(p / 0.6), e = 1 - Math.pow(1 - z, 3), t = clamp((p - 0.5) / 0.3);
        s.style.setProperty('--zy', (22 * (1 - e)).toFixed(2)); s.style.setProperty('--zx', ((innerWidth < 700 ? 8 : 26) * (1 - e)).toFixed(2));
        s.style.setProperty('--zr', (32 * (1 - e)).toFixed(1)); s.style.setProperty('--z', e.toFixed(3)); s.style.setProperty('--t', t.toFixed(3));
      } else if (kind === 'hs') {
        const max = s._t.scrollWidth - innerWidth, q = clamp((p - 0.05) / 0.9);
        s._t.style.transform = `translate3d(${(-max * q).toFixed(1)}px,0,0)`;
        s._b.style.setProperty('--hp', q.toFixed(3));
      }
    });
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run); run();
})();

// Hover-Effekte: Lichtschein folgt der Maus, magnetische Buttons, leichte Neigung
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.ctaband, .person, .hcard, details, form#f, .facts>div, .gtrack figure, .steps>div, .km, .box').forEach(el => {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    const sp = document.createElement('span'); sp.className = 'spot'; sp.setAttribute('aria-hidden', 'true');
    el.appendChild(sp); el.classList.add('has-spot');
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); sp.style.setProperty('--mx', (e.clientX - r.left) + 'px'); sp.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  });
  document.querySelectorAll('.btn, .links .cta, .wa').forEach(b => {
    b.classList.add('mag');
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; b.style.transform = `translate(${(x * 0.22).toFixed(1)}px,${(y * 0.3).toFixed(1)}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
  document.querySelectorAll('.ctaband, .person').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(1400px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`; });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });
})();

// Seitenübergang: violetter Lichtvorhang beim Wechsel zwischen den Seiten
(() => {
  const html = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { html.classList.remove('pt-enter'); return; }
  if (html.classList.contains('pt-enter')) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      html.classList.add('pt-out');
      setTimeout(() => html.classList.remove('pt-enter', 'pt-out'), 800);
    }));
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin) return;
    if (u.pathname === location.pathname && u.search === location.search) return; // gleiche Seite / Anker
    if (!/(\.html|\/)$/.test(u.pathname)) return;
    e.preventDefault();
    try { sessionStorage.setItem('sevPT', '1'); } catch (_) {}
    html.classList.add('pt-leave');
    setTimeout(() => { location.href = u.href; }, 520);
  });
  addEventListener('pageshow', ev => { if (ev.persisted) html.classList.remove('pt-leave', 'pt-enter', 'pt-out'); });
})();
