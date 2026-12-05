/* Schallwerk Eventvision – Preisrechner
   ----------------------------------------------------------------
   PREISE ANPASSEN: alles steht im Block "PREISE" direkt hier unten.
   Die Standard-Einstellungen sind so gewählt, dass die alten Pakete
   ergeben: Party 1.400 €, Hochzeit 2.620 €, Großes Event (300 Gäste, 8 h, Strom) 4.910 €.
*/
(() => {
  const form = document.getElementById('cx');
  if (!form) return;

  // ===================== PREISE =====================
  const PREISE = {
    djBasis: 690,          // DJ inkl. der ersten 5 Stunden
    djBasisStunden: 5,
    djStunde: 120,          // jede weitere Stunde
    pa: [                  // Anlage nach Gästezahl
      { bis: 100,  preis: 390,  name: 'Kompakte Anlage',  txt: 'zwei starke Boxen – perfekt bis ca. 100 Gäste.' },
      { bis: 200,  preis: 670,  name: 'PA mit Subwoofer', txt: 'voller Bass für bis zu 200 Gäste.' },
      { bis: 400,  preis: 1310, name: 'Große PA',         txt: 'mehrere Subwoofer, Druck bis in die letzte Reihe – bis 400 Gäste.' },
      { bis: 1e9,  preis: 1930, name: 'Festival-PA',      txt: 'viel Leistung und Reserve für 400+ Gäste und große Zelte.' }
    ],
    licht: { 1: 320, 2: 530, 3: 1230 },
    lichtName: { 1: 'Partylicht', 2: 'Lichtshow + Ambiente', 3: 'Große Lichtshow' },
    planungKlein: 370,     // Vorgespräch & Ablaufplan
    planungGross: 530,     // ab "grossAb" Gästen: komplette Planung & Betreuung
    grossAb: 250,
    techniker: 350,        // Technik-Betreuung vor Ort, automatisch ab "grossAb" Gästen
    mikro: 70,             // jedes zusätzliche Funkmikro
    outdoor: 210,          // Wetterschutz, Abdeckungen, mehr Reserve
    anfahrt: { skg: 0, ooe: 160, weit: null }, // null = nach Absprache
    spanneUnten: 0.95,
    spanneOben: 1.08
  };

  const EXTRAS = [
    { id: 'planung', name: s => s.g > PREISE.grossAb ? 'Komplette Planung & Betreuung' : 'Vorgespräch & Ablaufplan',
      txt: s => s.g > PREISE.grossAb ? 'Wir planen Technik, Strom, Zeiten und Abläufe mit euch und dem Veranstalter.' : 'Wir treffen uns, planen Einzug, Reden, Spiele und den ersten Tanz minutengenau.',
      preis: s => s.g > PREISE.grossAb ? PREISE.planungGross : PREISE.planungKlein },
    { id: 'trauung', nur: ['hochzeit'], name: 'Trauung beschallen', txt: 'Eigene kleine Anlage bei der Zeremonie, Funkmikro für die Trauung und eure Einzugsmusik.', preis: 440 },
    { id: 'empfang', nur: ['hochzeit', 'firma'], name: 'Sektempfang mit Musik', txt: 'Lockere Hintergrundmusik am Empfang oder beim Essen – getrennt vom Saal.', preis: 210 },
    { id: 'bodennebel', nur: ['hochzeit', 'ball'], name: 'Bodennebel zum Eröffnungstanz', txt: 'Ihr tanzt auf Wolken – der Foto-Moment des Abends.', preis: 160 },
    { id: 'uplights', name: 'Ambiente-Uplights', txt: 'Der ganze Saal leuchtet in eurer Farbe – Wände, Säulen, Deko.', preis: 210, inkl: s => s.l >= 2 },
    { id: 'hazer', name: 'Hazer für sichtbare Strahlen', txt: 'Feiner Dunst, damit die Lichtstrahlen in der Luft stehen.', preis: 110, inkl: s => s.l >= 3 },
    { id: 'strom', name: 'Stromversorgung vom Elektriker', txt: 'Chrisi ist Elektriker: eigene Stromverteilung, sauber abgesichert – wichtig bei Zelt und Open Air.', preis: 440,
      empf: s => s.loc === 'aussen' || s.g > PREISE.grossAb },
    { id: 'beamer', nur: ['hochzeit', 'firma', 'ball'], name: 'Beamer & Leinwand', txt: 'Für Präsentationen, Fotoshows oder eure Geschichte in Bildern.', preis: 260 },
    { id: 'live', name: 'Technik für Band oder Live-Act', txt: 'Mischpult, Monitore und ein Techniker, der den Live-Sound fährt.', preis: 440 }
  ];

  const ANLASS = {
    hochzeit:   { name: 'Hochzeit',                  art: 'Hochzeiten',     g: 120, start: 18, h: 8, l: 2, loc: 'innen',  ex: ['planung'] },
    geburtstag: { name: 'Geburtstag & Party',        art: 'Geburtstage',    g: 80,  start: 20, h: 5, l: 1, loc: 'innen',  ex: [] },
    firma:      { name: 'Firmen- & Weihnachtsfeier', art: 'Firmenfeiern',   g: 100, start: 19, h: 5, l: 2, loc: 'innen',  ex: ['planung'] },
    ball:       { name: 'Ball & Maturaball',         art: 'Maturabälle',    g: 400, start: 20, h: 7, l: 3, loc: 'innen',  ex: ['planung'] },
    zelt:       { name: 'Zelt- & Vereinsfest',       art: 'Zeltfeste',      g: 500, start: 20, h: 6, l: 3, loc: 'aussen', ex: ['planung', 'strom'] },
    fasching:   { name: 'Fasching & Clubnacht',      art: 'Faschingsfeste', g: 300, start: 20, h: 6, l: 3, loc: 'innen',  ex: ['planung'] }
  };
  const REGION = { skg: 'Salzkammergut', ooe: 'Rest von OÖ', weit: 'außerhalb von OÖ' };
  // ==================================================

  const $ = id => document.getElementById(id);
  const val = n => (form.querySelector(`[name="${n}"]:checked`) || {}).value;
  const eur = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const r10 = n => Math.round(n / 10) * 10;
  const hhmm = h => String(((h % 24) + 24) % 24).padStart(2, '0') + ':00';
  const fn = (x, s) => typeof x === 'function' ? x(s) : x;

  let mics = 2, chosen = new Set(ANLASS.hochzeit.ex), touched = new Set();

  // Lichtpreise in die Karten schreiben
  form.querySelectorAll('[data-lp]').forEach(e => { e.textContent = eur(PREISE.licht[e.dataset.lp]) + ' €'; });

  const set = (name, v) => { const i = form.querySelector(`[name="${name}"][value="${v}"]`); if (i) i.checked = true; };
  const micIncl = a => a === 'geburtstag' ? 1 : 2;

  function applyAnlass(a, keep) {
    const d = ANLASS[a];
    if (!keep) {
      $('cx-g').value = d.g; $('cx-h').value = d.h;
      set('start', d.start); set('licht', d.l); set('location', d.loc);
      mics = micIncl(a); chosen = new Set(d.ex); touched.clear();
    }
  }

  function state() {
    const a = val('anlass');
    return { a, g: +$('cx-g').value, h: +$('cx-h').value, start: +val('start'), l: +val('licht'), loc: val('location'), reg: val('region') };
  }

  function renderExtras(s) {
    const box = $('cx-extras');
    const list = EXTRAS.filter(x => !x.nur || x.nur.includes(s.a));
    box.innerHTML = list.map(x => {
      const inkl = x.inkl && x.inkl(s), empf = x.empf && x.empf(s);
      if (x.empf && !touched.has(x.id)) { empf ? chosen.add(x.id) : (ANLASS[s.a].ex.includes(x.id) || chosen.delete(x.id)); }
      const on = inkl || chosen.has(x.id);
      return `<label class="cx-x${inkl ? ' inkl' : ''}"><input type="checkbox" data-x="${x.id}"${on ? ' checked' : ''}${inkl ? ' disabled' : ''}>
        <span class="bx" aria-hidden="true"></span>
        <span class="tx"><b>${fn(x.name, s)}${empf && !inkl ? ' <i class="tag">empfohlen</i>' : ''}</b><small>${fn(x.txt, s)}</small></span>
        <span class="pr">${inkl ? 'inklusive' : '+ ' + eur(fn(x.preis, s)) + ' €'}</span></label>`;
    }).join('');
  }

  function calc(s) {
    const lines = [];
    const extraH = Math.max(0, s.h - PREISE.djBasisStunden);
    lines.push(['DJ · ' + s.h + ' Stunden', PREISE.djBasis + extraH * PREISE.djStunde]);
    const pa = PREISE.pa.find(p => s.g <= p.bis);
    lines.push([pa.name, pa.preis]);
    lines.push([PREISE.lichtName[s.l], PREISE.licht[s.l]]);
    if (s.g > PREISE.grossAb) lines.push(['Technik-Betreuung vor Ort', PREISE.techniker]);
    const extraMics = Math.max(0, mics - micIncl(s.a));
    lines.push([mics + (mics === 1 ? ' Funkmikrofon' : ' Funkmikrofone'), extraMics * PREISE.mikro]);
    EXTRAS.forEach(x => {
      if (x.nur && !x.nur.includes(s.a)) return;
      if (x.inkl && x.inkl(s)) return;
      if (chosen.has(x.id)) lines.push([fn(x.name, s), fn(x.preis, s)]);
    });
    if (s.loc === 'aussen') lines.push(['Outdoor: Wetterschutz & Reserve', PREISE.outdoor]);
    const an = PREISE.anfahrt[s.reg];
    lines.push(['Anfahrt ' + REGION[s.reg], an]);
    const total = lines.reduce((t, l) => t + (l[1] || 0), 0);
    return { lines, total, pa, anfahrtOffen: an === null };
  }

  // sanft hochzählen
  let shown = 0, raf = 0;
  function countTo(target) {
    cancelAnimationFrame(raf);
    const from = shown, t0 = performance.now(), dur = 520;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      shown = from + (target - from) * e;
      $('cx-p').textContent = eur(r10(shown)); $('cx-bp').textContent = eur(r10(shown));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    if (target !== from) { const c = $('cx-sum').querySelector('.cx-card'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  }

  function update() {
    const s = state();
    renderExtras(s);
    // Gäste + PA-Anzeige
    $('cx-g-out').textContent = s.g >= 800 ? '800+' : s.g;
    const tier = PREISE.pa.findIndex(p => s.g <= p.bis);
    $('cx-pa-name').textContent = PREISE.pa[tier].name;
    $('cx-pa-txt').textContent = ' – ' + PREISE.pa[tier].txt;
    form.querySelectorAll('.cx-pa .vu i').forEach((i, n) => i.classList.toggle('on', n <= tier));
    // Zeit
    $('cx-h-out').textContent = s.h;
    $('cx-time').textContent = hhmm(s.start) + ' – ' + hhmm(s.start + s.h) + ' Uhr';
    $('cx-ready').textContent = hhmm(s.start - 1);
    // Mikros
    $('cx-mic').textContent = mics;
    const inc = micIncl(s.a);
    $('cx-mic-txt').textContent = mics <= inc ? `${inc === 1 ? '1 ist' : inc + ' sind'} dabei – für Reden, Spiele und Ansagen.` : `${inc} inklusive, ${mics - inc} zusätzlich je ${PREISE.mikro} €.`;
    // Range-Füllung
    ['cx-g', 'cx-h'].forEach(id => { const r = $(id); r.style.setProperty('--f', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); });

    const c = calc(s);
    const total = r10(c.total);
    countTo(total);
    const lo = r10(c.total * PREISE.spanneUnten), hi = r10(c.total * PREISE.spanneOben);
    $('cx-rng').textContent = `zwischen ${eur(lo)} € und ${eur(hi)} €` + (c.anfahrtOffen ? ' + Anfahrt' : '');
    $('cx-lines').innerHTML = c.lines.map(([n, p]) =>
      `<li><span>${n}</span><b>${p === null ? 'nach Absprache' : p === 0 ? 'inklusive' : eur(p) + ' €'}</b></li>`).join('');
    const d = ANLASS[s.a];
    $('cx-meta').innerHTML = [d.name, (s.g >= 800 ? '800+' : s.g) + ' Gäste', hhmm(s.start) + '–' + hhmm(s.start + s.h), s.loc === 'aussen' ? 'Draußen/Zelt' : 'Drinnen']
      .map(t => `<span>${t}</span>`).join('');

    // Anfrage-Text
    const ex = EXTRAS.filter(x => (!x.nur || x.nur.includes(s.a)) && !(x.inkl && x.inkl(s)) && chosen.has(x.id)).map(x => fn(x.name, s));
    const txt = `Preisrechner: ${d.name}, ca. ${s.g} Gäste, ${hhmm(s.start)}–${hhmm(s.start + s.h)} (${s.h} Std.), ${PREISE.lichtName[s.l]}, ${REGION[s.reg]}, ${s.loc === 'aussen' ? 'draußen/Zelt' : 'drinnen'}, ${mics} Funkmikros` +
      (ex.length ? `, Extras: ${ex.join(', ')}` : '') + `. Richtpreis ca. ${eur(total)} €.`;
    $('cx-go').href = 'kontakt.html?art=' + encodeURIComponent(d.art) + '&gaeste=' + s.g + '&konfig=' + encodeURIComponent(txt);
    $('cx-wa').href = 'https://wa.me/436641025354?text=' + encodeURIComponent('Hallo Schallwerk! ' + txt + ' Habt ihr an unserem Termin Zeit?');
    try { sessionStorage.setItem('sevCalc', JSON.stringify({ ...s, mics, chosen: [...chosen], touched: [...touched] })); } catch (e) {}
  }

  form.addEventListener('change', e => {
    const t = e.target;
    if (t.name === 'anlass') applyAnlass(t.value);
    if (t.dataset.x) { touched.add(t.dataset.x); t.checked ? chosen.add(t.dataset.x) : chosen.delete(t.dataset.x); }
    update();
  });
  form.addEventListener('input', e => { if (e.target.type === 'range') update(); });
  form.querySelectorAll('[data-mic]').forEach(b => b.addEventListener('click', () => {
    mics = Math.min(8, Math.max(0, mics + +b.dataset.mic)); update();
  }));

  // letzte Auswahl wiederherstellen (z. B. zurück vom Kontaktformular)
  try {
    const sv = JSON.parse(sessionStorage.getItem('sevCalc') || 'null');
    if (sv && ANLASS[sv.a]) {
      set('anlass', sv.a); $('cx-g').value = sv.g; $('cx-h').value = sv.h;
      set('start', sv.start); set('licht', sv.l); set('location', sv.loc); set('region', sv.reg);
      mics = sv.mics; chosen = new Set(sv.chosen); touched = new Set(sv.touched);
    }
  } catch (e) {}
  update();

  // Handy: Preisleiste unten, solange die Zusammenfassung nicht sichtbar ist
  const bar = $('cx-bar');
  document.body.appendChild(bar); // raus aus animierten Containern, sonst klebt 'fixed' nicht am Bildschirm
  if ('IntersectionObserver' in window) {
    let inCalc = false, sumVis = false;
    const show = () => { bar.classList.toggle('on', inCalc && !sumVis); bar.setAttribute('aria-hidden', !(inCalc && !sumVis)); }
    new IntersectionObserver(es => { inCalc = es[0].isIntersecting; show(); }, { rootMargin: '-30% 0px -30% 0px' }).observe(form);
    new IntersectionObserver(es => { sumVis = es[0].isIntersecting; show(); }, { threshold: 0.15 }).observe($('cx-sum'));
  }
})();
