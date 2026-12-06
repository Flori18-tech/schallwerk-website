
(() => {
const WM = 'img/wm-dark.webp';
// ================= KATALOG (gleiche Preise wie der Preisrechner auf der Website) =================
const KAT = [
  { g: 'Musik & DJ', items: [
    { id: 'dj', t: 'DJ – bis 5 Stunden', d: 'Musik nach euren Wünschen, Moderation und Ansagen, Musikwunsch-Liste vorab', p: 690, e: 'Pauschale' },
    { id: 'djh', t: 'DJ – Verlängerungsstunde', d: 'Jede weitere Stunde Musik', p: 120, e: 'Std.' } ]},
  { g: 'Ton', items: [
    { id: 'pa1', t: 'Kompakte Soundanlage', d: 'Zwei Aktivboxen, Mischpult und Verkabelung – bis ca. 100 Gäste', p: 390, e: 'Pauschale' },
    { id: 'pa2', t: 'PA mit Subwoofer', d: 'Tops und Subwoofer, digitales Mischpult – bis ca. 200 Gäste', p: 670, e: 'Pauschale' },
    { id: 'pa3', t: 'Große PA', d: 'Mehrere Tops und Subwoofer, auf den Raum eingestellt – bis ca. 400 Gäste', p: 1310, e: 'Pauschale' },
    { id: 'pa4', t: 'Festival-PA', d: 'Viel Leistung und Reserve für 400+ Gäste und große Zelte', p: 1930, e: 'Pauschale' },
    { id: 'micinc', t: 'Funkmikrofone', d: 'Für Reden, Spiele und Ansagen', p: 0, e: 'Stk.' },
    { id: 'mic', t: 'Zusätzliches Funkmikrofon', d: '', p: 70, e: 'Stk.' },
    { id: 'live', t: 'Technik für Band oder Live-Act', d: 'Mischpult, Monitore und ein Techniker für den Live-Sound', p: 440, e: 'Pauschale' } ]},
  { g: 'Licht', items: [
    { id: 'l1', t: 'Partylicht', d: 'Moving Heads und Effekte auf Stativen, Lichtsteuerung passend zur Musik', p: 320, e: 'Pauschale' },
    { id: 'l2', t: 'Lichtshow + Ambiente', d: 'Moving Heads und Ambiente-Uplights, die den Saal in eure Wunschfarbe tauchen', p: 530, e: 'Pauschale' },
    { id: 'l3', t: 'Große Lichtshow', d: 'Truss, Moving Heads, Hazer und eigene Show-Programmierung', p: 1230, e: 'Pauschale' },
    { id: 'up', t: 'Ambiente-Uplights', d: 'Wände, Säulen und Deko in eurer Farbe', p: 210, e: 'Pauschale' },
    { id: 'hz', t: 'Hazer', d: 'Feiner Dunst, damit die Lichtstrahlen in der Luft stehen', p: 110, e: 'Pauschale' },
    { id: 'bn', t: 'Bodennebel zum Eröffnungstanz', d: 'Ihr tanzt auf Wolken – der Foto-Moment des Abends', p: 160, e: 'Pauschale' } ]},
  { g: 'Planung & Service', items: [
    { id: 'auf', t: 'Auf- und Abbau, Soundcheck', d: 'Wir sind rechtzeitig da, alles steht und ist getestet, bevor die ersten Gäste kommen', p: 0, e: 'Pauschale' },
    { id: 'pl1', t: 'Vorgespräch & Ablaufplan', d: 'Persönliches Treffen, Einzug, Reden, Spiele und Eröffnungstanz minutengenau geplant', p: 370, e: 'Pauschale' },
    { id: 'pl2', t: 'Komplette Planung & Betreuung', d: 'Technik, Strom, Zeiten und Abläufe – abgestimmt mit euch und der Location', p: 530, e: 'Pauschale' },
    { id: 'tech', t: 'Technik-Betreuung vor Ort', d: 'Ein eigener Techniker den ganzen Abend', p: 350, e: 'Pauschale' },
    { id: 'strom', t: 'Stromversorgung vom Elektriker', d: 'Eigene Stromverteilung, fachgerecht abgesichert – ideal bei Zelt und Open Air', p: 440, e: 'Pauschale' },
    { id: 'out', t: 'Outdoor: Wetterschutz & Reserve', d: 'Abdeckungen, Schutz der Technik und zusätzliche Reserve', p: 210, e: 'Pauschale' },
    { id: 'anf0', t: 'Anfahrt Salzkammergut', d: '', p: 0, e: 'Pauschale' },
    { id: 'anf1', t: 'Anfahrt Oberösterreich', d: '', p: 160, e: 'Pauschale' },
    { id: 'anfk', t: 'Anfahrt', d: 'Hin- und Rückfahrt', p: 0.8, e: 'km' } ]},
  { g: 'Extras', items: [
    { id: 'trau', t: 'Trauung beschallen', d: 'Eigene kleine Anlage bei der Zeremonie, Funkmikro für die Trauung und eure Einzugsmusik', p: 440, e: 'Pauschale' },
    { id: 'sekt', t: 'Sektempfang mit Musik', d: 'Lockere Hintergrundmusik am Empfang oder beim Essen', p: 210, e: 'Pauschale' },
    { id: 'beam', t: 'Beamer & Leinwand', d: 'Für Präsentationen, Fotoshows oder eure Geschichte in Bildern', p: 260, e: 'Pauschale' } ]}
];
const KMAP = {}; KAT.forEach(g => g.items.forEach(i => { KMAP[i.id] = { ...i, g: g.g }; }));
const GROUPS = KAT.map(g => g.g).concat(['Sonstiges']);
const DJ_STUNDE = KMAP.djh.p;

const ANLASS = {
  hochzeit: { n: 'Hochzeit', dat: 'eurer Hochzeit', fuer: 'für eure Hochzeit' },
  geburtstag: { n: 'Geburtstag & Party', dat: 'eurer Feier', fuer: 'für eure Feier' },
  firma: { n: 'Firmen- & Weihnachtsfeier', dat: 'eurer Firmenfeier', fuer: 'für eure Firmenfeier' },
  ball: { n: 'Ball & Maturaball', dat: 'eurem Ball', fuer: 'für euren Ball' },
  zelt: { n: 'Zelt- & Vereinsfest', dat: 'eurem Fest', fuer: 'für euer Fest' },
  fasching: { n: 'Fasching & Clubnacht', dat: 'eurem Faschingsfest', fuer: 'für euer Faschingsfest' },
  sonst: { n: 'Event', dat: 'eurem Event', fuer: 'für euer Event' }
};

const BED_A = [
  'Dieses Angebot ist gültig bis {gueltig}.',
  'Mit eurer Zusage und der Anzahlung von {anzahlung} % ({anzahlungBetrag}) ist der Termin fix für euch reserviert.',
  'Der Restbetrag von {rest} ist bis spätestens 7 Tage vor dem Event fällig.',
  'Länger feiern? Jede weitere Stunde DJ kostet {stunde} – einfach am Abend Bescheid geben.',
  'Bitte stellt einen Stromanschluss (230 V, eigene 16-A-Absicherung) in der Nähe der Tanzfläche bereit.',
  'Wir brauchen eine Zufahrt zum Ausladen und ca. 2 Stunden Aufbauzeit vor Beginn.',
  'Für unser Team freuen wir uns über Essen und alkoholfreie Getränke am Abend.',
  'Bei öffentlichen Veranstaltungen meldet der Veranstalter die Musik bei der AKM an.',
  'Storno: Die Anzahlung wird bei einer Absage nicht zurückerstattet. Bei Absage weniger als 30 Tage vor dem Event verrechnen wir 50 %, weniger als 7 Tage vorher 80 % der Gesamtsumme.'
].join('\n');
const BED_R = [
  'Zahlbar ohne Abzug bis {faellig} ({ziel} Tage ab Rechnungsdatum).',
  'Bitte gebt bei der Überweisung die Rechnungsnummer {nr} als Verwendungszweck an.',
  'Danke, dass wir mit euch feiern durften – wir freuen uns über eine Bewertung auf Google!'
].join('\n');
const SCHLUSS_A = 'Wenn ihr Fragen habt oder etwas anders haben wollt, ruft uns einfach an oder schreibt uns auf WhatsApp – wir passen das Angebot gern an.\nWir freuen uns auf euren Abend!';
const SCHLUSS_R = 'Vielen Dank für euer Vertrauen – es war uns eine Freude!';

const DEF_S = { name: 'Schallwerk Eventvision', inhaber: 'Florian Mittendorfer & Christoph Kasparet', strasse: 'Roitherstraße 56', ort: '4802 Ebensee',
  tel: '0664 1025354', tel2: '0677 61973083', email: 'office@eventvision-schallwerk.at', web: 'eventvision-schallwerk.at', ap: 'Flo & Chrisi',
  bank: '', iban: '', bic: '', uid: '', gisa: '', nextA: 1, nextR: 1 };

// ================= Hilfen =================
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const r2 = n => Math.round((+n || 0) * 100) / 100;
const fmt = n => { n = r2(n); const neg = n < 0; n = Math.abs(n); const [a, b] = n.toFixed(2).split('.'); return (neg ? '−' : '') + a.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + b + ' €'; };
const fmtQ = n => { n = +n || 0; return Number.isInteger(n) ? String(n) : String(r2(n)).replace('.', ','); };
const MON = ['Jänner', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const WD = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const pd = s => { if (!s) return null; const [y, m, d] = s.split('-').map(Number); return y ? new Date(y, m - 1, d) : null; };
const dLong = s => { const d = pd(s); return d ? `${d.getDate()}. ${MON[d.getMonth()]} ${d.getFullYear()}` : ''; };
const dWd = s => { const d = pd(s); return d ? `${WD[d.getDay()].slice(0, 2)}, ${d.getDate()}. ${MON[d.getMonth()]} ${d.getFullYear()}` : ''; };
const dShort = s => { const d = pd(s); return d ? `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}` : ''; };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (s, n) => { const d = pd(s) || new Date(); d.setDate(d.getDate() + (+n || 0)); return iso(d); };
const today = () => iso(new Date());
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const get = (o, k) => k.split('.').reduce((a, b) => a == null ? a : a[b], o);
const set = (o, k, v) => { const p = k.split('.'); let a = o; p.slice(0, -1).forEach(x => { a = a[x] = a[x] || {}; }); a[p[p.length - 1]] = v; };
let toastT;
const toast = m => { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2400); };
// ================= Supabase =================
const SB_URL = 'https://azzeusqbuhzpskrubybx.supabase.co';
const SB_KEY = 'sb_publishable_3twP7nF_m4Ch9u-FlVONwA_Q8RCW_AE';
const sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });

let S = Object.assign({}, DEF_S);
let NEXT = { a: 1, r: 1 };
let DOCS = [];
let ANF = [];
let doc = null;
let curAnf = null;

const year = () => new Date().getFullYear();
const nrA = n => `A-${year()}-${String(n).padStart(3, '0')}`;
const nrR = n => `R-${year()}-${String(n).padStart(3, '0')}`;
async function nummer(typ) {
  const { data, error } = await sb.rpc('naechste_nummer', { p_typ: typ });
  if (error) throw error;
  if (typ === 'rechnung') NEXT.r = data + 1; else NEXT.a = data + 1;
  return typ === 'rechnung' ? nrR(data) : nrA(data);
}
function mkPos(k, menge, preis) {
  const i = KMAP[k];
  return { id: uid(), g: i.g, t: i.t, d: i.d, m: menge ?? 1, e: i.e, p: preis ?? i.p };
}
async function newDoc() {
  const d = today();
  const x = { id: uid(), typ: 'angebot', nr: await nummer('angebot'), datum: d, gueltig: addDays(d, 14), status: 'offen',
    kunde: { name: '', firma: '', strasse: '', ort: '', email: '', tel: '' },
    event: { anlass: 'hochzeit', datum: '', beginn: '18:00', ende: '02:00', ort: '', gaeste: '' },
    pos: [], rabatt: { art: '%', wert: '', text: '' }, anzahlung: 30, bezahlt: '', ziel: 14, ust: 'klein', usp: true,
    intro: null, bed: BED_A, schluss: SCHLUSS_A, created: Date.now(), updated: Date.now() };
  ['auf', 'anf0'].forEach(k => x.pos.push(mkPos(k)));
  return x;
}

// Speichern: lokal sofort, in die Datenbank kurz verzögert
let saveT = null, saving = false, dirty = false;
const savest = t => { const e = $('savest'); if (e) e.textContent = t; };
function save() {
  if (!doc) return;
  doc.updated = Date.now();
  const i = DOCS.findIndex(x => x.id === doc.id);
  if (i < 0) DOCS.unshift(doc); else DOCS[i] = doc;
  $('cnt').textContent = '(' + DOCS.length + ')';
  dirty = true; savest('Speichert …');
  clearTimeout(saveT); saveT = setTimeout(flush, 700);
}
async function flush() {
  if (!doc || saving || !dirty) return;
  saving = true; dirty = false;
  const x = doc, c = calc(x);
  const row = { id: x.id, typ: x.typ, nr: x.nr, status: x.status, kunde_name: x.kunde.name || null, event_datum: x.event.datum || null,
    summe: c.gross, anfrage_id: x.anfrage_id || null, daten: x, updated_at: new Date().toISOString() };
  const { error } = await sb.from('dokumente').upsert(row);
  saving = false;
  if (error) { dirty = true; savest('⚠ Nicht gespeichert – ' + error.message); toast('Speichern fehlgeschlagen: ' + error.message); return; }
  savest('Gespeichert ✓ ' + new Date().toLocaleTimeString('de-AT', { hour: '2-digit', minute: '2-digit' }));
  if (dirty) flush();
}
addEventListener('beforeunload', e => { if (dirty || saving) { flush(); e.preventDefault(); e.returnValue = ''; } });
// ================= Rechnen =================
function calc(x) {
  const sub = r2(x.pos.reduce((t, p) => t + r2((+p.m || 0) * (+p.p || 0)), 0));
  const rw = +x.rabatt.wert || 0;
  const rab = r2(x.rabatt.art === '%' ? sub * rw / 100 : Math.min(rw, sub));
  const after = r2(sub - rab);
  let net, tax, gross;
  if (x.ust === 'zzgl') { net = after; tax = r2(net * .2); gross = r2(net + tax); }
  else if (x.ust === 'inkl') { gross = after; net = r2(gross / 1.2); tax = r2(gross - net); }
  else { gross = after; net = after; tax = 0; }
  const anz = r2(gross * (+x.anzahlung || 0) / 100);
  const paid = r2(+x.bezahlt || 0);
  return { sub, rab, after, net, tax, gross, anz, rest: r2(gross - anz), paid, open: r2(Math.max(0, gross - paid)) };
}

// ================= Texte =================
function vorname(n) {
  n = (n || '').trim(); if (!n) return '';
  const w = n.split(/\s+/);
  if (/\s(&|und|\+)\s/.test(n) && w.length > 3) return w.slice(0, -1).join(' ');
  return w[0];
}
function autoIntro(x) {
  const a = ANLASS[x.event.anlass] || ANLASS.sonst, vn = vorname(x.kunde.name);
  const hallo = vn ? `Hallo ${vn},` : 'Hallo,';
  const wann = x.event.datum ? ` am ${dLong(x.event.datum)}` : '';
  if (x.typ === 'rechnung') return `${hallo}\n\nvielen Dank, dass wir bei ${a.dat}${wann} dabei sein durften! Für unsere Leistungen erlauben wir uns, folgenden Betrag in Rechnung zu stellen.`;
  return `${hallo}\n\nvielen Dank für eure Anfrage! Wir freuen uns, dass wir bei ${a.dat}${wann} für Musik, Sound und Licht sorgen dürfen. Hier ist unser Angebot – alles aus einer Hand: Wir kommen früh genug, bauen auf, testen alles und sind den ganzen Abend für euch da.`;
}
function fill(t, x, c) {
  return t.replace(/\{(\w+)\}/g, (m, k) => ({
    gueltig: dLong(x.gueltig) || '–', anzahlung: fmtQ(x.anzahlung || 0), anzahlungBetrag: fmt(c.anz), rest: fmt(c.rest),
    stunde: fmt(DJ_STUNDE).replace(',00', ''), nr: x.nr, ziel: x.ziel || 0, faellig: dLong(addDays(x.datum, x.ziel || 0))
  }[k] ?? m));
}
const paras = t => (t || '').split(/\n{2,}/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
const hasStrom = x => x.pos.some(p => /Stromversorgung/.test(p.t));

// ================= Vorschau =================
function render() {
  const x = doc, c = calc(x), A = ANLASS[x.event.anlass] || ANLASS.sonst, R = x.typ === 'rechnung';
  const k = x.kunde, e = x.event;
  const miss = (v, ph) => v ? esc(v) : `<span class="miss">${ph}</span>`;
  // Positionen nach Gruppen
  const order = GROUPS.filter(g => x.pos.some(p => (GROUPS.includes(p.g) ? p.g : 'Sonstiges') === g));
  let n = 0;
  const rows = order.map(g => x.pos.filter(p => (GROUPS.includes(p.g) ? p.g : 'Sonstiges') === g).map((p, j) => {
    n++; const tot = r2((+p.m || 0) * (+p.p || 0)), inkl = +p.p === 0;
    return `<tr${j ? '' : ' class="first"'}><td class="no">${n}</td><td>${j ? '' : `<span class="gl">${esc(g)}</span>`}<span class="tt">${esc(p.t)}</span>${p.d ? `<span class="dt">${esc(p.d)}</span>` : ''}</td>
      <td class="q r">${fmtQ(p.m)} ${esc(p.e || '')}</td><td class="ep r">${inkl ? '' : fmt(p.p)}</td><td class="gp r${inkl ? ' inkl' : ''}">${inkl ? 'inklusive' : fmt(tot)}</td></tr>`;
  }).join('')).join('');
  const zeit = e.beginn && e.ende ? `${e.beginn} – ${e.ende} Uhr` : (e.beginn ? `ab ${e.beginn} Uhr` : '');
  const cells = [['Datum', dWd(e.datum)], ['Musik', zeit], ['Location', e.ort], ['Gäste', e.gaeste ? 'ca. ' + e.gaeste : '']].filter(z => z[1]);
  const sums = [`<tr><td>Zwischensumme</td><td>${fmt(c.sub)}</td></tr>`];
  if (c.rab) sums.push(`<tr class="minus"><td>${esc(x.rabatt.text || 'Rabatt')}${x.rabatt.art === '%' ? ' (' + fmtQ(x.rabatt.wert) + ' %)' : ''}</td><td>− ${fmt(c.rab).replace('−', '')}</td></tr>`);
  if (x.ust === 'zzgl') sums.push(`<tr><td>Nettobetrag</td><td>${fmt(c.net)}</td></tr><tr><td>zzgl. 20 % USt</td><td>${fmt(c.tax)}</td></tr>`);
  sums.push(`<tr class="grand"><td>${R ? 'Rechnungsbetrag' : 'Gesamt'}</td><td>${fmt(c.gross)}</td></tr>`);
  if (R && c.paid) sums.push(`<tr class="minus"><td>bereits bezahlt (Anzahlung)</td><td>− ${fmt(c.paid)}</td></tr><tr class="open"><td>Offener Betrag</td><td>${fmt(c.open)}</td></tr>`);
  const taxNote = x.ust === 'klein' ? 'Umsatzsteuerfrei aufgrund der Kleinunternehmerregelung gem. § 6 Abs. 1 Z 27 UStG.'
    : x.ust === 'inkl' ? `Im Gesamtbetrag sind 20 % USt (${fmt(c.tax)}) enthalten. Netto ${fmt(c.net)}.` : '';
  const pay = R
    ? `<div class="payb"><small>Bitte überweisen</small><div class="row"><span>Betrag</span><b>${fmt(c.open)}</b></div><div class="row"><span>fällig bis</span><b>${dShort(addDays(x.datum, x.ziel || 0))}</b></div><div class="row"><span>Verwendungszweck</span><b>${esc(x.nr)}</b></div></div>`
    : `<div class="payb"><small>So läuft die Zahlung</small><div class="row"><span>Anzahlung ${fmtQ(x.anzahlung || 0)} % bei Zusage</span><b>${fmt(c.anz)}</b></div><div class="row"><span>Rest bis 7 Tage vorher</span><b>${fmt(c.rest)}</b></div></div>`;
  const bedLines = (x.bed || '').split('\n').map(l => l.trim()).filter(Boolean).filter(l => !(hasStrom(x) && /Stromanschluss/.test(l))).map(l => `<li>${esc(fill(l, x, c))}</li>`).join('');
  const intro = x.intro == null ? autoIntro(x) : x.intro;
  const metaRows = R
    ? [['Rechnung Nr.', x.nr, 1], ['Rechnungsdatum', dShort(x.datum)], ['Leistungsdatum', dShort(e.datum) || '–'], ['Zahlbar bis', dShort(addDays(x.datum, x.ziel || 0))], ...(x.ang ? [['zu Angebot', x.ang]] : [])]
    : [['Angebot Nr.', x.nr, 1], ['Datum', dShort(x.datum)], ['Gültig bis', dShort(x.gueltig)], ['Ansprechpartner', S.ap]];
  const bankOk = S.iban;
  $('paper').innerHTML = `<div class="pbar"></div>
  <table class="pg"><thead><tr><td><div class="sp-top"></div></td></tr></thead><tfoot><tr><td><div class="sp-bot"></div></td></tr></tfoot><tbody><tr><td><div class="pc">
    <header class="ph"><img src="${WM}" alt="Schallwerk Eventvision">
      <div class="from"><b>${esc(S.name)}</b>${esc(S.inhaber)}<br>${esc(S.strasse)} · ${esc(S.ort)}<br>${esc(S.tel)}${S.tel2 ? ' · ' + esc(S.tel2) : ''}<br>${esc(S.email)}<br>${esc(S.web)}</div></header>
    <section class="addr">
      <div class="to"><span class="ret">${esc(S.name)} · ${esc(S.strasse)} · ${esc(S.ort)}</span>
        ${k.firma ? esc(k.firma) + '<br>' : ''}<b>${miss(k.name, 'Name')}</b><br>${R ? miss(k.strasse, 'Straße') : esc(k.strasse)}${k.strasse || R ? '<br>' : ''}${R ? miss(k.ort, 'PLZ Ort') : esc(k.ort)}</div>
      <table class="meta">${metaRows.map(r => `<tr${r[2] ? ' class="hl"' : ''}><td>${r[0]}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>
    </section>
    <h2 class="ttl">${R ? 'Rechnung' : 'Angebot'}<span>${esc(A.fuer.charAt(0).toUpperCase() + A.fuer.slice(1))}${e.datum ? ' am ' + dLong(e.datum) : ''}</span></h2>
    ${cells.length ? `<div class="evs">${cells.map(z => `<div><small>${z[0]}</small><b>${esc(z[1])}</b></div>`).join('')}</div>` : ''}
    <div class="intro">${paras(intro)}</div>
    <table class="items"><thead><tr><th>Pos</th><th>Leistung</th><th class="r">Menge</th><th class="r">Einzelpreis</th><th class="r">Gesamt</th></tr></thead><tbody>${rows || '<tr><td colspan="5" style="color:#9a93a8;padding:8mm 0;text-align:center">Noch keine Positionen – links aus dem Katalog hinzufügen</td></tr>'}</tbody></table>
    <div class="sumw">${pay}<div><table class="sums">${sums.join('')}</table>${taxNote ? `<div class="taxn">${taxNote}</div>` : ''}</div></div>
    ${!R && x.usp ? `<div class="usp"><div><b><i></i>Auf- &amp; Abbau inklusive</b>Wir bauen auf, testen alles und räumen danach wieder weg.</div><div><b><i></i>Technik vom Fach</b>IT-Techniker und Elektriker – sicher und ohne Aussetzer.</div><div><b><i></i>Ein Ansprechpartner</b>Von der Planung bis zum letzten Song – direkt mit uns.</div></div>` : ''}
    ${bedLines ? `<div class="terms"><h3>${R ? 'Zahlung' : 'Gut zu wissen'}</h3><ul>${bedLines}</ul></div>` : ''}
    ${R ? `<div class="bank"><div><small>Kontoinhaber</small><b>${esc(S.name)}</b></div><div><small>IBAN</small><b>${bankOk ? esc(S.iban) : '<span class="miss">IBAN in den Firmendaten eintragen</span>'}</b></div>${S.bic ? `<div><small>BIC</small><b>${esc(S.bic)}</b></div>` : ''}${S.bank ? `<div><small>Bank</small><b>${esc(S.bank)}</b></div>` : ''}</div>` : ''}
    <div class="close">${paras(x.schluss || '')}
      ${R ? `<div class="sig"><div class="who"><b>${esc(S.ap)}</b>${esc(S.name)}</div><div style="border:0"></div></div>`
          : `<div class="sig"><div class="who"><b>${esc(S.ap)}</b>${esc(S.name)}</div><div>Angebot angenommen – Ort, Datum, Unterschrift</div></div>`}
    </div>
  </div></td></tr></tbody></table>
  <footer class="pf"><div><b>${esc(S.name)}</b> · ${esc(S.strasse)}, ${esc(S.ort)}</div><div>${esc(S.tel)} · ${esc(S.email)} · ${esc(S.web)}</div><div>${S.iban ? 'IBAN ' + esc(S.iban) : ''}${S.uid ? ' · UID ' + esc(S.uid) : ''}${S.gisa ? ' · GISA ' + esc(S.gisa) : ''}</div></footer>`;
  // Kopf der Vorschau + Zusammenfassungen links
  $('pvname').textContent = (R ? 'Rechnung ' : 'Angebot ') + x.nr + (k.name ? ' – ' + k.name : '');
  if ($('ed-title')) $('ed-title').textContent = (R ? 'Rechnung ' : 'Angebot ') + x.nr + (k.name ? ' · ' + k.name : '');
  $('pvinfo').textContent = 'Gesamt ' + fmt(c.gross);
  $('s-kunde').textContent = k.name || '';
  $('s-event').textContent = [A.n, dShort(e.datum), e.gaeste ? e.gaeste + ' Gäste' : ''].filter(Boolean).join(' · ');
  $('s-pos').textContent = x.pos.length + ' Positionen · ' + fmt(c.gross);
  $('s-pay').textContent = x.ust === 'klein' ? 'Kleinunternehmer' : '20 % USt';
  $('tot').innerHTML = `<div><span>Zwischensumme</span><b>${fmt(c.sub)}</b></div>${c.rab ? `<div class="ok"><span>Rabatt</span><b>− ${fmt(c.rab)}</b></div>` : ''}${c.tax ? `<div><span>USt 20 %</span><b>${fmt(c.tax)}</b></div>` : ''}<div class="big"><span>${R ? 'Rechnungsbetrag' : 'Gesamt'}</span><span>${fmt(c.gross)}</span></div>${R && c.paid ? `<div><span>Offen</span><b>${fmt(c.open)}</b></div>` : ''}`;
  document.title = `${R ? 'Rechnung' : 'Angebot'} ${x.nr}${k.name ? ' ' + k.name : ''}`;
  fit();
}

// Papier in die Vorschau einpassen
function fit() {
  const pv = $('pv'), sc = $('scaler'), p = $('paper');
  if (!pv.clientWidth || !doc) return;
  const w = p.offsetWidth, avail = Math.min(pv.clientWidth - 48, 900);
  const s = Math.min(1.1, avail / w);
  sc.style.transform = `scale(${s})`; sc.style.width = w + 'px'; sc.style.height = (p.offsetHeight * s) + 'px';
  sc.style.marginLeft = Math.max(0, (pv.clientWidth - w * s) / 2 - 24) + 'px';
}
addEventListener('resize', fit);

// ================= Editor =================
function bindForm() {
  document.querySelectorAll('[data-k]').forEach(el => {
    const k = el.dataset.k;
    const v = k === 'intro' ? (doc.intro == null ? autoIntro(doc) : doc.intro) : get(doc, k);
    if (el.type === 'checkbox') el.checked = !!v; else el.value = v ?? '';
  });
  document.querySelectorAll('[data-s]').forEach(el => { el.value = S[el.dataset.s] ?? ''; });
  document.querySelectorAll('#typ button').forEach(b => b.classList.toggle('on', b.dataset.t === doc.typ));
  document.querySelectorAll('[data-only]').forEach(el => { el.style.display = el.dataset.only === doc.typ ? '' : 'none'; });
  $('b-conv').style.display = doc.typ === 'angebot' ? '' : 'none';
  renderPos();
}
document.getElementById('form').addEventListener('input', e => {
  const el = e.target; if (!doc) return;
  if (el.dataset.k) {
    const k = el.dataset.k;
    let v = el.type === 'checkbox' ? el.checked : el.value;
    if (k === 'intro') { doc.intro = v; }
    else set(doc, k, v);
    if (k.startsWith('kunde.') || k.startsWith('event.')) { if (doc.intro == null) $('form').querySelector('[data-k="intro"]').value = autoIntro(doc); }
    save(); render();
  }
});
document.getElementById('form').addEventListener('change', e => { if (doc && e.target.dataset.k === 'event.anlass' || e.target.dataset.k === 'usp') { save(); render(); } });
document.querySelectorAll('.reset').forEach(a => a.addEventListener('click', ev => {
  ev.preventDefault(); if (!doc) return; const r = a.dataset.r, R = doc.typ === 'rechnung';
  if (r === 'intro') doc.intro = null;
  if (r === 'bed') doc.bed = R ? BED_R : BED_A;
  if (r === 'schluss') doc.schluss = R ? SCHLUSS_R : SCHLUSS_A;
  save(); bindForm(); render();
}));

function renderPos() {
  const el = $('pos');
  el.innerHTML = doc.pos.map((p, i) => `<div class="pos" data-i="${i}">
    <div class="r1"><select class="grp" data-f="g">${GROUPS.map(g => `<option${g === p.g ? ' selected' : ''}>${g}</option>`).join('')}</select>
      <span style="flex:1"></span>
      <button class="ic" data-a="up" title="nach oben" ${i ? '' : 'disabled'}>↑</button><button class="ic" data-a="down" title="nach unten" ${i < doc.pos.length - 1 ? '' : 'disabled'}>↓</button><button class="ic x" data-a="del" title="löschen">✕</button></div>
    <div class="r1"><input class="t" data-f="t" value="${esc(p.t)}" placeholder="Leistung"></div>
    <input class="d" data-f="d" value="${esc(p.d)}" placeholder="Beschreibung (optional)">
    <div class="r3"><input data-f="m" type="number" step="any" min="0" value="${esc(p.m)}" title="Menge"><input data-f="e" value="${esc(p.e)}" title="Einheit"><input data-f="p" type="number" step="any" value="${esc(p.p)}" title="Einzelpreis €"><span class="sum">${+p.p === 0 ? 'inklusive' : fmt(p.m * p.p)}</span></div>
  </div>`).join('') || '<p class="hint">Noch keine Positionen.</p>';
}
$('pos').addEventListener('input', e => {
  const box = e.target.closest('.pos'); if (!box) return; const p = doc.pos[+box.dataset.i], f = e.target.dataset.f;
  if (!f) return;
  p[f] = (f === 'm' || f === 'p') ? (e.target.value === '' ? '' : +e.target.value) : e.target.value;
  box.querySelector('.sum').textContent = +p.p === 0 ? 'inklusive' : fmt(p.m * p.p);
  save(); render();
});
$('pos').addEventListener('change', e => { if (e.target.dataset.f === 'g') { renderPos(); } });
$('pos').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return; const i = +b.closest('.pos').dataset.i, a = b.dataset.a;
  if (a === 'del') doc.pos.splice(i, 1);
  if (a === 'up' && i) [doc.pos[i - 1], doc.pos[i]] = [doc.pos[i], doc.pos[i - 1]];
  if (a === 'down' && i < doc.pos.length - 1) [doc.pos[i + 1], doc.pos[i]] = [doc.pos[i], doc.pos[i + 1]];
  save(); renderPos(); render();
});
$('cat').innerHTML = KAT.map(g => `<h4>${g.g}</h4>` + g.items.map(i => `<button data-c="${i.id}"><span>${esc(i.t)}</span><b>${i.p ? fmt(i.p).replace(',00', '') + (i.e !== 'Pauschale' ? ' / ' + i.e : '') : 'inklusive'}</b></button>`).join('')).join('');
$('b-cat').addEventListener('click', () => $('cat').classList.toggle('on'));
$('cat').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b || !doc) return; doc.pos.push(mkPos(b.dataset.c)); save(); renderPos(); render(); toast('„' + KMAP[b.dataset.c].t + '“ hinzugefügt'); });
$('b-free').addEventListener('click', () => { if (!doc) return; doc.pos.push({ id: uid(), g: 'Sonstiges', t: '', d: '', m: 1, e: 'Pauschale', p: 0 }); save(); renderPos(); render(); const ins = $('pos').querySelectorAll('input.t'); ins[ins.length - 1].focus(); });

// ================= Import aus Anfrage / Preisrechner =================
const LICHT = { 'Partylicht': 'l1', 'Lichtshow + Ambiente': 'l2', 'Große Lichtshow': 'l3' };
const EXTRA = { 'Vorgespräch & Ablaufplan': 'pl1', 'Komplette Planung & Betreuung': 'pl2', 'Trauung beschallen': 'trau', 'Sektempfang mit Musik': 'sekt',
  'Bodennebel zum Eröffnungstanz': 'bn', 'Ambiente-Uplights': 'up', 'Hazer für sichtbare Strahlen': 'hz', 'Stromversorgung vom Elektriker': 'strom', 'Beamer & Leinwand': 'beam', 'Technik für Band oder Live-Act': 'live' };
const AN_BY_NAME = { 'Hochzeit': 'hochzeit', 'Geburtstag & Party': 'geburtstag', 'Firmen- & Weihnachtsfeier': 'firma', 'Ball & Maturaball': 'ball', 'Zelt- & Vereinsfest': 'zelt', 'Fasching & Clubnacht': 'fasching' };
const ART_FORM = { 'Hochzeiten': 'hochzeit', 'Geburtstage': 'geburtstag', 'Firmenfeiern': 'firma', 'Weihnachtsfeiern': 'firma', 'Maturabälle': 'ball', 'Vereinsfeste': 'zelt', 'Zeltfeste': 'zelt', 'Faschingsfeste': 'fasching', 'Partys & Clubnächte': 'fasching' };
function field(t, name) {
  const m = t.match(new RegExp('^\\s*' + name + '\\s*[:\\t ]\\s*(.+)$', 'mi'));
  return m ? m[1].trim() : '';
}
function importText(t) {
  const out = []; let changed = 0;
  // Kontaktfelder aus der Formular-Mail
  const nm = field(t, 'Name'), kt = field(t, 'Kontakt'), dt = field(t, 'Datum'), ort = field(t, 'Ort'), gs = field(t, 'Gaeste') || field(t, 'Gäste'), art = field(t, 'Art'), msg = field(t, 'Nachricht');
  if (nm && !/^Preisrechner/.test(nm)) { doc.kunde.name = nm; changed++; }
  if (kt) { if (kt.includes('@')) doc.kunde.email = kt; else doc.kunde.tel = kt; changed++; }
  if (/^\d{4}-\d{2}-\d{2}$/.test(dt)) { doc.event.datum = dt; changed++; }
  else { const m = dt.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/); if (m) { doc.event.datum = `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; changed++; } }
  if (ort) { doc.event.ort = ort; changed++; }
  if (/^\d+$/.test(gs)) { doc.event.gaeste = gs; changed++; }
  if (ART_FORM[art]) { doc.event.anlass = ART_FORM[art]; changed++; }
  // Preisrechner-Zeile
  const pr = (t.match(/Preisrechner:\s*([^\n]+)/) || [])[1];
  if (!pr) {
    if (changed) out.push(`<span class="ok">✓ Kundendaten übernommen.</span> Keine Preisrechner-Zeile gefunden – Positionen bitte aus dem Katalog wählen.`);
    else out.push('<span class="warn">Nichts erkannt. Kopiert die Anfrage-Mail oder die Zeile „Preisrechner: …“.</span>');
    return out.join(' ');
  }
  const an = Object.keys(AN_BY_NAME).find(n => pr.startsWith(n));
  if (an) doc.event.anlass = AN_BY_NAME[an];
  const g = +((pr.match(/ca\. (\d+) Gäste/) || [])[1] || 0);
  const tm = pr.match(/(\d{2}):(\d{2})–(\d{2}):(\d{2}) \((\d+) Std\.\)/);
  const h = tm ? +tm[5] : 5;
  const licht = Object.keys(LICHT).find(n => pr.includes(', ' + n + ','));
  const reg = /außerhalb von OÖ/.test(pr) ? 'weit' : /Rest von OÖ/.test(pr) ? 'ooe' : 'skg';
  const aussen = /draußen\/Zelt/.test(pr);
  const mics = +((pr.match(/(\d+) Funkmikros/) || [])[1] || 2);
  const extras = ((pr.match(/Extras: (.+?)\. Richtpreis/) || [])[1] || '').split(', ').filter(Boolean);
  const richt = +(((pr.match(/Richtpreis ca\. ([\d.]+) €/) || [])[1] || '0').replace(/\./g, ''));
  if (g) doc.event.gaeste = String(g);
  if (tm) { doc.event.beginn = tm[1] + ':' + tm[2]; doc.event.ende = tm[3] + ':' + tm[4]; }
  if (aussen && !doc.event.ort) doc.event.ort = '';
  const P = [];
  P.push(mkPos('dj'));
  if (h > 5) P.push(mkPos('djh', h - 5));
  P.push(mkPos(g <= 100 ? 'pa1' : g <= 200 ? 'pa2' : g <= 400 ? 'pa3' : 'pa4'));
  const incl = doc.event.anlass === 'geburtstag' ? 1 : 2;
  P.push(mkPos('micinc', Math.min(mics, incl)));
  if (mics > incl) P.push(mkPos('mic', mics - incl));
  if (licht) P.push(mkPos(LICHT[licht]));
  if (g > 250) P.push(mkPos('tech'));
  const unk = [];
  extras.forEach(n => { const id = EXTRA[n]; if (id) P.push(mkPos(id)); else unk.push(n); });
  P.push(mkPos('auf'));
  if (aussen) P.push(mkPos('out'));
  if (reg === 'skg') P.push(mkPos('anf0')); else if (reg === 'ooe') P.push(mkPos('anf1')); else P.push(mkPos('anfk', 0));
  doc.pos = P; doc.intro = null;
  if (!['zelt', 'fasching', 'ball'].includes(doc.event.anlass) && !doc.event.ort && msg) doc.event.ort = '';
  const c = calc(doc);
  const pvSum = r2(c.sub);
  out.push(`<span class="ok">✓ ${changed ? 'Kunde, ' : ''}Event und ${P.length} Positionen übernommen.</span>`);
  if (richt) out.push(Math.round(pvSum / 10) * 10 === richt ? `<span class="ok">Summe passt zum Preisrechner (${fmt(richt).replace(',00', '')}).</span>` : `<span class="warn">Achtung: Preisrechner sagte ${fmt(richt).replace(',00', '')}, Angebot ergibt ${fmt(pvSum)} – Preise geändert?</span>`);
  if (reg === 'weit') out.push('<span class="warn">Anfahrt „weiter weg“: km bei der Position Anfahrt eintragen.</span>');
  if (unk.length) out.push(`<span class="warn">Nicht erkannt: ${esc(unk.join(', '))}</span>`);
  if (msg) out.push(`<br>Nachricht vom Kunden: „${esc(msg.slice(0, 200))}“`);
  return out.join(' ');
}
$('b-imp').addEventListener('click', () => {
  const t = $('imp').value; if (!doc) { toast('Zuerst oben auf „Neu“ tippen'); return; } if (!t.trim()) { $('imp').focus(); return; }
  $('imp-res').innerHTML = importText(t); save(); bindForm(); render();
});


// ================= Aktionen (Angebote) =================
function showDoc() {
  const has = !!doc;
  $('nodoc').classList.toggle('on', !has);
  $('docform').style.display = has ? '' : 'none';
  $('pv').style.visibility = has ? '' : 'hidden';
  if (has) { bindForm(); render(); }
}
document.querySelectorAll('#typ button').forEach(b => b.addEventListener('click', async () => {
  if (!doc || doc.typ === b.dataset.t) return;
  if (b.dataset.t === 'rechnung') await toRechnung(true); else { doc.typ = 'angebot'; doc.bed = BED_A; doc.schluss = SCHLUSS_A; save(); bindForm(); render(); }
}));
async function toRechnung(sameDoc) {
  const src = doc;
  let nr;
  try { nr = await nummer('rechnung'); } catch (e) { toast('Fehler: ' + e.message); return; }
  await flush();
  const r = sameDoc ? src : JSON.parse(JSON.stringify(src));
  if (!sameDoc) {
    r.id = uid(); src.status = 'angenommen';
    await sb.from('dokumente').update({ status: 'angenommen', daten: src }).eq('id', src.id);
    if (src.anfrage_id) await setAnfStatus(src.anfrage_id, 'zusage');
  }
  r.ang = src.typ === 'angebot' ? src.nr : r.ang;
  r.typ = 'rechnung'; r.nr = nr;
  r.datum = today(); r.ziel = 14; { const mm = MAP_OK ? mapOfDoc(src) : null; r.bezahlt = (mm ? fin(mm).paid : calc(src).anz) || ''; if (mm) r.mappe_id = mm.id; } r.status = 'offen';
  r.bed = BED_R; r.schluss = SCHLUSS_R; r.intro = null; r.created = Date.now();
  doc = r; save(); showDoc();
  toast('Rechnung ' + r.nr + ' erstellt');
}
$('b-conv').addEventListener('click', () => doc && toRechnung(false));
$('b-new').addEventListener('click', async () => {
  await flush();
  try { doc = await newDoc(); } catch (e) { toast('Fehler: ' + e.message); return; }
  save(); $('imp').value = ''; $('imp-res').innerHTML = ''; angMode = 'edit'; if (view !== 'angebote') go('angebote'); else showAng(); toast('Neues Angebot ' + doc.nr);
});
$('b-pdf').addEventListener('click', async () => {
  if (!doc) return;
  const R = doc.typ === 'rechnung';
  if (!doc.kunde.name) { toast('Bitte zuerst den Namen vom Kunden eintragen'); return; }
  if (R && (!doc.kunde.strasse || !doc.kunde.ort)) toast('Hinweis: Für Rechnungen braucht ihr die Adresse vom Kunden');
  if (R && !S.iban) { toast('Bitte zuerst eure IBAN unter Einstellungen eintragen'); return; }
  await flush(); render(); setTimeout(() => window.print(), 50);
});
$('b-mail').addEventListener('click', async () => {
  if (!doc) return;
  const c = calc(doc), R = doc.typ === 'rechnung', A = ANLASS[doc.event.anlass] || ANLASS.sonst, vn = vorname(doc.kunde.name);
  const txt = R
    ? `Hallo ${vn || ''},\n\nvielen Dank nochmal für den tollen Abend! Im Anhang findet ihr unsere Rechnung ${doc.nr} über ${fmt(c.open)}.\nBitte überweist den Betrag bis ${dLong(addDays(doc.datum, doc.ziel || 0))} auf unser Konto (IBAN ${S.iban || '…'}).\n\nWir würden uns riesig über eine kurze Bewertung auf Google freuen!\n\nLiebe Grüße\n${S.ap}\n${S.name}\n${S.tel}`
    : `Hallo ${vn || ''},\n\nvielen Dank für eure Anfrage! Im Anhang findet ihr unser Angebot ${doc.nr} ${A.fuer}${doc.event.datum ? ' am ' + dLong(doc.event.datum) : ''} – gesamt ${fmt(c.gross)}.\n\nWenn alles passt, gebt uns einfach kurz Bescheid. Mit der Anzahlung von ${fmt(c.anz)} ist der Termin dann fix für euch reserviert.\nFragen oder Änderungswünsche? Ruft uns an oder schreibt auf WhatsApp.\n\nLiebe Grüße\n${S.ap}\n${S.name}\n${S.tel}`;
  try { await navigator.clipboard.writeText(txt); toast('Mail-Text kopiert – in die E-Mail einfügen'); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast('Mail-Text kopiert'); }
});
$('b-deldoc').addEventListener('click', async () => {
  if (!doc) return;
  if (!confirm(`${doc.typ === 'rechnung' ? 'Rechnung' : 'Angebot'} ${doc.nr} wirklich löschen? Das kann nicht rückgängig gemacht werden.`)) return;
  const { error } = await sb.from('dokumente').delete().eq('id', doc.id);
  if (error) { toast('Löschen fehlgeschlagen: ' + error.message); return; }
  DOCS = DOCS.filter(d => d.id !== doc.id); dirty = false; doc = null;
  angMode = 'list'; showAng(); toast('Gelöscht');
});
// Status des Angebots → Anfrage mitziehen
document.getElementById('form').addEventListener('change', e => {
  if (e.target.dataset.k === 'status' && doc && doc.anfrage_id) {
    const m = { angenommen: 'zusage', abgelehnt: 'absage', bezahlt: 'erledigt' }[doc.status];
    if (m) setAnfStatus(doc.anfrage_id, m);
  }
});

document.getElementById('form').addEventListener('change', e => {
  if (e.target.dataset.k === 'status' && doc && isConfirmedDoc(doc) && MAP_OK) setTimeout(async () => { await flush(); await ensureMappen(); }, 900);
});
// Liste
function renderList() {
  const q = $('q').value.toLowerCase();
  const L = DOCS.filter(x => !q || [x.nr, x.kunde.name, x.event.ort, (ANLASS[x.event.anlass] || {}).n].join(' ').toLowerCase().includes(q))
    .sort((a, b) => b.updated - a.updated);
  $('ls').innerHTML = L.map(x => `<div class="it${doc && x.id === doc.id ? ' cur' : ''}" data-id="${x.id}">
      <div><b>${x.typ === 'rechnung' ? 'Rechnung' : 'Angebot'} ${esc(x.nr)}</b> · ${esc(x.kunde.name || 'ohne Namen')}<div class="m">${esc((ANLASS[x.event.anlass] || {}).n || '')}${x.event.datum ? ' · ' + dShort(x.event.datum) : ''}${x.event.ort ? ' · ' + esc(x.event.ort) : ''}</div></div>
      <div class="p">${fmt(calc(x).gross)}</div>
      <div class="acts"><span class="st ${x.status}">${x.status}</span><span style="flex:1"></span>
        <button class="b sm" data-a="open">Öffnen</button><button class="b sm" data-a="dup">Kopie</button></div></div>`).join('')
    || '<div class="empty">Noch keine Angebote.</div>';
}
$('b-list').addEventListener('click', async () => { await flush(); angMode = 'list'; showAng(); });
function showAng() {
  $('dlist').hidden = angMode !== 'list'; $('deditor').hidden = angMode === 'list';
  if (angMode === 'list') renderDocList(); else { $('deditor').classList.remove('pvmode'); document.querySelectorAll('#edsw button').forEach(x => x.classList.toggle('on', x.dataset.w === 'ed')); showDoc(); requestAnimationFrame(fit); }
}
let dlf = 'alle';
const DSTAT = { offen: 'offen', angenommen: 'angenommen', abgelehnt: 'abgelehnt', bezahlt: 'bezahlt' };
const dcls = d => d.status === 'bezahlt' ? 'erledigt' : d.status === 'angenommen' ? 'zusage' : d.status === 'abgelehnt' ? 'absage' : d.typ === 'rechnung' ? 'neu' : 'angebot';
function renderDocList() {
  const q = $('dl-q').value.toLowerCase();
  document.querySelectorAll('#dl-f button').forEach(b => b.classList.toggle('on', b.dataset.f === dlf));
  const L = DOCS.filter(d => dlf === 'alle' || d.typ === dlf || d.status === dlf)
    .filter(d => !q || [d.nr, d.kunde.name, d.kunde.firma, d.event.ort, (ANLASS[d.event.anlass] || {}).n].join(' ').toLowerCase().includes(q))
    .sort((a, b) => (b.updated || 0) - (a.updated || 0));
  const sum = f => r2(DOCS.filter(f).reduce((t, d) => t + calc(d).gross, 0));
  const oA = DOCS.filter(d => d.typ === 'angebot' && d.status === 'offen'), oR = DOCS.filter(d => d.typ === 'rechnung' && d.status !== 'bezahlt');
  $('dl-sum').innerHTML = `<div><small>Offene Angebote</small><b>${oA.length}</b><span>${fmt(sum(d => d.typ === 'angebot' && d.status === 'offen')).replace(',00', '')}</span></div>
    <div><small>Angenommen</small><b>${DOCS.filter(d => d.typ === 'angebot' && d.status === 'angenommen').length}</b><span>${fmt(sum(d => d.typ === 'angebot' && d.status === 'angenommen')).replace(',00', '')}</span></div>
    <div class="${oR.length ? 'warn' : ''}"><small>Offene Rechnungen</small><b>${oR.length}</b><span>${fmt(r2(oR.reduce((t, d) => t + calc(d).open, 0))).replace(',00', '')} offen</span></div>
    <div><small>Dokumente gesamt</small><b>${DOCS.length}</b><span>${DOCS.filter(d => d.typ === 'rechnung').length} Rechnungen</span></div>`;
  $('dl-list').innerHTML = L.length ? `<div class="dth"><span>Nummer</span><span>Kunde</span><span>Event</span><span class="r">Betrag</span><span>Status</span></div>` + L.map(d => {
    const mm = typeof mapOfDoc === 'function' && MAP_OK ? mapOfDoc(d) : null, n = d.typ === 'angebot' && d.status === 'offen' && d.gueltig ? daysTo(d.gueltig) : null;
    return `<button class="dtr" data-id="${d.id}">
      <span class="nr"><i class="ty ${d.typ}">${d.typ === 'rechnung' ? 'R' : 'A'}</i><b>${esc(d.nr)}</b><small>${dShort(d.datum)}</small></span>
      <span class="ku"><b>${esc(d.kunde.name || 'ohne Namen')}</b><small>${esc((ANLASS[d.event.anlass] || ANLASS.sonst).n)}${mm ? ' · <em>Event-Mappe</em>' : ''}</small></span>
      <span class="ev">${d.event.datum ? dWd(d.event.datum) : '–'}<small>${esc(d.event.ort || '')}</small></span>
      <span class="r be"><b>${fmt(calc(d).gross)}</b>${d.typ === 'rechnung' && d.status !== 'bezahlt' && calc(d).paid ? `<small>offen ${fmt(calc(d).open)}</small>` : ''}</span>
      <span class="stc"><span class="st ${dcls(d)}">${DSTAT[d.status] || d.status}</span>${n !== null && n <= 3 ? `<small class="${n < 0 ? 'bad' : 'wn'}">${n < 0 ? 'abgelaufen' : 'läuft ab'}</small>` : ''}</span></button>`; }).join('')
    : `<div class="empty">${DOCS.length ? 'Nichts gefunden.' : 'Noch keine Angebote. Am einfachsten: bei einer Anfrage auf „Angebot erstellen“ tippen.'}</div>`;
}
$('dl-f').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; dlf = b.dataset.f; renderDocList(); });
$('dl-q').addEventListener('input', renderDocList);
$('dl-list').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (!b) return; doc = DOCS.find(d => d.id === b.dataset.id); angMode = 'edit'; showAng(); scrollTo(0, 0); });
$('dl-new').addEventListener('click', () => $('b-new').click());
$('edsw').addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (!b) return; document.querySelectorAll('#edsw button').forEach(x => x.classList.toggle('on', x === b)); $('deditor').classList.toggle('pvmode', b.dataset.w === 'pv'); scrollTo(0, 0); if (b.dataset.w === 'pv') requestAnimationFrame(fit); });
$('drawer').addEventListener('click', async e => {
  if (e.target.closest('[data-close]')) { $('drawer').classList.remove('on'); return; }
  const it = e.target.closest('.it'); if (!it) return;
  const x = DOCS.find(d => d.id === it.dataset.id), a = (e.target.closest('[data-a]') || {}).dataset?.a || 'open';
  await flush();
  if (a === 'open') { doc = x; showDoc(); $('drawer').classList.remove('on'); }
  if (a === 'dup') {
    const c = JSON.parse(JSON.stringify(x)); c.id = uid(); c.typ = 'angebot';
    try { c.nr = await nummer('angebot'); } catch (err) { toast('Fehler: ' + err.message); return; }
    c.status = 'offen'; c.datum = today(); c.gueltig = addDays(c.datum, 14); c.bed = BED_A; c.schluss = SCHLUSS_A; delete c.ang; delete c.anfrage_id;
    doc = c; save(); showDoc(); renderList(); toast('Kopie ' + c.nr + ' erstellt');
  }
});
$('q').addEventListener('input', renderList);
addEventListener('keydown', e => { if (e.key === 'Escape') $('drawer').classList.remove('on'); });

// ================= Ansichten =================
let view = 'dash';
let angMode = 'list';
function go(v, fromNav) {
  if (v === 'angebote') angMode = fromNav || !doc ? 'list' : 'edit';
  view = v;
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  document.querySelectorAll('.view').forEach(s => { s.hidden = s.id !== 'v-' + v; });
  if (v === 'angebote') showAng();
  if (v === 'anfragen' && curAnf) { const a = ANF.find(x => x.id === curAnf); if (a) renderAnf(a); }
  scrollTo(0, 0);
  if (v === 'kalender') renderKal();
  if (v === 'einst') bindSettings();
  if (v === 'dash') renderDash();
  if (v === 'events') renderEvents();
  try { history.replaceState(null, '', '#' + v); } catch (e) {}
}
document.querySelectorAll('#tabs button').forEach(b => b.addEventListener('click', async () => { if (view === 'angebote') await flush(); go(b.dataset.v, true); }));

// ================= Anfragen =================
const ART2AN = ART_FORM;
const STAT = { neu: 'Neu', angebot: 'Angebot', zusage: 'Zusage', absage: 'Absage', erledigt: 'Erledigt' };
let afilt = 'offen';
async function loadAnf() {
  const { data, error } = await sb.from('anfragen').select('*').order('created_at', { ascending: false });
  if (error) { toast('Anfragen laden fehlgeschlagen: ' + error.message); return; }
  ANF = data || [];
  const n = ANF.filter(a => a.status === 'neu').length;
  $('cnt-neu').textContent = n || '';
  document.title = (n ? `(${n}) ` : '') + 'SEV Büro';
  renderAnfList();
  if (curAnf) { const a = ANF.find(x => x.id === curAnf); if (a) renderAnf(a); }
}
const ago = t => { const m = Math.round((Date.now() - new Date(t)) / 60000); if (m < 60) return `vor ${Math.max(1, m)} Min.`; const h = Math.round(m / 60); if (h < 24) return `vor ${h} Std.`; const d = Math.round(h / 24); return d === 1 ? 'gestern' : `vor ${d} Tagen`; };
function renderAnfList() {
  const q = $('aq').value.toLowerCase();
  const L = ANF.filter(a => afilt === 'alle' ? true : afilt === 'offen' ? ['neu', 'angebot'].includes(a.status) : a.status === afilt)
    .filter(a => !q || [a.name, a.kontakt, a.ort, a.art, a.nachricht].join(' ').toLowerCase().includes(q));
  $('alist').innerHTML = L.map(a => `<button class="aq${a.id === curAnf ? ' cur' : ''}" data-id="${a.id}">
      <div class="r1"><b>${a.status === 'neu' ? '<span class="dot"></span>' : ''}${esc(a.name)}</b>${a.richtpreis ? `<span class="pr">ca. ${fmt(a.richtpreis).replace(',00', '')}</span>` : ''}</div>
      <div class="m">${esc(a.art || 'Event')}${a.datum ? ' · ' + dShort(a.datum) : ''}${a.gaeste ? ' · ' + a.gaeste + ' Gäste' : ''}${a.ort ? ' · ' + esc(a.ort) : ''}</div>
      <div class="r3"><span class="st ${a.status}">${STAT[a.status] || a.status}</span><span>${ago(a.created_at)}</span></div></button>`).join('')
    || `<div class="empty">${ANF.length ? 'Nichts in diesem Filter.' : 'Noch keine Anfragen. Sobald jemand das Formular auf der Website abschickt, erscheint es hier.'}</div>`;
}
$('afilt').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; afilt = b.dataset.f; document.querySelectorAll('#afilt button').forEach(x => x.classList.toggle('on', x === b)); renderAnfList(); });
$('aq').addEventListener('input', renderAnfList);
$('a-reload').addEventListener('click', () => { loadAnf(); toast('Aktualisiert'); });
$('alist').addEventListener('click', e => { const b = e.target.closest('.aq'); if (!b) return; curAnf = b.dataset.id; renderAnfList(); renderAnf(ANF.find(a => a.id === curAnf)); document.querySelector('.split').classList.add('show'); scrollTo(0, 0); });
function clash(a) {
  if (!a.datum) return [];
  return [...new Set([...ANF.filter(x => x.id !== a.id && x.datum === a.datum && x.status === 'zusage').map(x => x.name),
          ...DOCS.filter(d => d.event.datum === a.datum && d.anfrage_id !== a.id && ['angenommen', 'bezahlt'].includes(d.status)).map(d => d.kunde.name),
          ...MAP.filter(m => m.anfrage_id !== a.id && !m.daten.storniert && m.daten.kopf.datum === a.datum).map(m => m.daten.kopf.name)])];
}
function renderAnf(a) {
  if (!a) { $('adetail').innerHTML = '<div class="empty">Anfrage links auswählen.</div>'; return; }
  const k = a.kontakt || '', mail = isMail(k) ? k.trim() : '', tel = mail || k.replace(/\D/g, '').length < 6 ? '' : k.replace(/[^\d+]/g, '');
  const wa = tel ? 'https://wa.me/' + tel.replace(/^\+/, '').replace(/^0/, '43') : '';
  const docsA = DOCS.filter(d => d.anfrage_id === a.id);
  const cl = clash(a);
  const tage = a.datum ? Math.round((pd(a.datum) - pd(today())) / 864e5) : null;
  const mp = MAP.find(m => m.anfrage_id === a.id);
  $('adetail').innerHTML = `
    <button class="b sm back" id="a-back">‹ Zurück</button>
    <div class="dh"><div><h2>${esc(a.name)}</h2><div class="sub">${esc(a.art || 'Anfrage')} · eingegangen ${new Date(a.created_at).toLocaleString('de-AT', { dateStyle: 'medium', timeStyle: 'short' })} (${ago(a.created_at)})</div></div>
      ${a.richtpreis ? `<div class="rp"><small>Richtpreis</small><div class="big">ca. ${fmt(a.richtpreis).replace(',00', '')}</div></div>` : ''}</div>
    <div class="acts">
      ${mp ? '<button class="b main" id="a-map">Event-Mappe öffnen</button>' : ''}
      ${docsA.map(d => `<button class="b" data-doc="${d.id}">${d.typ === 'rechnung' ? 'Rechnung' : 'Angebot'} ${esc(d.nr)}</button>`).join('')}
      <button class="b${mp || docsA.length ? '' : ' main'}" id="a-ang">${docsA.length ? '+ Weiteres Angebot' : 'Angebot erstellen →'}</button>
      ${tel ? `<a class="b" href="tel:${esc(tel)}">Anrufen</a><a class="b" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a>` : ''}
      ${mail ? `<a class="b" href="mailto:${esc(mail)}">E-Mail</a>` : ''}
    </div>
    ${cl.length ? `<div class="box warnbox"><small>Achtung – Termin schon vergeben</small>Am ${dLong(a.datum)} habt ihr schon eine Zusage: ${esc(cl.join(', '))}</div>` : ''}
    <div class="agrid">
      <div>
        <div class="facts">
          <div><small>Datum</small><b>${a.datum ? dWd(a.datum) : '–'}</b>${tage !== null ? `<span class="hint">${tage < 0 ? 'schon vorbei' : tage === 0 ? 'heute' : 'in ' + tage + ' Tagen'}</span>` : ''}</div>
          <div><small>Ort</small><b>${esc(a.ort || '–')}</b></div>
          <div><small>Gäste</small><b>${a.gaeste ?? '–'}</b></div>
          <div><small>Kontakt <button class="mini-ed" id="a-kedit" title="Kontakt ändern">✎ ändern</button></small><b class="brk">${esc(k)}</b>${!mail && !tel ? '<span class="hint" style="color:var(--warn)">keine gültige E-Mail/Telefonnummer</span>' : ''}</div>
        </div>
        ${a.preisrechner ? `<div class="box"><small>Auswahl im Preisrechner</small>${esc(a.preisrechner.replace(/^Preisrechner: /, ''))}</div>` : ''}
        ${a.nachricht ? `<div class="box nb"><small>Nachricht</small>${esc(a.nachricht).replace(/\n/g, '<br>')}</div>` : ''}
      </div>
      <section class="pane">
        <h3>Status</h3>
        <div class="stsel" id="a-st">${Object.entries(STAT).map(([v, n]) => `<button data-s="${v}" class="st ${v}${v === a.status ? ' on' : ''}">${n}</button>`).join('')}</div>
        <label class="f" style="margin-top:12px">Eure Notizen <span class="lock">nur intern</span><textarea id="a-notiz" rows="6" placeholder="z. B. angerufen am …, will noch Bodennebel, Location hat nur 1 Steckdose …">${esc(a.notiz || '')}</textarea></label>
        <p class="hint" id="a-sv"></p>
        <div class="acts" style="margin:4px 0 0"><button class="b sm danger" id="a-abs">${a.status === 'absage' ? 'Absage-Nachricht senden' : 'Absagen &amp; Kunde benachrichtigen'}</button><button class="b danger sm" id="a-del">Anfrage löschen</button></div>
      </section>
    </div>`;
  $('a-back').onclick = () => { document.querySelector('.split').classList.remove('show'); };
  $('a-st').onclick = e => { const b2 = e.target.closest('[data-s]'); if (!b2 || b2.dataset.s === a.status) return; if (b2.dataset.s === 'absage') return openAbsage(a); setAnfStatus(a.id, b2.dataset.s); };
  let nt; $('a-notiz').oninput = e => { clearTimeout(nt); $('a-sv').textContent = 'Speichert …'; nt = setTimeout(async () => {
    const { error } = await sb.from('anfragen').update({ notiz: e.target.value }).eq('id', a.id);
    a.notiz = e.target.value; $('a-sv').textContent = error ? '⚠ ' + error.message : 'Notiz gespeichert ✓'; }, 700); };
  $('a-ang').onclick = () => angebotAus(a);
  if ($('a-map')) $('a-map').onclick = () => openMappe(mp.id);
  if ($('a-abs')) $('a-abs').onclick = () => openAbsage(a);
  $('a-kedit').onclick = async () => { const v = (prompt('E-Mail oder Telefonnummer:', a.kontakt || '') || '').trim(); if (!v || v === a.kontakt) return; if (v.length < 3) return toast('Zu kurz');
    const { error } = await sb.from('anfragen').update({ kontakt: v.slice(0, 160) }).eq('id', a.id); if (error) return toast('Nicht gespeichert: ' + error.message); a.kontakt = v.slice(0, 160); renderAnf(a); renderAnfList(); toast('Kontakt geändert'); };
  $('adetail').querySelectorAll('[data-doc]').forEach(b => b.onclick = async () => { await flush(); doc = DOCS.find(d => d.id === b.dataset.doc); go('angebote'); });
  $('a-del').onclick = async () => {
    if (!confirm(`Anfrage von ${a.name} wirklich löschen? Das kann nicht rückgängig gemacht werden.`)) return;
    const { error } = await sb.from('anfragen').delete().eq('id', a.id);
    if (error) { toast('Löschen fehlgeschlagen: ' + error.message); return; }
    curAnf = null; renderAnf(null); document.querySelector('.split').classList.remove('show'); loadAnf(); toast('Anfrage gelöscht');
  };
}
async function setAnfStatus(id, st) {
  const { error } = await sb.from('anfragen').update({ status: st }).eq('id', id);
  if (error) { toast('Status nicht gespeichert: ' + error.message); return; }
  const a = ANF.find(x => x.id === id); if (a) a.status = st;
  $('cnt-neu').textContent = ANF.filter(x => x.status === 'neu').length || '';
  renderAnfList();
  if (['zusage', 'erledigt'].includes(st) && MAP_OK && !MAP.some(m => m.anfrage_id === id)) await ensureMappen();
  if (curAnf === id && view === 'anfragen') renderAnf(a);
}
async function angebotAus(a) {
  await flush();
  let x; try { x = await newDoc(); } catch (e) { toast('Fehler: ' + e.message); return; }
  doc = x;
  const lines = [['Name', a.name], ['Kontakt', a.kontakt], ['Art', a.art], ['Datum', a.datum], ['Ort', a.ort], ['Gaeste', a.gaeste], ['Nachricht', (a.nachricht || '').replace(/\s+/g, ' ')]]
    .filter(l => l[1] !== null && l[1] !== undefined && l[1] !== '').map(l => l[0] + '\t' + l[1]);
  const res = importText(lines.join('\n') + '\n' + (a.preisrechner || ''));
  doc.anfrage_id = a.id;
  if (a.status === 'neu') await setAnfStatus(a.id, 'angebot');
  save(); go('angebote');
  $('imp-res').innerHTML = res; document.querySelector('.imp').open = true;
  toast('Angebot ' + doc.nr + ' für ' + a.name + ' erstellt');
}

// ================= Kalender =================
let kMon = new Date(); kMon.setDate(1);
function events() {
  const E = [], seenA = new Set(), seenD = new Set();
  MAP.forEach(m => { const k = m.daten.kopf; docsOf(m).forEach(d => seenD.add(d.id)); if (m.anfrage_id) seenA.add(m.anfrage_id);
    if (!k.datum || m.daten.storniert) return;
    E.push({ d: k.datum, c: 'z', t: (k.name || 'Event') + (k.beginn ? ' ' + k.beginn : ''), open: () => openMappe(m.id) }); });
  DOCS.forEach(d => { if (seenD.has(d.id) || !d.event.datum || d.status === 'abgelehnt') return;
    const c = ['angenommen', 'bezahlt'].includes(d.status) ? 'z' : 'a';
    if (d.anfrage_id) { if (seenA.has(d.anfrage_id) && c === 'a') return; seenA.add(d.anfrage_id); }
    E.push({ d: d.event.datum, c, t: (d.kunde.name || d.nr) + (c === 'a' ? ' (Angebot)' : ''), open: () => { doc = d; go('angebote'); } }); });
  ANF.forEach(a => { if (!a.datum || seenA.has(a.id) || ['absage', 'erledigt'].includes(a.status)) return;
    E.push({ d: a.datum, c: a.status === 'zusage' ? 'z' : a.status === 'angebot' ? 'a' : 'n', t: a.name, open: () => openAnf(a) }); });
  return E.sort((x, y) => x.d.localeCompare(y.d) || x.c.localeCompare(y.c));
}
let KEV = [];
function renderKal() {
  KEV = events();
  const y = kMon.getFullYear(), m = kMon.getMonth();
  $('k-title').textContent = MON[m] + ' ' + y;
  const first = new Date(y, m, 1), start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
  let h = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(d => `<div class="wd">${d}</div>`).join('');
  const td = today();
  for (let i = 0; i < 42; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i); const s = iso(d);
    if (i >= 35 && d.getMonth() !== m) break;
    const ev = KEV.map((e, j) => [e, j]).filter(([e]) => e.d === s);
    h += `<div class="kd${d.getMonth() !== m ? ' o' : ''}${s === td ? ' t' : ''}${[0, 6].includes(d.getDay()) ? ' we' : ''}"><span>${d.getDate()}</span>${ev.map(([e, j]) => `<button class="ev ${e.c}" data-j="${j}" title="${esc(e.t)}">${esc(e.t)}</button>`).join('')}</div>`;
  }
  $('kgrid').innerHTML = h;
  const up = KEV.map((e, j) => [e, j]).filter(([e]) => e.d >= td).slice(0, 15);
  $('knext').innerHTML = up.map(([e, j]) => `<button class="aq" data-j="${j}"><div class="r1"><b>${esc(e.t)}</b><span class="pr">${dWd(e.d)}</span></div><div class="r3"><span class="st ${e.c === 'z' ? 'zusage' : e.c === 'a' ? 'angebot' : 'neu'}">${e.c === 'z' ? 'Zusage' : e.c === 'a' ? 'Angebot' : 'Neue Anfrage'}</span><span>in ${Math.round((pd(e.d) - pd(td)) / 864e5)} Tagen</span></div></button>`).join('') || '<div class="empty">Keine kommenden Termine.</div>';
}
['kgrid', 'knext'].forEach(id => $(id).addEventListener('click', e => { const b = e.target.closest('[data-j]'); if (b) KEV[+b.dataset.j].open(); }));
$('k-prev').onclick = () => { kMon.setMonth(kMon.getMonth() - 1); renderKal(); };
$('k-next').onclick = () => { kMon.setMonth(kMon.getMonth() + 1); renderKal(); };
$('k-today').onclick = () => { kMon = new Date(); kMon.setDate(1); renderKal(); };

// ================= Einstellungen =================
function renderCrew() {
  const C = S.crew = Array.isArray(S.crew) && S.crew.length ? S.crew : crew().map(c => ({ ...c }));
  $('crewl').innerHTML = C.map(c => `<div class="crow" data-c="${c.id}"><span class="av">${esc(initials(c.name))}</span><input data-c="name" value="${esc(c.name)}" placeholder="Name"><input data-c="tel" value="${esc(c.tel || '')}" placeholder="Telefon"><input data-c="rollen" value="${esc((c.rollen || []).join(', '))}" placeholder="Rollen, z. B. DJ, Licht"><button class="ic x" data-cdel title="Entfernen">✕</button></div>`).join('');
}
function bindSettings() {
  renderCrew();
  document.querySelectorAll('[data-s]').forEach(el => { el.value = S[el.dataset.s] ?? ''; });
  $('nrinfo').textContent = `Nächste Nummern: Angebot ${nrA(NEXT.a)} · Rechnung ${nrR(NEXT.r)}`;
}
let setT;
$('v-einst').addEventListener('input', e => {
  const el = e.target; if (!el.dataset.s) return;
  S[el.dataset.s] = el.value; $('setst').textContent = 'Speichert …';
  clearTimeout(setT); setT = setTimeout(async () => {
    const error = await saveSettings();
    $('setst').textContent = error ? '⚠ ' + error.message : 'Gespeichert ✓';
  }, 700);
});
$('b-exp').addEventListener('click', async () => {
  await flush(); if (typeof flushAllMappen === 'function') await flushAllMappen();
  const [a, d, s, m] = await Promise.all([sb.from('anfragen').select('*'), sb.from('dokumente').select('*'), sb.from('einstellungen').select('*'), sb.from('mappen').select('*')]);
  const blob = new Blob([JSON.stringify({ v: 3, exportiert: new Date().toISOString(), anfragen: a.data, dokumente: d.data, einstellungen: s.data, mappen: m.error ? [] : m.data }, null, 1)], { type: 'application/json' });
  const l = document.createElement('a'); l.href = URL.createObjectURL(blob); l.download = `SEV-Buero-Backup-${today()}.json`; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 2000);
  toast('Backup heruntergeladen');
});
$('b-impf').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const j = JSON.parse(await f.text()); if (!Array.isArray(j.docs)) throw new Error('Keine Offline-Backup-Datei');
    const ids = new Set(DOCS.map(d => d.id)); const neu = j.docs.filter(d => !ids.has(d.id));
    if (neu.length) {
      const rows = neu.map(x => ({ id: x.id, typ: x.typ, nr: x.nr, status: x.status, kunde_name: x.kunde.name || null, event_datum: x.event.datum || null, summe: calc(x).gross, daten: x }));
      const { error } = await sb.from('dokumente').upsert(rows); if (error) throw error;
      DOCS.push(...neu); $('cnt').textContent = '(' + DOCS.length + ')';
    }
    toast(neu.length + ' Angebote/Rechnungen übernommen');
  } catch (err) { toast('Fehler: ' + (err.message || err)); }
  e.target.value = '';
});


// =====================================================================
//  EVENT-MAPPEN, DASHBOARD, LIVE-MODUS
// =====================================================================
let MAP = [];             // alle Event-Mappen
let FILES = [];           // Datei-Metadaten (ohne Inhalt)
let MAP_OK = true;        // false = Datenbank-Update 1 fehlt noch
let curMap = null, mTab = 'info', mfilt = 'kommend';
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const hm2min = s => { const m = /^(\d{1,2}):(\d{2})/.exec(s || ''); return m ? (+m[1]) * 60 + (+m[2]) : null; };
const min2hm = n => { n = ((Math.round(n) % 1440) + 1440) % 1440; return String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0'); };
const daysTo = s => s ? Math.round((pd(s) - pd(today())) / 864e5) : null;
const plural = (n, a, b) => n === 1 ? a : b;
const telHref = t => (t || '').replace(/[^\d+]/g, '');
const euro0 = n => fmt(n).replace(',00 €', ' €');
const IC = {
  aufbau: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  technik: '<path d="M4 21V14M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  empfang: '<path d="M8 22h8M12 15v7M7 3h10l-1 7a4 4 0 0 1-8 0z"/>',
  einzug: '<path d="M12 21s-7-4.4-9.3-9A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 9.3 6c-2.3 4.6-9.3 9-9.3 9z"/>',
  rede: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
  essen: '<path d="M3 2v7a3 3 0 0 0 6 0V2M6 9v13M18 22V2c-2.5 1-4 3.5-4 7v4h4"/>',
  tanz: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/>',
  torte: '<path d="M3 21h18M5 21v-7h14v7M5 14c2 2 3-1 5 0s3 2 5 0 3-1 4 0M12 14V9M12 5c1.2 1.2 1.2 2.4 0 3.2-1.2-.8-1.2-2 0-3.2z"/>',
  party: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  programm: '<path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z"/>',
  pause: '<path d="M10 4H6v16h4zM18 4h-4v16h4z"/>',
  abbau: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'
};
const TYP = { aufbau: 'Aufbau', technik: 'Technik / Soundcheck', empfang: 'Empfang', einzug: 'Einzug', rede: 'Rede / Ansage', essen: 'Essen', tanz: 'Tanz', torte: 'Torte', party: 'Party / Musik', programm: 'Programmpunkt', pause: 'Pause', abbau: 'Abbau' };
const icon = (k, s = 18) => `<svg class="ico" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${IC[k] || IC.programm}</svg>`;
const KATS = ['Organisation', 'Technik', 'Musik', 'Transport', 'Aufbau', 'Nachbereitung'];
const GENRES = ['Schlager', 'Austropop', 'Pop', 'Charts', '80er', '90er', '2000er', 'Rock', 'House', 'Techno', 'Hip-Hop', 'Latin', 'Volksmusik', 'Oldies', 'Après-Ski', 'Ballermann', 'Disco', 'R&B'];

// ---------- Vorlagen ----------
// Zeiten relativ zum Musikbeginn (Minuten). Dauer in Minuten.
const ABL_VORL = {
  hochzeit: { n: 'Hochzeit', items: [[-180, 120, 'Aufbau', 'aufbau'], [-60, 30, 'Soundcheck & Lichttest', 'technik'], [0, 60, 'Sektempfang', 'empfang', 'Lockere Hintergrundmusik'], [60, 5, 'Einzug Brautpaar', 'einzug', 'Einzugslied'], [65, 25, 'Begrüßung & Reden', 'rede', 'Mikrofon bereit, Musik leise'], [90, 90, 'Abendessen', 'essen', 'Dinner-Musik'], [180, 5, 'Eröffnungstanz', 'tanz', 'Eröffnungstanz-Song'], [185, 115, 'Party', 'party'], [300, 15, 'Hochzeitstorte', 'torte', 'Torten-Song'], [315, 15, 'Brautstraußwurf', 'programm'], [330, 150, 'Party', 'party'], [480, 90, 'Abbau', 'abbau']] },
  geburtstag: { n: 'Geburtstag & Party', items: [[-120, 90, 'Aufbau', 'aufbau'], [-30, 20, 'Soundcheck', 'technik'], [0, 30, 'Einlass & Ankommen', 'empfang', 'Hintergrundmusik'], [30, 10, 'Begrüßung', 'rede'], [40, 60, 'Buffet', 'essen'], [100, 10, 'Torte & Ständchen', 'torte', 'Geburtstagslied'], [110, 190, 'Party', 'party'], [300, 60, 'Abbau', 'abbau']] },
  firma: { n: 'Firmen- & Weihnachtsfeier', items: [[-150, 120, 'Aufbau', 'aufbau'], [-30, 20, 'Soundcheck & Mikrotest', 'technik'], [0, 30, 'Empfang', 'empfang'], [30, 15, 'Begrüßung Geschäftsführung', 'rede'], [45, 75, 'Essen', 'essen'], [120, 30, 'Ehrungen & Präsentation', 'programm', 'Beamer & Mikro'], [150, 150, 'Party', 'party'], [300, 60, 'Abbau', 'abbau']] },
  ball: { n: 'Ball & Maturaball', items: [[-300, 240, 'Aufbau & Lichtprogrammierung', 'aufbau'], [-60, 45, 'Soundcheck', 'technik'], [0, 30, 'Einlass', 'empfang'], [30, 30, 'Eröffnung & Polonaise', 'tanz', 'Polonaise'], [60, 180, 'Tanz & Party', 'party'], [240, 20, 'Mitternachtseinlage', 'programm'], [260, 160, 'Party', 'party'], [420, 120, 'Abbau', 'abbau']] },
  zelt: { n: 'Zelt- & Vereinsfest', items: [[-300, 240, 'Aufbau & Strom', 'aufbau'], [-60, 45, 'Soundcheck', 'technik'], [0, 60, 'Einlass', 'empfang'], [60, 15, 'Begrüßung Verein', 'rede'], [75, 285, 'Party', 'party'], [360, 120, 'Abbau', 'abbau']] },
  fasching: { n: 'Fasching & Clubnacht', items: [[-240, 180, 'Aufbau & Lichtprogrammierung', 'aufbau'], [-60, 45, 'Soundcheck', 'technik'], [0, 60, 'Einlass', 'empfang'], [60, 20, 'Showeinlage / Prämierung', 'programm'], [80, 280, 'Party', 'party'], [360, 120, 'Abbau', 'abbau']] }
};
// Checkliste: [Kategorie, Aufgabe, Tage relativ zum Event, Priorität]
const CHK_VORL = [
  ['Organisation', 'Vorgespräch mit Kunden geführt', -60, 'normal'], ['Organisation', 'Ablaufplan mit Kunden abgestimmt', -14, 'hoch'],
  ['Organisation', 'Location-Ansprechpartner kontaktiert', -21, 'normal'], ['Organisation', 'Anzahlung erhalten', -7, 'hoch'], ['Organisation', 'Restzahlung eingegangen', -7, 'hoch'],
  ['Technik', 'Mietgeräte reserviert (falls nötig)', -14, 'normal'], ['Technik', 'Lichtshow vorprogrammiert', -3, 'normal'], ['Technik', 'Equipment geprüft & getestet', -2, 'hoch'],
  ['Technik', 'Funkmikros & Akkus geladen', -1, 'hoch'], ['Technik', 'Backup: Laptop/USB mit Musik bereit', -1, 'hoch'],
  ['Musik', 'Musikwünsche vom Kunden erhalten', -14, 'normal'], ['Musik', 'Songs für Programmpunkte besorgt', -3, 'hoch'], ['Musik', 'Playlists vorbereitet', -2, 'normal'],
  ['Transport', 'Fahrzeug / Anhänger organisiert', -7, 'normal'], ['Transport', 'Zufahrt & Ladezone geklärt', -7, 'normal'], ['Transport', 'Alles eingeladen (Packliste)', 0, 'hoch'],
  ['Aufbau', 'Strom geprüft (FI, Absicherung)', 0, 'hoch'], ['Aufbau', 'Kabel gesichert & abgeklebt', 0, 'hoch'], ['Aufbau', 'Soundcheck & Lichttest', 0, 'hoch'],
  ['Nachbereitung', 'Equipment ausgeladen & geprüft', 1, 'normal'], ['Nachbereitung', 'Rechnung verschickt', 2, 'hoch'], ['Nachbereitung', 'Bewertung beim Kunden angefragt', 3, 'normal'], ['Nachbereitung', 'Fotos & Videos gesichert', 3, 'niedrig']
];
const vorlagen = () => (S.vorlagen = S.vorlagen || { ablauf: [], check: [] });

// ---------- Zuordnung: welche Angebote/Rechnungen gehören zur Mappe ----------
function docsOf(m) {
  if (!m) return [];
  const base = m.dokument_id ? DOCS.find(d => d.id === m.dokument_id) : null;
  return DOCS.filter(d => d.mappe_id === m.id || (m.anfrage_id && d.anfrage_id === m.anfrage_id) || d.id === m.dokument_id || (base && d.ang && d.ang === base.nr));
}
const mapOfDoc = d => MAP.find(m => docsOf(m).includes(d));
const anfOf = m => m && m.anfrage_id ? ANF.find(a => a.id === m.anfrage_id) : null;
const isConfirmedDoc = d => d.typ === 'rechnung' || ['angenommen', 'bezahlt'].includes(d.status);

// ---------- Finanzen einer Veranstaltung (eine Quelle der Wahrheit) ----------
function fin(m) {
  const ds = docsOf(m);
  const by = (a, b) => (b.updated || 0) - (a.updated || 0);
  const rech = ds.filter(d => d.typ === 'rechnung').sort(by)[0];
  const ang = ds.filter(d => d.typ === 'angebot' && ['angenommen', 'bezahlt'].includes(d.status)).sort(by)[0] || ds.filter(d => d.typ === 'angebot' && d.status !== 'abgelehnt').sort(by)[0];
  const basis = rech || ang || null;
  const total = basis ? calc(basis).gross : 0;
  const anzP = ang ? (+ang.anzahlung || 0) : (basis ? (+basis.anzahlung || 0) : 30);
  const anz = r2(total * anzP / 100);
  const zl = (m.daten.zahlungen || []);
  let paid = r2(zl.reduce((t, z) => t + (+z.betrag || 0), 0));
  const implicit = !zl.length && ds.some(d => d.status === 'bezahlt');
  if (implicit) paid = total;
  const offen = r2(Math.max(0, total - paid));
  const kopf = m.daten.kopf || {};
  const anzDue = m.daten.finanz?.anzFaellig || addDays(m.daten.zusage || (m.created_at || '').slice(0, 10) || today(), 7);
  const restDue = rech ? addDays(rech.datum, rech.ziel || 0) : (kopf.datum ? addDays(kopf.datum, -7) : null);
  const t = today();
  const overAnz = total > 0 && anz > 0 && paid + 0.009 < anz && anzDue && anzDue < t;
  const overRest = total > 0 && paid + 0.009 < total && restDue && restDue < t;
  let status = 'kein Angebot', cls = 'neu';
  if (basis) {
    if (total > 0 && paid + 0.009 >= total) { status = 'bezahlt'; cls = 'erledigt'; }
    else if (paid > 0 && paid + 0.009 >= anz) { status = 'Anzahlung erhalten'; cls = 'angebot'; }
    else if (paid > 0) { status = 'teilweise bezahlt'; cls = 'angebot'; }
    else { status = 'Anzahlung offen'; cls = 'neu'; }
    if (overAnz || overRest) { status = 'überfällig'; cls = 'absage'; }
  }
  const overAmt = overRest ? offen : overAnz ? r2(anz - paid) : 0;
  return { overAmt, ds, rech, ang, basis, total, anzP, anz, paid, offen, anzDue, restDue, overAnz, overRest, overdue: overAnz || overRest, status, cls, implicit };
}

// ---------- Fortschritt ----------
function progress(m) {
  const c = m.daten.check || [];
  if (!c.length) return 0;
  return Math.round(c.filter(x => x.done).length / c.length * 100);
}

// ---------- Mappe anlegen ----------
function newMappeDaten(a, d) {
  const ev = d ? d.event : {}, ku = d ? d.kunde : {};
  const anlass = (d && d.event.anlass) || ART_FORM[a?.art] || 'sonst';
  const kontakt = a?.kontakt || '';
  const kopf = {
    name: ku.name || a?.name || '', email: ku.email || (kontakt.includes('@') ? kontakt : ''), tel: ku.tel || (!kontakt.includes('@') ? kontakt : ''),
    anlass, datum: ev.datum || a?.datum || '', beginn: ev.beginn || '', ende: ev.ende || '', ort: ev.ort || a?.ort || '', gaeste: ev.gaeste || (a?.gaeste ?? '')
  };
  const x = { kopf, notizen: a?.notiz || '', ablauf: [], location: { name: kopf.ort || '' }, check: [], kats: [],
    musik: { genres: [], must: [], nogo: [], playlists: [], moderation: '', wuensche: a?.nachricht || '' },
    zahlungen: [], finanz: {}, zusage: today(), live: { notizen: [], gespielt: [] } };
  x.ablauf = tplAblauf(ABL_VORL[anlass] ? anlass : 'geburtstag', kopf.beginn || '18:00'); x.ablaufBasis = kopf.beginn || '18:00';
  x.check = tplCheck(CHK_VORL);
  return x;
}
function tplAblauf(key, beginn, custom) {
  const B = hm2min(beginn) ?? 1080;
  const items = custom ? custom.items : ABL_VORL[key].items;
  return items.map(([o, dur, t, typ, song]) => ({ id: uid(), zeit: min2hm(B + o), dauer: dur, titel: t, typ: typ || 'programm', song: song && !custom ? '' : (song || ''), link: '', notiz: !custom && song ? song : '' }));
}
function tplCheck(list) { return list.map(([kat, text, off, prio]) => ({ id: uid(), kat, text, off, prio: prio || 'normal', faellig: null, done: false })); }
// Fälligkeit aus Event-Datum ableiten (bleibt synchron, wenn das Datum sich ändert)
const dueOf = (m, c) => c.faellig || (c.off !== undefined && c.off !== null && m.daten.kopf?.datum ? addDays(m.daten.kopf.datum, c.off) : null);

async function ensureMappen() {
  if (!MAP_OK) return;
  const neu = [];
  // 1) Zusagen aus Anfragen
  ANF.filter(a => ['zusage', 'erledigt'].includes(a.status) || DOCS.some(d => d.anfrage_id === a.id && isConfirmedDoc(d)))
    .forEach(a => { if (!MAP.some(m => m.anfrage_id === a.id)) {
      const d = DOCS.filter(x => x.anfrage_id === a.id).sort((p, q) => (isConfirmedDoc(q) - isConfirmedDoc(p)) || (q.updated - p.updated))[0];
      neu.push({ id: uid(), anfrage_id: a.id, dokument_id: null, daten: newMappeDaten(a, d) }); } });
  // 2) Angenommene Angebote/Rechnungen ohne Anfrage
  DOCS.filter(d => !d.anfrage_id && isConfirmedDoc(d)).forEach(d => {
    if (MAP.some(m => docsOf(m).includes(d)) || neu.some(n => n.dokument_id === d.id)) return;
    const root = d.typ === 'rechnung' && d.ang ? (DOCS.find(x => x.nr === d.ang) || d) : d;
    if (MAP.some(m => m.dokument_id === root.id) || neu.some(n => n.dokument_id === root.id)) return;
    neu.push({ id: uid(), anfrage_id: null, dokument_id: root.id, daten: newMappeDaten(null, root) });
  });
  if (!neu.length) return;
  const rows = neu.map(n => ({ ...n, event_datum: n.daten.kopf.datum || null, titel: mTitle(n), updated_at: new Date().toISOString() }));
  const { data, error } = await sb.from('mappen').upsert(rows, { onConflict: 'id', ignoreDuplicates: true }).select();
  if (error) { toast('Event-Mappen konnten nicht angelegt werden: ' + error.message); return; }
  (data || rows).forEach(r => { if (!MAP.some(m => m.id === r.id)) MAP.push(r); });
  toast(neu.length + ' ' + plural(neu.length, 'Event-Mappe', 'Event-Mappen') + ' angelegt');
}
function mTitle(m) {
  const k = m.daten.kopf || {}; const A = ANLASS[k.anlass] || ANLASS.sonst;
  return (k.name || 'Ohne Namen') + ' – ' + A.n;
}
async function loadMappen() {
  const [m, f] = await Promise.all([
    sb.from('mappen').select('*').order('event_datum', { ascending: true }),
    sb.from('dateien').select('id,created_at,mappe_id,name,typ,kategorie,groesse').order('created_at', { ascending: false })]);
  if (m.error) { MAP_OK = false; MAP = []; FILES = []; return; }
  MAP_OK = true; MAP = m.data || []; FILES = f.data || [];
  MAP.forEach(x => { x.daten = Object.assign(newMappeShape(), x.daten || {}); });
}
function newMappeShape() { return { kopf: {}, notizen: '', ablauf: [], location: {}, check: [], kats: [], musik: { genres: [], must: [], nogo: [], playlists: [], moderation: '', wuensche: '' }, zahlungen: [], finanz: {}, team: [], live: { notizen: [], gespielt: [] } }; }

// ---------- Speichern (verzögert, ohne Datenverlust) ----------
const mTimers = {}, mDirty = new Set();
function saveMappe(m, quiet) {
  m.updated_at = new Date().toISOString();
  mDirty.add(m.id); setMst('Speichert …');
  clearTimeout(mTimers[m.id]); mTimers[m.id] = setTimeout(() => flushMappe(m), quiet ? 300 : 700);
}
async function flushMappe(m) {
  if (!mDirty.has(m.id)) return;
  mDirty.delete(m.id);
  const row = { id: m.id, anfrage_id: m.anfrage_id || null, dokument_id: m.dokument_id || null, event_datum: m.daten.kopf.datum || null, titel: mTitle(m), daten: m.daten, updated_at: m.updated_at };
  const { error } = await sb.from('mappen').upsert(row);
  if (error) { mDirty.add(m.id); setMst('⚠ Nicht gespeichert'); toast('Event-Mappe nicht gespeichert: ' + error.message); return; }
  setMst('Gespeichert ✓ ' + new Date().toLocaleTimeString('de-AT', { hour: '2-digit', minute: '2-digit' }));
}
const flushAllMappen = () => Promise.all(MAP.filter(m => mDirty.has(m.id)).map(flushMappe));
const setMst = t => { const e = $('m-st'); if (e) e.textContent = t; };
addEventListener('beforeunload', e => { if (mDirty.size) { flushAllMappen(); e.preventDefault(); e.returnValue = ''; } });
async function saveDocRow(x) {
  x.updated = Date.now();
  const c = calc(x);
  return sb.from('dokumente').upsert({ id: x.id, typ: x.typ, nr: x.nr, status: x.status, kunde_name: x.kunde.name || null, event_datum: x.event.datum || null, summe: c.gross, anfrage_id: x.anfrage_id || null, daten: x, updated_at: new Date().toISOString() });
}

// Kopfdaten → Anfrage und Dokumente übernehmen (keine widersprüchlichen Daten)
let syncT;
function syncKopf(m) {
  clearTimeout(syncT); syncT = setTimeout(async () => {
    const k = m.daten.kopf;
    const a = anfOf(m);
    if (a) {
      const up = { name: (k.name || a.name).slice(0, 120), datum: k.datum || null, ort: k.ort || null, gaeste: k.gaeste === '' || k.gaeste == null ? null : Math.min(20000, Math.max(0, parseInt(k.gaeste, 10) || 0)) };
      if (up.name !== a.name || up.datum !== a.datum || up.ort !== a.ort || up.gaeste !== a.gaeste) {
        const { error } = await sb.from('anfragen').update(up).eq('id', a.id);
        if (!error) Object.assign(a, up);
      }
    }
    for (const d of docsOf(m)) {
      const ch = d.event.datum !== k.datum || d.event.beginn !== k.beginn || d.event.ende !== k.ende || d.event.ort !== k.ort || String(d.event.gaeste ?? '') !== String(k.gaeste ?? '') || d.kunde.name !== k.name;
      if (!ch) continue;
      Object.assign(d.event, { datum: k.datum, beginn: k.beginn, ende: k.ende, ort: k.ort, gaeste: k.gaeste ?? '' });
      d.kunde.name = k.name; if (k.email && !d.kunde.email) d.kunde.email = k.email; if (k.tel && !d.kunde.tel) d.kunde.tel = k.tel;
      if (d === doc) { save(); } else await saveDocRow(d);
    }
  }, 900);
}

// =====================================================================
//  DASHBOARD
// =====================================================================
let per = { mode: 'monat', off: 0, from: '', to: '' };
function range(p = per) {
  const t = new Date(); let a, b;
  if (p.mode === 'woche') { a = new Date(t); a.setDate(t.getDate() - ((t.getDay() + 6) % 7) + p.off * 7); b = new Date(a); b.setDate(a.getDate() + 6); }
  else if (p.mode === 'monat') { a = new Date(t.getFullYear(), t.getMonth() + p.off, 1); b = new Date(a.getFullYear(), a.getMonth() + 1, 0); }
  else if (p.mode === 'jahr') { a = new Date(t.getFullYear() + p.off, 0, 1); b = new Date(a.getFullYear(), 11, 31); }
  else { a = pd(p.from) || new Date(t.getFullYear(), t.getMonth(), 1); b = pd(p.to) || t; if (b < a) [a, b] = [b, a]; }
  return { from: iso(a), to: iso(b) };
}
function prevRange(r) {
  const a = pd(r.from), b = pd(r.to);
  if (per.mode === 'monat') { const pa = new Date(a.getFullYear(), a.getMonth() - 1, 1); return { from: iso(pa), to: iso(new Date(pa.getFullYear(), pa.getMonth() + 1, 0)) }; }
  if (per.mode === 'jahr') return { from: (a.getFullYear() - 1) + '-01-01', to: (a.getFullYear() - 1) + '-12-31' };
  const len = Math.round((b - a) / 864e5) + 1;
  return { from: addDays(r.from, -len), to: addDays(r.from, -1) };
}
const inR = (s, r) => !!s && s >= r.from && s <= r.to;
const confirmedMaps = () => MAP.filter(m => !m.daten.storniert);
function stats(r) {
  const anf = ANF.filter(a => inR((a.created_at || '').slice(0, 10), r));
  const won = anf.filter(a => ['zusage', 'erledigt'].includes(a.status) || MAP.some(m => m.anfrage_id === a.id)).length;
  const ev = confirmedMaps().filter(m => inR(m.daten.kopf.datum, r));
  const F = ev.map(fin);
  const best = r2(F.reduce((t, f) => t + f.total, 0));
  let bez = 0;
  confirmedMaps().forEach(m => {
    const f = fin(m);
    if (f.implicit) { if (inR(m.daten.kopf.datum, r)) bez += f.total; }
    else (m.daten.zahlungen || []).forEach(z => { if (inR(z.datum, r)) bez += +z.betrag || 0; });
  });
  const withVal = F.filter(f => f.total > 0);
  return { anfragen: anf.length, won, quote: anf.length ? won / anf.length * 100 : null, events: ev.length, best, bez: r2(bez), avg: withVal.length ? best / withVal.length : null };
}
function delta(cur, prev, kind) {
  if (cur === null || prev === null || prev === undefined) return '<span class="dl">–</span>';
  if (kind === 'pp') { const d = cur - prev; return `<span class="dl ${d > 0 ? 'up' : d < 0 ? 'dn' : ''}">${d > 0 ? '▲' : d < 0 ? '▼' : '•'} ${Math.abs(Math.round(d))} %-Pkt.</span>`; }
  if (!prev) return cur ? '<span class="dl up">▲ neu</span>' : '<span class="dl">± 0</span>';
  const d = (cur - prev) / prev * 100;
  return `<span class="dl ${d > 0.5 ? 'up' : d < -0.5 ? 'dn' : ''}">${d > 0.5 ? '▲' : d < -0.5 ? '▼' : '•'} ${Math.abs(Math.round(d))} %</span>`;
}
function perLabel(r) {
  if (per.mode === 'monat') return MON[pd(r.from).getMonth()] + ' ' + pd(r.from).getFullYear();
  if (per.mode === 'jahr') return String(pd(r.from).getFullYear());
  return dShort(r.from) + ' – ' + dShort(r.to);
}
// Buckets für Diagramme
function buckets(r) {
  const a = pd(r.from), b = pd(r.to), days = Math.round((b - a) / 864e5) + 1, out = [];
  if (days <= 31) { for (let i = 0; i < days; i++) { const d = addDays(r.from, i); out.push({ from: d, to: d, l: String(pd(d).getDate()), t: dWd(d) }); } }
  else if (days <= 190) { let s = r.from; while (s <= r.to) { const e = addDays(s, 6) > r.to ? r.to : addDays(s, 6); out.push({ from: s, to: e, l: dShort(s).slice(0, 5), t: dShort(s) + ' – ' + dShort(e) }); s = addDays(e, 1); } }
  else { let d = new Date(a.getFullYear(), a.getMonth(), 1); while (iso(d) <= r.to) { const e = new Date(d.getFullYear(), d.getMonth() + 1, 0); out.push({ from: iso(d) < r.from ? r.from : iso(d), to: iso(e) > r.to ? r.to : iso(e), l: MON[d.getMonth()].slice(0, 3), t: MON[d.getMonth()] + ' ' + d.getFullYear() }); d = new Date(d.getFullYear(), d.getMonth() + 1, 1); } }
  return out;
}
function chart(id, B, series, money) {
  const W = 640, H = 210, pl = 46, pb = 26, pt = 10, n = B.length, gw = (W - pl - 8) / n;
  const max = Math.max(1, ...series.flatMap(s => s.v));
  let nice = (() => { const p = Math.pow(10, Math.floor(Math.log10(max))); const m = max / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; })();
  if (money) nice = Math.max(1000, nice); else nice = Math.max(4, Math.ceil(nice / 4) * 4); // saubere Achsen ohne doppelte Zahlen
  const y = v => H - pb - (v / nice) * (H - pb - pt);
  let g = '';
  for (let i = 0; i <= 4; i++) { const v = nice * i / 4, yy = y(v); g += `<line x1="${pl}" x2="${W - 4}" y1="${yy}" y2="${yy}" class="gl"/><text x="${pl - 6}" y="${yy + 4}" class="ax" text-anchor="end">${money ? (v >= 1000 ? fmtQ(r2(v / 1000)) + 'k' : Math.round(v)) : Math.round(v)}</text>`; }
  const bw = Math.max(2, Math.min(26, gw / (series.length + 0.8)));
  B.forEach((b, i) => {
    const x0 = pl + i * gw + (gw - bw * series.length) / 2;
    series.forEach((s, j) => { const v = s.v[i]; const yy = y(v); g += `<rect x="${x0 + j * bw}" y="${yy}" width="${bw - 2}" height="${Math.max(0, H - pb - yy)}" rx="3" class="br s${j}"/>`; });
    if (n <= 16 || i % Math.ceil(n / 12) === 0) g += `<text x="${pl + i * gw + gw / 2}" y="${H - 8}" class="ax" text-anchor="middle">${esc(b.l)}</text>`;
    g += `<rect x="${pl + i * gw}" y="${pt}" width="${gw}" height="${H - pb - pt}" class="hit" data-i="${i}"/>`;
  });
  $(id).innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img">${g}</svg><div class="tip" hidden></div>`;
  const tip = $(id).querySelector('.tip');
  $(id).querySelectorAll('.hit').forEach(h => {
    const show = () => { const i = +h.dataset.i; tip.hidden = false;
      tip.innerHTML = `<b>${esc(B[i].t)}</b>` + series.map((s, j) => `<span><i class="s${j}"></i>${s.n}: <b>${money ? euro0(s.v[i]) : s.v[i]}</b></span>`).join('');
      const bx = h.getBoundingClientRect(), px = $(id).getBoundingClientRect();
      tip.style.left = Math.min(px.width - 180, Math.max(0, bx.left - px.left + bx.width / 2 - 90)) + 'px';
      $(id).querySelectorAll('.hit').forEach(o => o.classList.toggle('on', o === h)); };
    h.addEventListener('pointerenter', show); h.addEventListener('click', show);
  });
  $(id).onpointerleave = (() => { tip.hidden = true; $(id).querySelectorAll('.hit').forEach(o => o.classList.remove('on')); });
}
function hinweise() {
  const H = [], t = today(), up = confirmedMaps().filter(m => m.daten.kopf.datum && m.daten.kopf.datum >= t);
  // Terminüberschneidungen
  const byDate = {};
  confirmedMaps().forEach(m => { const d = m.daten.kopf.datum; if (d && d >= t) (byDate[d] = byDate[d] || []).push(m); });
  Object.entries(byDate).forEach(([d, L]) => { if (L.length > 1) H.push({ lv: 3, t: `Terminüberschneidung am ${dShort(d)}: ${L.map(m => m.daten.kopf.name || '?').join(' & ')}`, a: 'Prüfen', go: () => openMappe(L[0].id) }); });
  ANF.filter(a => ['neu', 'angebot'].includes(a.status) && a.datum && byDate[a.datum]).forEach(a => H.push({ lv: 2, t: `Anfrage ${a.name} für ${dShort(a.datum)} – an dem Tag habt ihr schon eine Zusage`, a: 'Absagen', go: () => openAbsage(a, 'termin') }));
  // Neue Anfragen ohne Reaktion
  ANF.filter(a => a.status === 'neu' && Date.now() - new Date(a.created_at) > 864e5).forEach(a => H.push({ lv: 2, t: `${a.name} wartet seit ${ago(a.created_at).replace('vor ', '')} auf ein Angebot`, a: 'Angebot', go: () => angebotAus(a) }));
  // Angebote laufen ab
  DOCS.filter(d => d.typ === 'angebot' && d.status === 'offen' && d.gueltig).forEach(d => { const n = daysTo(d.gueltig);
    if (n !== null && n <= 3) H.push({ lv: n < 0 ? 2 : 1, t: `Angebot ${d.nr} (${d.kunde.name || '–'}) ${n < 0 ? 'ist abgelaufen' : n === 0 ? 'läuft heute ab' : 'läuft in ' + n + ' ' + plural(n, 'Tag', 'Tagen') + ' ab'} – nachfassen?`, a: 'Öffnen', go: () => { doc = d; go('angebote'); } }); });
  // Zahlungen
  confirmedMaps().forEach(m => { const f = fin(m);
    if (f.overdue) H.push({ lv: 3, t: `Zahlung überfällig: ${m.daten.kopf.name} – ${euro0(f.overAmt)}${f.overRest ? '' : ' Anzahlung'} seit ${dShort(f.overRest ? f.restDue : f.anzDue)}`, a: 'Finanzen', go: () => openMappe(m.id, 'fin') });
    const k = m.daten.kopf, n = daysTo(k.datum);
    if (n !== null && n < 0 && n > -60 && !f.rech) H.push({ lv: 1, t: `${k.name}: Event vorbei, noch keine Rechnung`, a: 'Rechnung', go: () => rechnungFuer(m) });
    if (!f.basis) H.push({ lv: 1, t: `${k.name}: Kein Angebot zugeordnet – Preis unbekannt`, a: 'Öffnen', go: () => openMappe(m.id, 'fin') });
    const dd = f.ds.find(x => (x.event.datum && k.datum && x.event.datum !== k.datum) || (k.beginn && x.event.beginn && x.event.beginn !== k.beginn) || (k.ort && x.event.ort && x.event.ort !== k.ort));
    if (dd) H.push({ lv: 2, t: `${k.name}: Datum/Uhrzeit/Ort in ${dd.typ === 'rechnung' ? 'Rechnung' : 'Angebot'} ${dd.nr} weicht von der Event-Mappe ab`, a: 'Angleichen', go: () => syncKopfNow(m) });
  });
  // Team für Events in den nächsten 21 Tagen
  up.filter(m => daysTo(m.daten.kopf.datum) <= 21).forEach(m => { const k = m.daten.kopf, T = teamOf(m);
    if (!T.length) { H.push({ lv: daysTo(k.datum) <= 7 ? 2 : 1, t: `${k.name} (${dShort(k.datum)}): noch kein Team eingeteilt`, a: 'Team', go: () => openMappe(m.id, 'team') }); return; }
    teamWarn(m).filter(w => /nicht zugesagt|selben Tag/.test(w)).forEach(w => H.push({ lv: /selben Tag/.test(w) ? 3 : 2, t: `${k.name}: ${w}`, a: 'Team', go: () => openMappe(m.id, 'team') })); });
  // Fehlende Infos für Events in den nächsten 60 Tagen
  up.filter(m => daysTo(m.daten.kopf.datum) <= 60).forEach(m => { const k = m.daten.kopf, L = m.daten.location || {}, miss = [];
    if (!k.beginn) miss.push('Uhrzeit'); if (!L.adresse) miss.push('Adresse'); if (!L.kontakt && !L.tel) miss.push('Location-Kontakt');
    if (!L.strom) miss.push('Strom'); if (!k.tel) miss.push('Kunden-Telefon'); if (!(m.daten.ablauf || []).length) miss.push('Ablaufplan');
    if (miss.length) H.push({ lv: daysTo(k.datum) <= 14 ? 2 : 1, t: `${k.name} (${dShort(k.datum)}): fehlt ${miss.join(', ')}`, a: 'Ergänzen', go: () => openMappe(m.id, miss.includes('Ablaufplan') && miss.length === 1 ? 'ablauf' : miss.some(x => ['Adresse', 'Location-Kontakt', 'Strom'].includes(x)) ? 'loc' : 'info') }); });
  // Aufgaben
  const tasks = [];
  confirmedMaps().forEach(m => (m.daten.check || []).forEach(c => { if (c.done) return; const due = dueOf(m, c); if (!due) return; const n = daysTo(due); if (n <= 7 && n > -30) tasks.push({ m, c, due, n }); }));
  tasks.sort((a, b) => a.due.localeCompare(b.due) || (a.c.prio === 'hoch' ? -1 : 1));
  return { H: H.sort((a, b) => b.lv - a.lv), tasks };
}
async function syncKopfNow(m) { for (const d of docsOf(m)) { applyKopf(m, d); if (d === doc) save(); else await saveDocRow(d); } toast('Daten werden angeglichen …'); setTimeout(() => { if (view === 'dash') renderDash(); }, 1600); }
function openAnf(a) { curAnf = a.id; go('anfragen'); renderAnfList(); renderAnf(a); document.querySelector('.split').classList.add('show'); }
function cd(s, zeit) {
  if (!s) return '';
  const target = new Date(pd(s)); const mm = hm2min(zeit); if (mm !== null) target.setHours(Math.floor(mm / 60), mm % 60);
  const diff = target - new Date();
  if (diff < 0) return diff > -864e5 ? 'läuft / heute' : 'vorbei';
  const d = Math.floor(diff / 864e5), h = Math.floor(diff % 864e5 / 36e5);
  return d > 0 ? `${d} ${plural(d, 'Tag', 'Tage')} ${h} Std.` : `${h} Std. ${Math.floor(diff % 36e5 / 6e4)} Min.`;
}
let dashTick;
function renderDash() {
  const r = range(), p = prevRange(r), s = stats(r), ps = stats(p);
  $('d-per').textContent = perLabel(r);
  $('d-custom').hidden = per.mode !== 'frei';
  document.querySelectorAll('#d-mode button').forEach(b => b.classList.toggle('on', b.dataset.m === per.mode));
  $('d-nav').style.visibility = per.mode === 'frei' ? 'hidden' : '';
  const offen = ANF.filter(a => ['neu', 'angebot'].includes(a.status));
  const neuN = ANF.filter(a => a.status === 'neu').length;
  const allF = confirmedMaps().map(m => ({ m, f: fin(m) }));
  const ausst = r2(allF.reduce((t, x) => t + x.f.offen, 0));
  const ueber = allF.filter(x => x.f.overdue);
  const upc = confirmedMaps().filter(m => m.daten.kopf.datum >= today()).sort((a, b) => a.daten.kopf.datum.localeCompare(b.daten.kopf.datum));
  const K = (lbl, val, sub, dl, act, cls = '') => `<button class="kpi ${cls}" ${act ? `data-act="${act}"` : 'disabled'}><small>${lbl}</small><b>${val}</b><span class="ks">${sub || ''}</span>${dl || ''}</button>`;
  $('d-kpis').innerHTML = [
    K('Offene Anfragen', offen.length, `${neuN} neu · ${s.anfragen} im Zeitraum`, delta(s.anfragen, ps.anfragen), 'anf'),
    K('Bevorstehende Events', upc.length, `${s.events} im Zeitraum`, delta(s.events, ps.events), 'events'),
    K('Bestätigter Umsatz', euro0(s.best), 'Events im Zeitraum', delta(s.best, ps.best)),
    K('Bezahlt', euro0(s.bez), 'Zahlungseingang im Zeitraum', delta(s.bez, ps.bez)),
    K('Ausstehend', euro0(ausst), (n => `${n} ${plural(n, 'Event', 'Events')} noch offen`)(allF.filter(x => x.f.offen > 0).length), '', 'events'),
    K('Überfällig', ueber.length ? euro0(r2(ueber.reduce((t, x) => t + x.f.overAmt, 0))) : '0 €', ueber.length ? `${ueber.length} ${plural(ueber.length, 'Zahlung', 'Zahlungen')}` : 'alles im grünen Bereich', '', ueber.length ? 'ueber' : '', ueber.length ? 'warn' : 'ok'),
    K('Ø Auftragswert', s.avg === null ? '–' : euro0(s.avg), 'pro Event im Zeitraum', delta(s.avg, ps.avg)),
    K('Erfolgsquote', s.quote === null ? '–' : Math.round(s.quote) + ' %', `${s.won} von ${s.anfragen} Anfragen`, delta(s.quote, ps.quote, 'pp'))
  ].join('');
  const B = buckets(r);
  const ev = confirmedMaps().map(m => ({ m, f: fin(m) }));
  chart('d-ch1', B, [
    { n: 'Bestätigt', v: B.map(b => r2(ev.filter(x => inR(x.m.daten.kopf.datum, b)).reduce((t, x) => t + x.f.total, 0))) },
    { n: 'Bezahlt', v: B.map(b => r2(ev.reduce((t, x) => t + (x.f.implicit ? (inR(x.m.daten.kopf.datum, b) ? x.f.total : 0) : (x.m.daten.zahlungen || []).filter(z => inR(z.datum, b)).reduce((u, z) => u + (+z.betrag || 0), 0)), 0))) }], true);
  chart('d-ch2', B, [
    { n: 'Anfragen', v: B.map(b => ANF.filter(a => inR((a.created_at || '').slice(0, 10), b)).length) },
    { n: 'Zusagen', v: B.map(b => MAP.filter(m => inR(m.daten.zusage || (m.created_at || '').slice(0, 10), b)).length) }], false);
  // Nächste Events
  $('d-next').innerHTML = upc.slice(0, 6).map(m => { const k = m.daten.kopf, f = fin(m), pr = progress(m);
    return `<button class="nx" data-m="${m.id}"><span class="dt"><b>${pd(k.datum).getDate()}</b>${MON[pd(k.datum).getMonth()].slice(0, 3)}</span>
      <span class="mid"><b>${esc(k.name || '–')}</b><small>${esc((ANLASS[k.anlass] || ANLASS.sonst).n)}${k.ort ? ' · ' + esc(k.ort) : ''}${k.beginn ? ' · ' + k.beginn : ''}</small>
      <span class="pgb"><i style="width:${pr}%"></i></span><small>Vorbereitung ${pr} % · <span class="st ${f.cls}">${f.status}</span></small></span>
      <span class="cd" data-cd="${k.datum}|${k.beginn || ''}">${cd(k.datum, k.beginn)}</span></button>`; }).join('')
    || `<div class="empty">${MAP_OK ? 'Keine bevorstehenden Events.' : ''}</div>`;
  // Hinweise & Aufgaben
  const { H, tasks } = hinweise();
  $('d-hin').innerHTML = H.slice(0, 12).map((h, i) => `<div class="hn lv${h.lv}"><span>${esc(h.t)}</span><button class="b sm" data-h="${i}">${h.a}</button></div>`).join('') || '<div class="empty ok">✓ Keine offenen Hinweise</div>';
  $('d-hin').onclick = e => { const b = e.target.closest('[data-h]'); if (b) H[+b.dataset.h].go(); };
  $('d-tasks').innerHTML = tasks.slice(0, 10).map((x, i) => `<label class="tk ${x.n < 0 ? 'late' : ''}"><input type="checkbox" data-t="${i}"><span><b>${esc(x.c.text)}</b><small>${esc(x.m.daten.kopf.name)} · ${esc(x.c.kat)} · ${x.n < 0 ? 'überfällig seit ' + dShort(x.due) : x.n === 0 ? 'heute' : 'bis ' + dShort(x.due)}${x.c.prio === 'hoch' ? ' · <i class="pri">hoch</i>' : ''}</small></span></label>`).join('') || '<div class="empty ok">✓ Keine fälligen Aufgaben</div>';
  $('d-tasks').onchange = e => { const i = e.target.dataset.t; if (i === undefined) return; const x = tasks[+i]; x.c.done = true; x.c.doneAt = today(); saveMappe(x.m); toast('Erledigt: ' + x.c.text); setTimeout(renderDash, 350); };
  $('d-upd').hidden = MAP_OK;
  clearInterval(dashTick); dashTick = setInterval(() => { if (view !== 'dash') return clearInterval(dashTick); document.querySelectorAll('[data-cd]').forEach(e => { const [d, z] = e.dataset.cd.split('|'); e.textContent = cd(d, z); }); }, 30000);
}
$('d-mode').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; per.mode = b.dataset.m; per.off = 0;
  if (per.mode === 'frei') { const r = range({ mode: 'monat', off: 0 }); per.from = $('d-from').value || r.from; per.to = $('d-to').value || r.to; $('d-from').value = per.from; $('d-to').value = per.to; }
  renderDash(); });
$('d-prev').onclick = () => { per.off--; renderDash(); };
$('d-next-p').onclick = () => { per.off++; renderDash(); };
['d-from', 'd-to'].forEach(id => $(id).addEventListener('change', () => { per.from = $('d-from').value; per.to = $('d-to').value; renderDash(); }));
$('d-kpis').addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
  if (a === 'anf') go('anfragen'); if (a === 'events') { mfilt = 'kommend'; go('events'); } if (a === 'ueber') { mfilt = 'ueber'; go('events'); } });
$('d-next').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) openMappe(b.dataset.m); });
$('qa-anf').onclick = () => openNeuAnf();
$('qa-ang').onclick = () => { go('angebote'); $('b-new').click(); };
$('qa-live').onclick = () => { const m = confirmedMaps().filter(x => x.daten.kopf.datum >= today()).sort((a, b) => a.daten.kopf.datum.localeCompare(b.daten.kopf.datum))[0]; if (m) openLive(m); else toast('Kein bevorstehendes Event'); };
$('qa-kal').onclick = () => go('kalender');

// ---------- Anfrage manuell erfassen (z. B. nach Anruf) ----------
function openNeuAnf() {
  $('na-form').reset(); $('na-art').innerHTML = Object.keys(ART_FORM).map(o => `<option>${o}</option>`).join('');
  $('modal-na').classList.add('on'); setTimeout(() => $('na-name').focus(), 50);
}
$('na-form').addEventListener('submit', async e => {
  e.preventDefault();
  const row = { name: $('na-name').value.trim(), kontakt: $('na-kontakt').value.trim(), art: $('na-art').value, datum: $('na-datum').value || null,
    ort: $('na-ort').value.trim() || null, gaeste: $('na-gaeste').value ? Math.min(20000, Math.max(0, parseInt($('na-gaeste').value, 10))) : null, nachricht: $('na-nachricht').value.trim() || null };
  if (!row.name || row.kontakt.length < 3) { toast('Name und Kontakt (mind. 3 Zeichen) eintragen'); return; }
  const { data, error } = await sb.from('anfragen').insert(row).select().single();
  if (error) { toast('Nicht gespeichert: ' + error.message); return; }
  ANF.unshift(data); $('modal-na').classList.remove('on'); toast('Anfrage erfasst');
  $('cnt-neu').textContent = ANF.filter(x => x.status === 'neu').length || ''; openAnf(data);
});
document.querySelectorAll('.modal').forEach(md => md.addEventListener('click', e => { if (e.target === md || e.target.closest('[data-x]')) md.classList.remove('on'); }));

// =====================================================================
//  EVENT-MAPPEN – LISTE & DETAIL
// =====================================================================
function renderEList() {
  $('e-upd').hidden = MAP_OK;
  document.querySelectorAll('#efilt button').forEach(b => b.classList.toggle('on', b.dataset.f === mfilt));
  const q = $('eq').value.toLowerCase(), t = today();
  const L = MAP.filter(m => {
    const d = m.daten.kopf.datum || '';
    if (mfilt === 'kommend' && ((d && d < t) || m.daten.storniert)) return false;
    if (mfilt === 'vorbei' && (!d || d >= t)) return false;
    if (mfilt === 'ueber' && !fin(m).overdue) return false;
    return !q || [m.daten.kopf.name, m.daten.kopf.ort, m.daten.location?.name].join(' ').toLowerCase().includes(q);
  }).sort((a, b) => (mfilt === 'vorbei' ? -1 : 1) * (a.daten.kopf.datum || '9').localeCompare(b.daten.kopf.datum || '9'));
  const sc = $('elist').scrollTop;
  $('elist').innerHTML = L.map(m => { const k = m.daten.kopf, f = fin(m), pr = progress(m), n = daysTo(k.datum);
    return `<button class="aq${m.id === curMap ? ' cur' : ''}" data-m="${m.id}">
      <div class="r1"><b>${esc(k.name || '–')}</b>${f.total ? `<span class="pr">${euro0(f.total)}</span>` : ''}</div>
      <div class="m">${esc((ANLASS[k.anlass] || ANLASS.sonst).n)}${k.datum ? ' · ' + dWd(k.datum) : ' · Datum fehlt'}${k.ort ? ' · ' + esc(k.ort) : ''}</div>
      <span class="pgb"><i style="width:${pr}%"></i></span>
      <div class="r3"><span class="st ${f.cls}">${f.status}</span><span>${m.daten.storniert ? 'storniert' : n === null ? '' : n < 0 ? 'vorbei' : n === 0 ? 'HEUTE' : 'in ' + n + ' ' + plural(n, 'Tag', 'Tagen')} · ${pr} %</span></div></button>`; }).join('')
    || `<div class="empty">${MAP_OK ? (MAP.length ? 'Nichts in diesem Filter.' : 'Noch keine zugesagten Events. Sobald eine Anfrage auf „Zusage“ steht oder ein Angebot angenommen ist, entsteht hier automatisch die Event-Mappe.') : ''}</div>`;
  $('elist').scrollTop = sc;
}
function renderEvents() { renderEList(); if (curMap && cm()) renderMappe(); else $('edetail').innerHTML = '<div class="empty">Event links auswählen.</div>'; }
$('efilt').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; mfilt = b.dataset.f; renderEvents(); });
$('eq').addEventListener('input', renderEvents);
$('elist').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; flushAllMappen(); curMap = b.dataset.m; mTab = 'info'; renderEvents(); $('v-events').querySelector('.split').classList.add('show'); scrollTo(0, 0); });
function openMappe(id, tab) { curMap = id; mTab = tab || 'info'; go('events'); $('v-events').querySelector('.split').classList.add('show'); }
const cm = () => MAP.find(m => m.id === curMap);

const MT = [['info', 'Übersicht'], ['ablauf', 'Ablauf'], ['team', 'Team'], ['loc', 'Location'], ['check', 'Checkliste'], ['musik', 'Musik'], ['fin', 'Finanzen & Dokumente']];
function renderMappe() {
  const m = cm(); if (!m) { $('edetail').innerHTML = '<div class="empty">Event links auswählen.</div>'; return; }
  $('edetail').innerHTML = `<button class="b sm back" id="e-back">‹ Zurück</button><div id="mhead"></div><nav class="mtabs" id="mtabs"></nav><div class="mbody" id="mbody"></div>`;
  $('e-back').onclick = () => $('v-events').querySelector('.split').classList.remove('show');
  $('mtabs').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; mTab = b.dataset.t; renderMHead(); renderMBody(); };
  renderMHead(); renderMBody();
}
function renderMHead() {
  const m = cm(); if (!m || !$('mhead')) return;
  const k = m.daten.kopf, f = fin(m), pr = progress(m), n = daysTo(k.datum);
  $('mhead').innerHTML = `<div class="mh">
      <div class="ring" style="--p:${pr}"><b>${pr}%</b><small>bereit</small></div>
      <div class="mt"><h2>${esc(k.name || 'Ohne Namen')}</h2>
        <div class="sub">${esc((ANLASS[k.anlass] || ANLASS.sonst).n)} · ${k.datum ? dWd(k.datum) : 'Datum fehlt'}${k.beginn ? ' · ' + k.beginn + (k.ende ? '–' + k.ende : '') + ' Uhr' : ''}${k.ort ? ' · ' + esc(k.ort) : ''}</div>
        <div class="chips"><span class="st ${f.cls}">${f.status}</span>${n !== null ? `<span class="cdn">${n < 0 ? 'vorbei' : n === 0 ? 'HEUTE' : 'noch ' + cd(k.datum, k.beginn)}</span>` : ''}${m.daten.storniert ? '<span class="st absage">storniert</span>' : ''}<span class="hint" id="m-st" style="margin:0"></span></div></div>
      <div class="mact"><button class="b main" id="m-live">${icon('party', 16)}Live-Modus</button><button class="b" id="m-pdf">${icon('programm', 16)}PDF</button></div>
    </div>`;
  $('mtabs').innerHTML = MT.map(([v, l]) => `<button data-t="${v}" class="${v === mTab ? 'on' : ''}">${l}${v === 'check' ? ` <i>${pr}%</i>` : ''}</button>`).join('');
  $('m-live').onclick = () => openLive(m);
  $('m-pdf').onclick = () => openPdf(m);
}
function renderMBody() {
  const m = cm(); if (!m) return;
  ({ info: mInfo, ablauf: mAblauf, team: mTeam, loc: mLoc, check: mCheck, musik: mMusik, fin: mFin })[mTab](m);
}
function resetBody() { const o = $('mbody'); if (!o) return; const n = o.cloneNode(false); o.replaceWith(n); }
// Allgemeine Feld-Bindung: data-mf="pfad.im.daten"
function bindMF(root, m, after) {
  root.querySelectorAll('[data-mf]').forEach(el => { const v = get(m.daten, el.dataset.mf); if (el.type === 'checkbox') el.checked = !!v; else el.value = v ?? ''; });
  root.addEventListener('input', e => { const el = e.target; if (!el.dataset.mf) return; set(m.daten, el.dataset.mf, el.type === 'checkbox' ? el.checked : el.value); saveMappe(m); if (after) after(el); });
}

// ---------- Übersicht ----------
function mInfo(m) {
  resetBody();
  const k = m.daten.kopf, f = fin(m), a = anfOf(m);
  $('mbody').innerHTML = `
    <div class="grid2">
      <section class="pane"><h3>Veranstaltung &amp; Kunde</h3>
        <div class="g2"><label class="f">Kunde / Name<input data-mf="kopf.name"></label>
          <label class="f">Anlass<select data-mf="kopf.anlass">${Object.entries(ANLASS).map(([v, x]) => `<option value="${v}">${x.n}</option>`).join('')}</select></label></div>
        <div class="g2"><label class="f">Telefon<input data-mf="kopf.tel" type="tel"></label><label class="f">E-Mail<input data-mf="kopf.email" type="email"></label></div>
        <div class="g3"><label class="f">Datum<input data-mf="kopf.datum" type="date"></label><label class="f">Musik ab<input data-mf="kopf.beginn" type="time"></label><label class="f">bis<input data-mf="kopf.ende" type="time"></label></div>
        <div class="g2"><label class="f">Location / Ort<input data-mf="kopf.ort"></label><label class="f">Gäste<input data-mf="kopf.gaeste" type="number" min="0" inputmode="numeric"></label></div>
        <p class="hint">Änderungen werden automatisch in Anfrage, Angebot und Rechnung übernommen.</p>
        <div class="acts" style="margin:6px 0 0">${k.tel ? `<a class="b sm" href="tel:${esc(telHref(k.tel))}">Anrufen</a><a class="b sm" target="_blank" rel="noopener" href="https://wa.me/${telHref(k.tel).replace(/^\+/, '').replace(/^0/, '43')}">WhatsApp</a>` : ''}${k.email ? `<a class="b sm" href="mailto:${esc(k.email)}">E-Mail</a>` : ''}${a ? '<button class="b sm" id="m-anf">Zur Anfrage</button>' : ''}</div>
      </section>
      <section class="pane"><h3>Status</h3>
        <div class="facts">
          <div><small>Countdown</small><b>${k.datum ? cd(k.datum, k.beginn) : '–'}</b></div>
          <div><small>Vorbereitung</small><b>${progress(m)} %</b><span class="hint">${(m.daten.check || []).filter(c => c.done).length} von ${(m.daten.check || []).length} Aufgaben</span></div>
          <div><small>Gesamtpreis</small><b>${f.total ? euro0(f.total) : '–'}</b></div>
          <div><small>Bezahlt / offen</small><b>${euro0(f.paid)} / ${euro0(f.offen)}</b><span class="hint"><span class="st ${f.cls}">${f.status}</span></span></div>
          <div><small>Ablauf</small><b>${(m.daten.ablauf || []).length} Punkte</b></div>
          <div><small>Team</small><b>${teamOf(m).length ? teamOf(m).map(p => esc(p.name || '?')).join(', ') : '–'}</b>${teamWarn(m).length && teamOf(m).length ? `<span class="hint">${teamWarn(m).length} offene Punkte</span>` : ''}</div>
          <div><small>Musikwünsche</small><b>${(m.daten.musik.must || []).length} Must-Play · ${(m.daten.musik.nogo || []).length} No-Go</b></div>
        </div>
        <label class="f">Interne Notizen <span class="lock">nur intern</span><textarea data-mf="notizen" rows="6" placeholder="z. B. Brautvater hält Überraschungsrede, Location hat nur 1 Steckdose …"></textarea></label>
        <label class="chk"><input type="checkbox" data-mf="storniert">Event storniert (zählt nicht mehr zum Umsatz)</label>
      </section>
    </div>`;
  bindMF($('mbody'), m, el => { if (el.dataset.mf.startsWith('kopf.')) { syncKopf(m); hdrRefresh(); } if (el.dataset.mf === 'storniert') hdrRefresh(); });
  if ($('m-anf')) $('m-anf').onclick = () => openAnf(anfOf(m));
  // Beginn geändert → Ablauf mitverschieben?
  const bg = $('mbody').querySelector('[data-mf="kopf.beginn"]'); let oldB = k.beginn;
  bg.addEventListener('focus', () => { oldB = m.daten.kopf.beginn; });
  bg.addEventListener('change', () => { const a = hm2min(oldB || m.daten.ablaufBasis), b = hm2min(m.daten.kopf.beginn); if (a === null || b === null || a === b || !(m.daten.ablauf || []).length) { oldB = m.daten.kopf.beginn; return; }
    let d = b - a; if (d > 720) d -= 1440; if (d < -720) d += 1440;
    if (confirm(`Musikbeginn um ${Math.abs(d)} Min. ${d > 0 ? 'nach hinten' : 'nach vorne'} verschoben. Ablaufplan genauso verschieben?`)) {
      m.daten.ablauf.forEach(it => { const s2 = hm2min(it.zeit); if (s2 !== null) it.zeit = min2hm(s2 + d); }); toast('Ablaufplan verschoben'); }
    m.daten.ablaufBasis = m.daten.kopf.beginn; saveMappe(m);
    oldB = m.daten.kopf.beginn; });
}
let hdrT; function hdrRefresh() { clearTimeout(hdrT); hdrT = setTimeout(() => { if (view !== 'events') return; renderMHead(); renderEList(); }, 600); }

// ---------- Ablaufplan ----------
function ablaufCalc(m) {
  const A = m.daten.ablauf || []; if (!A.length) return [];
  const base = hm2min(A[0].zeit) ?? 0;
  let prevEnd = null, lastStart = null;
  return A.map(it => {
    let s = hm2min(it.zeit); if (s === null) return { it, s: null };
    if (s < base - 360) s += 1440;               // nach Mitternacht
    const e = s + (+it.dauer || 0);
    const r = { it, s, e, overlap: prevEnd !== null && s < prevEnd, order: lastStart !== null && s < lastStart };
    prevEnd = Math.max(prevEnd ?? 0, e); lastStart = s; return r;
  });
}
function mAblauf(m) {
  resetBody();
  const R = ablaufCalc(m), probs = R.filter(x => x.overlap).length, order = R.some(x => x.order);
  const V = vorlagen();
  $('mbody').innerHTML = `
    <div class="tb">
      <button class="b sm main" id="ab-add">+ Programmpunkt</button>
      <select class="b sm" id="ab-tpl"><option value="">Vorlage einfügen …</option>${Object.entries(ABL_VORL).map(([k, v]) => `<option value="s:${k}">${v.n}</option>`).join('')}${V.ablauf.map((v, i) => `<option value="c:${i}">★ ${esc(v.n)}</option>`).join('')}</select>
      <button class="b sm" id="ab-sort">Nach Uhrzeit sortieren</button>
      <button class="b sm" id="ab-shift">Zeiten verschieben</button>
      <button class="b sm" id="ab-save">Als Vorlage speichern</button>
      ${V.ablauf.length ? '<button class="b sm" id="ab-delv">Vorlage löschen</button>' : ''}
    </div>
    ${probs || order ? `<div class="box warnbox"><small>Achtung</small>${probs ? `${probs} ${plural(probs, 'Programmpunkt überschneidet', 'Programmpunkte überschneiden')} sich zeitlich. ` : ''}${order ? 'Die Reihenfolge passt nicht zur Uhrzeit – „Nach Uhrzeit sortieren“ hilft.' : ''}</div>` : ''}
    <ol class="tl" id="tl">${R.map(({ it, s, e, overlap }) => `
      <li class="tli${overlap ? ' ov' : ''}" data-id="${it.id}">
        <span class="hd" title="Ziehen zum Verschieben" aria-label="Ziehen">⋮⋮</span>
        <span class="tic t-${it.typ}">${icon(it.typ, 18)}</span>
        <div class="tlb">
          <div class="r1"><input class="tz" type="time" data-f="zeit" value="${esc(it.zeit)}"><span class="te">${s !== null ? '– ' + min2hm(e) : ''}</span>
            <input class="tt" data-f="titel" value="${esc(it.titel)}" placeholder="Programmpunkt">
            <select data-f="typ" class="tsel">${Object.entries(TYP).map(([v, l]) => `<option value="${v}"${v === it.typ ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
          <div class="r2"><label>Dauer<input type="number" min="0" step="5" data-f="dauer" value="${esc(it.dauer)}"> Min.</label>
            ${teamOf(m).length ? `<label>👤<select data-f="wer" class="wsel"><option value="">– wer? –</option>${teamOf(m).map(p => `<option value="${p.id}"${it.wer === p.id ? ' selected' : ''}>${esc(p.name || '?')}</option>`).join('')}</select></label>` : ''}
            <label class="grow">♪<input data-f="song" value="${esc(it.song || '')}" placeholder="Musiktitel (z. B. Ed Sheeran – Perfect)"></label>
            <label class="grow">🔗<input data-f="link" value="${esc(it.link || '')}" placeholder="Spotify/YouTube-Link"></label></div>
          <input class="tn" data-f="notiz" value="${esc(it.notiz || '')}" placeholder="Anmerkung (z. B. Mikro an Trauzeugen, Licht dimmen)">
          ${overlap ? '<span class="ovt">überschneidet sich mit dem vorherigen Punkt</span>' : ''}
        </div>
        <button class="ic x" data-del="${it.id}" title="Löschen">✕</button>
      </li>`).join('')}</ol>
    ${R.length ? '' : '<div class="empty">Noch kein Ablauf. Füg eine Vorlage ein oder leg los mit „+ Programmpunkt“.</div>'}`;
  const tl = $('tl');
  tl.addEventListener('input', e => { const li = e.target.closest('.tli'), f = e.target.dataset.f; if (!li || !f) return;
    const it = m.daten.ablauf.find(x => x.id === li.dataset.id); it[f] = f === 'dauer' ? Math.max(0, +e.target.value || 0) : e.target.value; saveMappe(m);
    if (f === 'zeit' || f === 'dauer') { clearTimeout(tl._t); tl._t = setTimeout(() => keepFocus(() => mAblauf(m)), 900); }
    if (f === 'typ') { li.querySelector('.tic').className = 'tic t-' + it.typ; li.querySelector('.tic').innerHTML = icon(it.typ, 18); } });
  tl.addEventListener('change', e => { if (e.target.dataset.f === 'typ') { const li = e.target.closest('.tli'); const it = m.daten.ablauf.find(x => x.id === li.dataset.id); it.typ = e.target.value; saveMappe(m); li.querySelector('.tic').className = 'tic t-' + it.typ; li.querySelector('.tic').innerHTML = icon(it.typ, 18); } });
  tl.addEventListener('click', e => { const d = e.target.closest('[data-del]'); if (!d) return; const it = m.daten.ablauf.find(x => x.id === d.dataset.del);
    if (!confirm(`„${it.titel || 'Programmpunkt'}“ löschen?`)) return; m.daten.ablauf = m.daten.ablauf.filter(x => x.id !== d.dataset.del); saveMappe(m); mAblauf(m); });
  sortable(tl, ids => { m.daten.ablauf = ids.map(id => m.daten.ablauf.find(x => x.id === id)); saveMappe(m); mAblauf(m); });
  $('ab-add').onclick = () => { const L = m.daten.ablauf, last = R[R.length - 1];
    L.push({ id: uid(), zeit: last && last.s !== null ? min2hm(last.e) : (m.daten.kopf.beginn || '18:00'), dauer: 15, titel: '', typ: 'programm', song: '', link: '', notiz: '' });
    saveMappe(m); mAblauf(m); const ins = $('tl').querySelectorAll('.tt'); ins[ins.length - 1].focus(); };
  $('ab-sort').onclick = () => { const RR = ablaufCalc(m); m.daten.ablauf = RR.slice().sort((a, b) => (a.s ?? 1e9) - (b.s ?? 1e9)).map(x => x.it); saveMappe(m); mAblauf(m); toast('Nach Uhrzeit sortiert'); };
  $('ab-shift').onclick = () => { const v = prompt('Alle Zeiten um wie viele Minuten verschieben? (z. B. 30 oder -15)', '30'); const n = parseInt(v, 10); if (!n) return;
    m.daten.ablauf.forEach(it => { const s = hm2min(it.zeit); if (s !== null) it.zeit = min2hm(s + n); }); saveMappe(m); mAblauf(m); toast(`Zeiten um ${n} Min. verschoben`); };
  $('ab-tpl').onchange = e => { const v = e.target.value; if (!v) return;
    const items = v[0] === 's' ? tplAblauf(v.slice(2), m.daten.kopf.beginn || '18:00') : tplAblauf(null, m.daten.kopf.beginn || '18:00', V.ablauf[+v.slice(2)]);
    if (m.daten.ablauf.length && confirm('Bestehenden Ablauf ERSETZEN? (Abbrechen = unten anhängen)')) m.daten.ablauf = items; else m.daten.ablauf.push(...items);
    m.daten.ablaufBasis = m.daten.kopf.beginn || '18:00';
    saveMappe(m); mAblauf(m); toast('Vorlage eingefügt'); };
  $('ab-save').onclick = () => { if (!m.daten.ablauf.length) return toast('Ablauf ist leer'); const n = prompt('Name der Vorlage:', (ANLASS[m.daten.kopf.anlass] || ANLASS.sonst).n + ' (eigene)'); if (!n) return;
    const B = hm2min(m.daten.kopf.beginn) ?? hm2min(m.daten.ablauf[0].zeit) ?? 0;
    V.ablauf.push({ n, items: ablaufCalc(m).map(({ it, s }) => [(s ?? B) - B, +it.dauer || 0, it.titel, it.typ, it.song || '']) }); saveSettings(); mAblauf(m); toast('Vorlage gespeichert'); };
  if ($('ab-delv')) $('ab-delv').onclick = () => { const n = prompt('Welche eigene Vorlage löschen? Nummer eingeben:\n' + V.ablauf.map((v, i) => (i + 1) + ') ' + v.n).join('\n')); const i = parseInt(n, 10) - 1; if (V.ablauf[i] && confirm(`Vorlage „${V.ablauf[i].n}“ löschen?`)) { V.ablauf.splice(i, 1); saveSettings(); mAblauf(m); } };
}
function keepFocus(fn) { const a = document.activeElement, li = a?.closest?.('[data-id]'), f = a?.dataset?.f; fn(); if (li && f) { const el = document.querySelector(`[data-id="${li.dataset.id}"] [data-f="${f}"]`); if (el) el.focus(); } }
// Drag & Drop per Griff – funktioniert mit Maus und Finger
function sortable(list, done) {
  list.querySelectorAll('.hd').forEach(h => h.addEventListener('pointerdown', e => {
    e.preventDefault(); const li = h.closest('li'); h.setPointerCapture(e.pointerId);
    li.classList.add('drag'); list.classList.add('dragging'); let moved = false;
    const mv = ev => {
      const sibs = [...list.children].filter(x => x !== li);
      const after = sibs.find(x => { const r = x.getBoundingClientRect(); return ev.clientY < r.top + r.height / 2; });
      if (after) { if (li.nextElementSibling !== after) { list.insertBefore(li, after); moved = true; } }
      else if (list.lastElementChild !== li) { list.appendChild(li); moved = true; }
    };
    const up = () => { h.removeEventListener('pointermove', mv); h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up);
      li.classList.remove('drag'); list.classList.remove('dragging'); if (moved) done([...list.children].map(x => x.dataset.id)); };
    h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
  }));
}

// ---------- Location & Logistik ----------
function mLoc(m) {
  resetBody();
  const L = m.daten.location = m.daten.location || {};
  const nav = L.adresse ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(L.adresse)}` : '';
  $('mbody').innerHTML = `
    <div class="grid2">
      <section class="pane"><h3>Location</h3>
        <label class="f">Name der Location<input data-mf="location.name" placeholder="z. B. Seehotel Schwan"></label>
        <label class="f">Adresse<input data-mf="location.adresse" placeholder="Straße, PLZ Ort"></label>
        <div class="acts" style="margin:0 0 10px">${nav ? `<a class="b sm main" target="_blank" rel="noopener" href="${esc(nav)}">Navigation starten</a>` : '<span class="hint">Adresse eintragen für Navigation</span>'}</div>
        <h3>Ansprechpartner vor Ort</h3>
        <label class="f">Name<input data-mf="location.kontakt"></label>
        <div class="g2"><label class="f">Telefon<input data-mf="location.tel" type="tel"></label><label class="f">E-Mail<input data-mf="location.email" type="email"></label></div>
        <div class="acts" style="margin:0">${L.tel ? `<a class="b sm" href="tel:${esc(telHref(L.tel))}">Anrufen</a>` : ''}${L.email ? `<a class="b sm" href="mailto:${esc(L.email)}">E-Mail</a>` : ''}</div>
      </section>
      <section class="pane"><h3>Logistik &amp; Technik</h3>
        <div class="g2"><label class="f">Aufbau möglich ab<input data-mf="location.aufbauAb" type="time"></label><label class="f">Sperrstunde<input data-mf="location.sperrstunde" type="time"></label></div>
        <label class="f">Zufahrt<input data-mf="location.zufahrt" placeholder="z. B. Hintereingang Seeseite, Schranke Code 1234"></label>
        <div class="g2"><label class="f">Parken<input data-mf="location.parken"></label><label class="f">Ladezone<input data-mf="location.ladezone" placeholder="z. B. direkt vor Saaltür"></label></div>
        <label class="f">Stromversorgung<select data-mf="location.strom"><option value="">– noch unklar –</option><option>Schuko 230 V (16 A)</option><option>Schuko 230 V, eigener Stromkreis</option><option>CEE 16 A (Starkstrom)</option><option>CEE 32 A (Starkstrom)</option><option>CEE 63 A (Starkstrom)</option><option>Aggregat / eigene Verteilung</option></select></label>
        <div class="g2"><label class="f">Entfernung zur Bühne<input data-mf="location.stromWeg" placeholder="z. B. 15 m"></label><label class="f">Bühne / Fläche<input data-mf="location.buehne" placeholder="z. B. 4 × 3 m, Holzboden"></label></div>
        <label class="f">Vorhandene Technik<input data-mf="location.technik" placeholder="z. B. Hausanlage, Beamer, Rauchmelder (Hazer?)"></label>
        <label class="f">Besonderheiten<textarea data-mf="location.besonderheiten" rows="4" placeholder="z. B. Lautstärkebegrenzer 95 dB, Lift vorhanden, Nachbarn …"></textarea></label>
      </section>
    </div>`;
  bindMF($('mbody'), m, el => { if (['location.adresse', 'location.tel', 'location.email'].includes(el.dataset.mf)) { clearTimeout(mLoc._t); mLoc._t = setTimeout(() => keepFocusMF(() => mLoc(m)), 1200); } });
}
function keepFocusMF(fn) { const a = document.activeElement?.dataset?.mf; const pos = document.activeElement?.selectionStart; fn(); if (a) { const el = $('mbody').querySelector(`[data-mf="${a}"]`); if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} } } }

// ---------- Checkliste ----------
let ckFilter = 'alle';
function mCheck(m) {
  resetBody();
  const C = m.daten.check = m.daten.check || [];
  const kats = [...new Set([...KATS, ...(m.daten.kats || []), ...C.map(c => c.kat)])];
  const V = vorlagen(), pr = progress(m);
  const items = c => { const due = dueOf(m, c), n = due ? daysTo(due) : null;
    return `<li class="ck${c.done ? ' done' : ''}${!c.done && n !== null && n < 0 ? ' late' : ''}" data-id="${c.id}">
      <label class="cb2"><input type="checkbox" data-c="done"${c.done ? ' checked' : ''}><span></span></label>
      <input class="ct" data-c="text" value="${esc(c.text)}">
      <select data-c="prio" class="pri-${c.prio}"><option value="hoch"${c.prio === 'hoch' ? ' selected' : ''}>hoch</option><option value="normal"${c.prio === 'normal' ? ' selected' : ''}>normal</option><option value="niedrig"${c.prio === 'niedrig' ? ' selected' : ''}>niedrig</option></select>
      <input type="date" data-c="faellig" value="${due || ''}" title="fällig">
      <button class="ic x" data-cdel title="Löschen">✕</button></li>`; };
  const vis = kats.filter(k => ckFilter === 'alle' || ckFilter === k);
  $('mbody').innerHTML = `
    <div class="ckhd"><div class="pbar"><i style="width:${pr}%"></i></div><b>${pr} %</b><span class="hint" style="margin:0">${C.filter(c => c.done).length} von ${C.length} erledigt</span></div>
    <div class="tb">
      <select class="b sm" id="ck-f"><option value="alle">Alle Kategorien</option>${kats.map(k => `<option${k === ckFilter ? ' selected' : ''}>${esc(k)}</option>`).join('')}</select>
      <button class="b sm" id="ck-kat">+ Kategorie</button>
      <select class="b sm" id="ck-tpl"><option value="">Vorlage …</option><option value="s">Standard-Checkliste</option>${V.check.map((v, i) => `<option value="${i}">★ ${esc(v.n)}</option>`).join('')}</select>
      <button class="b sm" id="ck-save">Als Vorlage speichern</button>
      <label class="chk" style="margin:0"><input type="checkbox" id="ck-hide"${mCheck._hide ? ' checked' : ''}>Erledigte ausblenden</label>
    </div>
    ${vis.map(k => { const L = C.filter(c => c.kat === k && !(mCheck._hide && c.done)); const all = C.filter(c => c.kat === k); const p = all.length ? Math.round(all.filter(c => c.done).length / all.length * 100) : 0;
      if (!all.length && !(m.daten.kats || []).includes(k) && !KATS.includes(k)) return '';
      return `<section class="ckk" data-k="${esc(k)}"><h4>${esc(k)} <span>${all.filter(c => c.done).length}/${all.length}</span><i class="mini"><b style="width:${p}%"></b></i></h4>
        <ul>${L.sort((a, b) => (a.done - b.done) || ((dueOf(m, a) || '9') > (dueOf(m, b) || '9') ? 1 : -1)).map(items).join('')}</ul>
        <form class="ckadd" data-k="${esc(k)}"><input placeholder="+ Aufgabe hinzufügen …" maxlength="200"><button class="b sm">Hinzufügen</button></form></section>`; }).join('')}`;
  const body = $('mbody');
  body.addEventListener('change', e => { const li = e.target.closest('.ck'); const f = e.target.dataset.c; if (!li || !f) return;
    const c = C.find(x => x.id === li.dataset.id);
    if (f === 'done') { c.done = e.target.checked; c.doneAt = c.done ? today() : null; }
    else if (f === 'faellig') { c.faellig = e.target.value || null; if (!c.faellig) c.off = null; }
    else c[f] = e.target.value;
    saveMappe(m); keepFocus(() => mCheck(m)); hdrRefresh(); });
  body.addEventListener('input', e => { if (e.target.dataset.c === 'text') { const c = C.find(x => x.id === e.target.closest('.ck').dataset.id); c.text = e.target.value; saveMappe(m); } });
  body.addEventListener('click', e => { const b = e.target.closest('[data-cdel]'); if (!b) return; const id = b.closest('.ck').dataset.id; m.daten.check = C.filter(x => x.id !== id); saveMappe(m); mCheck(m); });
  body.querySelectorAll('.ckadd').forEach(fm => fm.addEventListener('submit', e => { e.preventDefault(); const v = fm.querySelector('input').value.trim(); if (!v) return;
    C.push({ id: uid(), kat: fm.dataset.k, text: v, prio: 'normal', faellig: null, off: null, done: false }); saveMappe(m); mCheck(m);
    const f2 = $('mbody').querySelector(`.ckadd[data-k="${CSS.escape(fm.dataset.k)}"] input`); if (f2) f2.focus(); }));
  $('ck-f').onchange = e => { ckFilter = e.target.value; mCheck(m); };
  $('ck-hide').onchange = e => { mCheck._hide = e.target.checked; mCheck(m); };
  $('ck-kat').onclick = () => { const n = (prompt('Name der neuen Kategorie:') || '').trim(); if (!n) return; m.daten.kats = [...new Set([...(m.daten.kats || []), n])]; saveMappe(m); mCheck(m); };
  $('ck-tpl').onchange = e => { const v = e.target.value; if (v === '') return;
    const list = v === 's' ? tplCheck(CHK_VORL) : tplCheck(V.check[+v].items);
    const have = new Set(C.map(c => c.kat + '|' + c.text)); const add = list.filter(c => !have.has(c.kat + '|' + c.text));
    m.daten.check.push(...add); saveMappe(m); mCheck(m); toast(add.length + ' Aufgaben ergänzt (doppelte übersprungen)'); };
  $('ck-save').onclick = () => { if (!C.length) return; const n = prompt('Name der Checklisten-Vorlage:', 'Meine Checkliste'); if (!n) return;
    V.check.push({ n, items: C.map(c => { const due = dueOf(m, c); return [c.kat, c.text, due && m.daten.kopf.datum ? Math.round((pd(due) - pd(m.daten.kopf.datum)) / 864e5) : null, c.prio]; }) }); saveSettings(); mCheck(m); toast('Vorlage gespeichert'); };
}

// ---------- Musik & Wünsche ----------
const linkIcon = u => /spotify\./i.test(u || '') ? '<span class="lk sp">Spotify</span>' : /youtu/i.test(u || '') ? '<span class="lk yt">YouTube</span>' : u ? '<span class="lk">Link</span>' : '';
function mMusik(m) {
  resetBody();
  const M = m.daten.musik = Object.assign({ genres: [], must: [], nogo: [], playlists: [], moderation: '', wuensche: '' }, m.daten.musik || {});
  const songs = (m.daten.ablauf || []).filter(x => x.song || ['einzug', 'tanz', 'torte'].includes(x.typ));
  const list = (key, lbl, cls, ph) => `<section class="pane ${cls}"><h3>${lbl} <span class="hint" style="margin:0">${M[key].length}</span></h3>
      <ul class="sl" data-l="${key}">${M[key].map(s => `<li data-id="${s.id}"><input data-s="titel" value="${esc(s.titel)}" placeholder="Interpret – Titel"><input data-s="link" value="${esc(s.link || '')}" placeholder="Link (optional)">${s.link ? `<a href="${esc(s.link)}" target="_blank" rel="noopener">${linkIcon(s.link)}</a>` : ''}<button class="ic x" data-sdel title="Löschen">✕</button></li>`).join('')}</ul>
      <form class="sadd" data-l="${key}"><input placeholder="${ph}" maxlength="200"><button class="b sm">+</button></form></section>`;
  $('mbody').innerHTML = `
    <section class="pane"><h3>Musikrichtungen</h3><div class="gen">${[...new Set([...GENRES, ...M.genres])].map(g => `<button class="gc${M.genres.includes(g) ? ' on' : ''}" data-g="${esc(g)}">${esc(g)}</button>`).join('')}<button class="gc add" id="g-add">+ eigene</button></div></section>
    <div class="grid2">${list('must', '✅ Must-Play', 'must', 'Song, der unbedingt laufen muss')}${list('nogo', '⛔ No-Go', 'nogo', 'Song oder Genre, das nicht laufen soll')}</div>
    <section class="pane"><h3>Besondere Songs im Ablauf</h3>
      ${songs.length ? `<table class="stab">${songs.map(x => `<tr data-id="${x.id}"><td>${icon(x.typ, 16)} <b>${esc(x.titel || TYP[x.typ])}</b><small>${esc(x.zeit || '')}</small></td><td><input data-a="song" value="${esc(x.song || '')}" placeholder="Musiktitel"></td><td><input data-a="link" value="${esc(x.link || '')}" placeholder="Spotify/YouTube"></td><td>${x.link ? `<a href="${esc(x.link)}" target="_blank" rel="noopener">${linkIcon(x.link)}</a>` : ''}</td></tr>`).join('')}</table><p class="hint">Diese Songs stehen im Ablaufplan – hier und dort ist es dieselbe Angabe.</p>` : '<p class="hint">Im Ablauf gibt es noch keine Programmpunkte mit Song (Einzug, Eröffnungstanz, Torte …).</p>'}
    </section>
    <div class="grid2">
      <section class="pane"><h3>Playlists</h3><ul class="sl" data-l="playlists">${M.playlists.map(s => `<li data-id="${s.id}"><input data-s="titel" value="${esc(s.titel)}" placeholder="Name"><input data-s="link" value="${esc(s.link || '')}" placeholder="Spotify/YouTube-Link">${s.link ? `<a href="${esc(s.link)}" target="_blank" rel="noopener">${linkIcon(s.link)}</a>` : ''}<button class="ic x" data-sdel>✕</button></li>`).join('')}</ul>
        <form class="sadd" data-l="playlists"><input placeholder="Playlist-Link vom Kunden einfügen" maxlength="300"><button class="b sm">+</button></form></section>
      <section class="pane"><h3>Moderation &amp; Wünsche</h3>
        <label class="f">Moderationswünsche<textarea data-mf="musik.moderation" rows="4" placeholder="z. B. wenig Ansagen, Namen: Anna & Thomas, Trauzeugen ankündigen …"></textarea></label>
        <label class="f">Allgemeine Musikwünsche<textarea data-mf="musik.wuensche" rows="4" placeholder="z. B. bis 22 Uhr eher ruhig, danach Party; viel 90er"></textarea></label></section>
    </div>`;
  const body = $('mbody');
  bindMF(body, m);
  body.querySelectorAll('.gc[data-g]').forEach(b => b.onclick = () => { const g = b.dataset.g; M.genres = M.genres.includes(g) ? M.genres.filter(x => x !== g) : [...M.genres, g]; b.classList.toggle('on'); saveMappe(m); });
  $('g-add').onclick = () => { const g = (prompt('Musikrichtung:') || '').trim(); if (g) { M.genres.push(g); saveMappe(m); mMusik(m); } };
  body.querySelectorAll('.sadd').forEach(fm => fm.addEventListener('submit', e => { e.preventDefault(); const v = fm.querySelector('input').value.trim(); if (!v) return;
    const isLink = /^https?:\/\//i.test(v); M[fm.dataset.l].push({ id: uid(), titel: isLink ? (fm.dataset.l === 'playlists' ? 'Playlist' : '') : v, link: isLink ? v : '' }); saveMappe(m); mMusik(m);
    const f2 = $('mbody').querySelector(`.sadd[data-l="${fm.dataset.l}"] input`); if (f2) f2.focus(); }));
  body.addEventListener('input', e => { const li = e.target.closest('.sl li'); if (li && e.target.dataset.s) { const L = M[li.closest('.sl').dataset.l]; L.find(x => x.id === li.dataset.id)[e.target.dataset.s] = e.target.value; saveMappe(m); }
    const tr = e.target.closest('.stab tr'); if (tr && e.target.dataset.a) { const it = m.daten.ablauf.find(x => x.id === tr.dataset.id); it[e.target.dataset.a] = e.target.value; saveMappe(m); } });
  body.addEventListener('click', e => { const b = e.target.closest('[data-sdel]'); if (!b) return; const li = b.closest('li'), key = li.closest('.sl').dataset.l; M[key] = M[key].filter(x => x.id !== li.dataset.id); saveMappe(m); mMusik(m); });
}

// ---------- Finanzen & Dokumente ----------
function mFin(m) {
  resetBody();
  const f = fin(m), Z = m.daten.zahlungen = m.daten.zahlungen || [];
  const fl = FILES.filter(x => x.mappe_id === m.id);
  const kb = n => n > 1048576 ? fmtQ(r2(n / 1048576)) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
  $('mbody').innerHTML = `
    <div class="facts fin">
      <div><small>Gesamtpreis</small><b>${f.total ? fmt(f.total) : '–'}</b><span class="hint">${f.basis ? (f.basis.typ === 'rechnung' ? 'laut Rechnung ' : 'laut Angebot ') + esc(f.basis.nr) : 'noch kein Angebot'}</span></div>
      <div><small>Anzahlung ${fmtQ(f.anzP)} %</small><b>${fmt(f.anz)}</b><span class="hint">fällig bis <input type="date" id="f-anzdue" value="${f.anzDue || ''}" class="mini-in"></span></div>
      <div><small>Bezahlt</small><b class="okc">${fmt(f.paid)}</b><span class="hint">${f.implicit ? 'Dokument als „bezahlt“ markiert' : Z.length + ' ' + plural(Z.length, 'Zahlung', 'Zahlungen')}</span></div>
      <div class="${f.overdue ? 'bad' : ''}"><small>Restbetrag</small><b>${fmt(f.offen)}</b><span class="hint">${f.restDue ? 'fällig bis ' + dShort(f.restDue) : ''}${f.overdue ? ' · überfällig!' : ''}</span></div>
    </div>
    ${f.total ? `<div class="pbar big"><i style="width:${Math.min(100, f.paid / f.total * 100)}%"></i><span>${Math.round(Math.min(100, f.paid / f.total * 100))} % bezahlt</span></div>` : ''}
    <div class="grid2">
      <section class="pane"><h3>Zahlungseingänge</h3>
        <table class="ztab">${Z.slice().sort((a, b) => (a.datum || '').localeCompare(b.datum || '')).map(z => `<tr><td>${dShort(z.datum)}</td><td>${esc(z.art)}${z.notiz ? `<small>${esc(z.notiz)}</small>` : ''}</td><td class="r"><b>${fmt(z.betrag)}</b></td><td><button class="ic x" data-zdel="${z.id}" title="Löschen">✕</button></td></tr>`).join('') || '<tr><td class="hint">Noch keine Zahlung erfasst.</td></tr>'}</table>
        <form class="zadd" id="zadd">
          <div class="g3"><label class="f">Datum<input type="date" id="z-d" value="${today()}" required></label>
            <label class="f">Betrag (€)<input type="number" step="0.01" min="0.01" id="z-b" value="${f.paid + 0.009 < f.anz ? r2(f.anz - f.paid) : r2(f.offen) || ''}" required inputmode="decimal"></label>
            <label class="f">Art<select id="z-a"><option>Anzahlung</option><option${f.paid + 0.009 >= f.anz ? ' selected' : ''}>Restzahlung</option><option>Teilzahlung</option><option>Barzahlung am Event</option></select></label></div>
          <label class="f">Notiz (optional)<input id="z-n" placeholder="z. B. Überweisung, bar an Flo"></label>
          <button class="b main sm">Zahlung erfassen</button></form>
      </section>
      <section class="pane"><h3>Angebote &amp; Rechnungen</h3>
        <div class="dl2">${f.ds.map(d => `<button class="dli" data-doc="${d.id}"><b>${d.typ === 'rechnung' ? 'Rechnung' : 'Angebot'} ${esc(d.nr)}</b><span>${fmt(calc(d).gross)}</span><span class="st ${d.status === 'bezahlt' ? 'erledigt' : d.status === 'angenommen' ? 'zusage' : d.status === 'abgelehnt' ? 'absage' : 'angebot'}">${d.status}</span></button>`).join('') || '<p class="hint">Noch keine Dokumente zugeordnet.</p>'}</div>
        <div class="acts">${!f.ang ? '<button class="b sm" id="f-ang">Angebot erstellen</button>' : ''}${f.ang && !f.rech ? '<button class="b sm main" id="f-rech">Rechnung erstellen</button>' : ''}
          <select class="b sm" id="f-link"><option value="">Vorhandenes Dokument zuordnen …</option>${DOCS.filter(d => !f.ds.includes(d)).slice(0, 60).map(d => `<option value="${d.id}">${d.typ === 'rechnung' ? 'R' : 'A'} ${esc(d.nr)} – ${esc(d.kunde.name || '?')}</option>`).join('')}</select></div>
        <h3 style="margin-top:18px">Dateien <span class="hint" style="margin:0">Verträge, Pläne, Fotos · max. 5 MB</span></h3>
        <div class="files">${fl.map(x => `<div class="fi" data-f="${x.id}"><span class="fic">${(x.name.split('.').pop() || '').slice(0, 4).toUpperCase()}</span><span class="fn"><b>${esc(x.name)}</b><small>${esc(x.kategorie || 'Datei')} · ${kb(x.groesse)} · ${dShort((x.created_at || '').slice(0, 10))}</small></span><button class="b sm" data-fdl>Öffnen</button><button class="ic x" data-fdel title="Löschen">✕</button></div>`).join('') || '<p class="hint">Noch keine Dateien.</p>'}</div>
        <div class="acts"><select class="b sm" id="f-kat"><option>Vertrag</option><option>Angebot (unterschrieben)</option><option>Rechnung</option><option>Plan / Skizze</option><option>Foto</option><option>Sonstiges</option></select>
          <label class="b sm main" style="cursor:pointer">Datei hochladen<input type="file" id="f-up" hidden></label></div>
      </section>
    </div>`;
  $('f-anzdue').onchange = e => { m.daten.finanz = Object.assign(m.daten.finanz || {}, { anzFaellig: e.target.value || null }); saveMappe(m); mFin(m); hdrRefresh(); };
  $('zadd').onsubmit = async e => { e.preventDefault(); const b = r2(+$('z-b').value); if (!(b > 0)) return toast('Betrag eintragen');
    Z.push({ id: uid(), datum: $('z-d').value || today(), betrag: b, art: $('z-a').value, notiz: $('z-n').value.trim() }); saveMappe(m, true);
    await afterPayment(m); toast('Zahlung über ' + fmt(b) + ' erfasst'); mFin(m); hdrRefresh(); };
  $('mbody').querySelectorAll('[data-zdel]').forEach(b => b.onclick = async () => { const z = Z.find(x => x.id === b.dataset.zdel); if (!confirm(`Zahlung über ${fmt(z.betrag)} vom ${dShort(z.datum)} löschen?`)) return;
    m.daten.zahlungen = Z.filter(x => x.id !== z.id); saveMappe(m, true); await afterPayment(m); mFin(m); hdrRefresh(); });
  $('mbody').querySelectorAll('[data-doc]').forEach(b => b.onclick = async () => { await flush(); doc = DOCS.find(d => d.id === b.dataset.doc); go('angebote'); });
  if ($('f-ang')) $('f-ang').onclick = () => angebotFuer(m);
  if ($('f-rech')) $('f-rech').onclick = () => rechnungFuer(m);
  $('f-link').onchange = async e => { const d = DOCS.find(x => x.id === e.target.value); if (!d) return; d.mappe_id = m.id; if (m.anfrage_id && !d.anfrage_id) d.anfrage_id = m.anfrage_id;
    if (d.event.datum && m.daten.kopf.datum && d.event.datum !== m.daten.kopf.datum && !confirm(`${d.nr} hat ein anderes Datum (${dShort(d.event.datum)}). Trotzdem zuordnen und auf ${dShort(m.daten.kopf.datum)} angleichen?`)) { e.target.value = ''; return; }
    applyKopf(m, d);
    const { error } = await saveDocRow(d); if (error) return toast('Fehler: ' + error.message); toast(d.nr + ' zugeordnet'); mFin(m); hdrRefresh(); };
  $('f-up').onchange = async e => { const file = e.target.files[0]; e.target.value = ''; if (!file) return;
    if (file.size > 5242880) return toast('Datei zu groß (max. 5 MB)');
    toast('Lädt hoch …');
    const b64 = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = rej; r.readAsDataURL(file); });
    const row = { mappe_id: m.id, name: file.name.slice(0, 200), typ: (file.type || 'application/octet-stream').slice(0, 120), kategorie: $('f-kat').value, groesse: file.size, inhalt: b64 };
    const { data, error } = await sb.from('dateien').insert(row).select('id,created_at,mappe_id,name,typ,kategorie,groesse').single();
    if (error) return toast('Upload fehlgeschlagen: ' + error.message);
    FILES.unshift(data); toast('Datei gespeichert'); mFin(m); };
  $('mbody').querySelectorAll('[data-fdl]').forEach(b => b.onclick = async () => { const id = b.closest('.fi').dataset.f; const meta = FILES.find(x => x.id === id);
    const w = window.open('', '_blank'); const { data, error } = await sb.from('dateien').select('inhalt,typ,name').eq('id', id).single();
    if (error) { if (w) w.close(); return toast('Fehler: ' + error.message); }
    const bin = atob(data.inhalt), arr = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    const url = URL.createObjectURL(new Blob([arr], { type: data.typ || 'application/octet-stream' }));
    if (w && /^(application\/pdf|image\/)/.test(data.typ || '')) w.location = url; else { if (w) w.close(); const a = document.createElement('a'); a.href = url; a.download = meta.name; a.click(); }
    setTimeout(() => URL.revokeObjectURL(url), 60000); });
  $('mbody').querySelectorAll('[data-fdel]').forEach(b => b.onclick = async () => { const id = b.closest('.fi').dataset.f; const meta = FILES.find(x => x.id === id);
    if (!confirm(`Datei „${meta.name}“ endgültig löschen?`)) return; const { error } = await sb.from('dateien').delete().eq('id', id);
    if (error) return toast('Fehler: ' + error.message); FILES = FILES.filter(x => x.id !== id); mFin(m); });
}
// Zahlungen → Dokumente synchron halten
async function afterPayment(m) {
  await flushMappe(m);
  const f = fin(m);
  for (const d of f.ds) {
    let ch = false;
    if (d.typ === 'rechnung' && d.status !== 'bezahlt' && r2(+d.bezahlt || 0) !== f.paid) { d.bezahlt = f.paid || ''; ch = true; }
    if (f.total > 0 && f.paid + 0.009 >= f.total && ['angenommen', 'offen'].includes(d.status) && (d === f.rech || (d === f.ang && !f.rech))) { d.status = 'bezahlt'; ch = true; }
    if (f.paid + 0.009 < f.total && d.status === 'bezahlt' && !f.implicit) { d.status = d.typ === 'rechnung' ? 'offen' : 'angenommen'; ch = true; }
    if (ch) { if (d === doc) save(); else await saveDocRow(d); }
  }
  const a = anfOf(m);
  if (a && f.total > 0 && f.paid + 0.009 >= f.total && daysTo(m.daten.kopf.datum) < 0 && a.status === 'zusage') await setAnfStatus(a.id, 'erledigt');
}
function applyKopf(m, d) {
  const k = m.daten.kopf;
  Object.assign(d.event, { anlass: ANLASS[k.anlass] ? k.anlass : d.event.anlass, datum: k.datum || d.event.datum, beginn: k.beginn || d.event.beginn, ende: k.ende || d.event.ende, ort: k.ort || d.event.ort, gaeste: k.gaeste ?? d.event.gaeste });
  if (k.name) d.kunde.name = k.name; if (k.email && !d.kunde.email) d.kunde.email = k.email; if (k.tel && !d.kunde.tel) d.kunde.tel = k.tel;
  d.intro = d.intro === undefined ? null : d.intro;
}
async function angebotFuer(m) {
  const a = anfOf(m);
  if (a) { await angebotAus(a); doc.mappe_id = m.id; applyKopf(m, doc); save(); bindForm(); render(); return; }
  await flush(); let x; try { x = await newDoc(); } catch (e) { return toast('Fehler: ' + e.message); }
  const k = m.daten.kopf; x.mappe_id = m.id; x.kunde.name = k.name; x.kunde.email = k.email || ''; x.kunde.tel = k.tel || '';
  Object.assign(x.event, { anlass: ANLASS[k.anlass] ? k.anlass : 'sonst', datum: k.datum, beginn: k.beginn, ende: k.ende, ort: k.ort, gaeste: k.gaeste ?? '' });
  doc = x; save(); go('angebote'); toast('Angebot ' + x.nr + ' angelegt');
}
async function rechnungFuer(m) {
  const f = fin(m);
  if (f.rech) { doc = f.rech; go('angebote'); return; }
  if (!f.ang) return angebotFuer(m);
  await flush(); doc = f.ang; await toRechnung(false); doc.mappe_id = m.id; doc.bezahlt = fin(m).paid || ''; save();
}


// =====================================================================
//  TEAM-PLAN AM ABEND
// =====================================================================
const ROLLEN = ['DJ', 'Licht', 'Ton', 'Strom', 'Technik', 'Aufbau', 'Abbau', 'Moderation', 'Fahrer', 'Aushilfe'];
const TSTAT = { eingeplant: 'eingeplant', angefragt: 'angefragt', zugesagt: 'zugesagt' };
function crew() {
  if (Array.isArray(S.crew) && S.crew.length) return S.crew;
  return [{ id: 'flo', name: 'Flo', tel: S.tel || '', rollen: ['DJ', 'Licht'] }, { id: 'chrisi', name: 'Chrisi', tel: S.tel2 || '', rollen: ['Ton', 'Strom'] }];
}
const teamOf = m => (m.daten.team = m.daten.team || []);
const personOf = (m, id) => teamOf(m).find(p => p.id === id);
const initials = n => (n || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
function zeitRahmen(m) {
  const R = ablaufCalc(m).filter(x => x.s !== null);
  if (!R.length) { const b = hm2min(m.daten.kopf.beginn); return b === null ? { a: '', e: '' } : { a: min2hm(b - 120), e: min2hm(b + 360) }; }
  return { a: min2hm(R[0].s), e: min2hm(Math.max(...R.map(x => x.e))) };
}
function newPerson(m, c) {
  const z = zeitRahmen(m);
  return { id: uid(), crewId: c?.id || null, name: c?.name || '', rollen: c?.rollen ? [...c.rollen] : [], tel: c?.tel || '', ankunft: z.a, ende: z.e, status: c ? 'zugesagt' : 'angefragt', honorar: '', notiz: '' };
}
// Aufgaben einer Person aus dem Ablaufplan
const aufgabenVon = (m, pid) => ablaufCalc(m).filter(x => x.it.wer === pid);
// Warnungen pro Event
function teamWarn(m) {
  const T = teamOf(m), W = [], k = m.daten.kopf;
  if (!T.length) { W.push('Noch niemand eingeteilt'); return W; }
  T.forEach(p => {
    if (!p.name) W.push('Eine Person hat keinen Namen');
    if (!p.tel) W.push(`${p.name || 'Person'}: Telefonnummer fehlt`);
    if (p.status === 'angefragt') W.push(`${p.name || 'Person'} hat noch nicht zugesagt`);
    const A = aufgabenVon(m, p.id), an = hm2min(p.ankunft);
    if (A.length && an !== null) { const first = A[0].s % 1440; const base = (ablaufCalc(m).find(x => x.s !== null)?.s ?? 0); let a2 = an; if (a2 < base - 360) a2 += 1440; if (a2 > A[0].s) W.push(`${p.name}: kommt erst ${p.ankunft}, hat aber schon um ${min2hm(first)} „${A[0].it.titel}“`); }
    // Doppelbuchung derselben Person
    if (k.datum && p.name) {
      const other = MAP.filter(o => o.id !== m.id && !o.daten.storniert && o.daten.kopf.datum === k.datum && (o.daten.team || []).some(q => (q.crewId && q.crewId === p.crewId) || q.name.trim().toLowerCase() === p.name.trim().toLowerCase()));
      if (other.length) W.push(`${p.name} ist am selben Tag auch bei ${other.map(o => o.daten.kopf.name).join(', ')} eingeteilt`);
    }
  });
  const open = ablaufCalc(m).filter(x => !x.it.wer && !['pause'].includes(x.it.typ)).length;
  if (open && ablaufCalc(m).length) W.push(`${open} ${plural(open, 'Programmpunkt hat', 'Programmpunkte haben')} noch keine Zuständigkeit`);
  return W;
}
function crewInfo(m, p) {
  const k = m.daten.kopf, L = m.daten.location || {}, A = aufgabenVon(m, p.id);
  return `Hallo ${p.name}! Crew-Info für ${dWd(k.datum) || 'das Event'}:\n` +
    `🎉 ${k.name} – ${(ANLASS[k.anlass] || ANLASS.sonst).n}\n` +
    `📍 ${L.name || k.ort || ''}${L.adresse ? ', ' + L.adresse : ''}\n` +
    (L.adresse ? `🗺 https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(L.adresse)}\n` : '') +
    `🕐 Ankunft ${p.ankunft || '–'} · Ende ca. ${p.ende || '–'}\n` +
    (p.rollen.length ? `🎛 Deine Rolle: ${p.rollen.join(', ')}\n` : '') +
    (A.length ? `📋 Deine Programmpunkte:\n${A.map(x => `  ${min2hm(x.s)} ${x.it.titel}`).join('\n')}\n` : '') +
    (L.zufahrt ? `🚚 Zufahrt: ${L.zufahrt}\n` : '') + (L.parken ? `🅿 Parken: ${L.parken}\n` : '') +
    (p.notiz ? `ℹ ${p.notiz}\n` : '') + `\nBitte kurz bestätigen 👍 – ${S.name}`;
}
function mTeam(m) {
  resetBody();
  const T = teamOf(m), C = crew(), W = teamWarn(m), R = ablaufCalc(m).filter(x => x.s !== null);
  const inTeam = new Set(T.map(p => p.crewId).filter(Boolean));
  const zuständig = (it) => `<select class="wsel" data-wer="${it.id}"><option value="">– niemand –</option>${T.map(p => `<option value="${p.id}"${it.wer === p.id ? ' selected' : ''}>${esc(p.name || '?')}</option>`).join('')}</select>`;
  $('mbody').innerHTML = `
    <div class="tb">
      <select class="b sm main" id="tm-crew"><option value="">+ Aus Crew hinzufügen …</option>${C.filter(c => !inTeam.has(c.id)).map(c => `<option value="${c.id}">${esc(c.name)}${c.rollen?.length ? ' (' + esc(c.rollen.join(', ')) + ')' : ''}</option>`).join('')}</select>
      <button class="b sm" id="tm-new">+ Neue Person / Aushilfe</button>
      ${!T.length ? '<button class="b sm" id="tm-std">Standard-Team einfügen</button>' : ''}
      ${T.length ? '<button class="b sm" id="tm-time">Zeiten aus Ablauf übernehmen</button>' : ''}
    </div>
    ${W.length ? `<div class="box warnbox"><small>Zu klären</small>${W.map(esc).join('<br>')}</div>` : (T.length ? '<div class="box okbox"><small>Team steht</small>Alle zugesagt, alle Programmpunkte zugeteilt.</div>' : '')}
    <div class="tgrid">${T.map(p => { const A = aufgabenVon(m, p.id);
      return `<section class="pane tcard" data-p="${p.id}">
        <div class="th"><span class="av">${esc(initials(p.name))}</span><input class="tn2" data-t="name" value="${esc(p.name)}" placeholder="Name">
          <select data-t="status" class="tst ${p.status}">${Object.keys(TSTAT).map(s => `<option${s === p.status ? ' selected' : ''}>${s}</option>`).join('')}</select>
          <button class="ic x" data-tdel title="Aus Team entfernen">✕</button></div>
        <div class="rol">${ROLLEN.map(r => `<button class="gc${p.rollen.includes(r) ? ' on' : ''}" data-r="${r}">${r}</button>`).join('')}</div>
        <div class="g3"><label class="f">Telefon<input data-t="tel" type="tel" value="${esc(p.tel)}"></label><label class="f">Ankunft<input data-t="ankunft" type="time" value="${esc(p.ankunft)}"></label><label class="f">Ende<input data-t="ende" type="time" value="${esc(p.ende)}"></label></div>
        <div class="g2"><label class="f">Notiz<input data-t="notiz" value="${esc(p.notiz)}" placeholder="z. B. bringt Anhänger mit"></label><label class="f">Honorar € <span class="lock">intern</span><input data-t="honorar" type="number" min="0" step="10" value="${esc(p.honorar)}"></label></div>
        <div class="plan"><small>Ablauf für ${esc(p.name || 'diese Person')}</small>
          <div class="pl"><span class="t">${esc(p.ankunft || '–')}</span><span>Ankunft</span></div>
          ${A.map(x => `<div class="pl"><span class="t">${min2hm(x.s)}</span><span>${icon(x.it.typ, 14)} ${esc(x.it.titel || TYP[x.it.typ])}</span></div>`).join('') || '<div class="pl muted">Noch keine Programmpunkte zugeteilt</div>'}
          <div class="pl"><span class="t">${esc(p.ende || '–')}</span><span>Ende</span></div></div>
        <div class="acts" style="margin:8px 0 0">${p.tel ? `<a class="b sm" href="tel:${esc(telHref(p.tel))}">Anrufen</a><a class="b sm main" target="_blank" rel="noopener" href="https://wa.me/${telHref(p.tel).replace(/^\+/, '').replace(/^0/, '43')}?text=${encodeURIComponent(crewInfo(m, p))}">Crew-Info per WhatsApp</a>` : ''}<button class="b sm" data-copy>Crew-Info kopieren</button></div>
      </section>`; }).join('')}</div>
    ${T.length && R.length ? `<section class="pane"><h3>Zuständigkeiten im Ablauf</h3>
      <table class="ztab zt">${R.map(({ it, s }) => `<tr><td class="t">${min2hm(s)}</td><td>${icon(it.typ, 14)} ${esc(it.titel || TYP[it.typ])}</td><td>${zuständig(it)}</td></tr>`).join('')}</table>
      <p class="hint">Dieselbe Zuteilung siehst du im Ablaufplan und im Live-Modus.</p></section>` : ''}
    ${!T.length ? '<div class="empty">Noch kein Team. Füg Leute aus eurer Crew hinzu oder nimm das Standard-Team (Flo &amp; Chrisi).</div>' : ''}
    ${T.some(p => +p.honorar) ? `<p class="hint">Honorare gesamt: <b>${fmt(T.reduce((t, p) => t + (+p.honorar || 0), 0))}</b> (intern, erscheint nicht beim Kunden)</p>` : ''}`;
  const body = $('mbody');
  const pOf = el => T.find(p => p.id === el.closest('[data-p]').dataset.p);
  body.addEventListener('input', e => { const f = e.target.dataset.t; if (!f) return; const p = pOf(e.target); p[f] = e.target.value; saveMappe(m);
    if (f === 'name') e.target.closest('.tcard').querySelector('.av').textContent = initials(p.name); });
  body.addEventListener('change', e => {
    if (e.target.dataset.t === 'status') { const p = pOf(e.target); p.status = e.target.value; saveMappe(m); keepFocus(() => mTeam(m)); return; }
    if (['ankunft', 'ende', 'tel'].includes(e.target.dataset.t)) { keepFocusMF(() => mTeam(m)); return; }
    if (e.target.dataset.wer) { const it = m.daten.ablauf.find(x => x.id === e.target.dataset.wer); it.wer = e.target.value || null; saveMappe(m); mTeam(m); }
  });
  body.addEventListener('click', async e => {
    const r = e.target.closest('[data-r]'); if (r) { const p = pOf(r); p.rollen = p.rollen.includes(r.dataset.r) ? p.rollen.filter(x => x !== r.dataset.r) : [...p.rollen, r.dataset.r]; r.classList.toggle('on'); saveMappe(m); return; }
    const d = e.target.closest('[data-tdel]'); if (d) { const p = pOf(d); if (!confirm(`${p.name || 'Person'} aus dem Team entfernen?`)) return;
      m.daten.team = T.filter(x => x !== p); (m.daten.ablauf || []).forEach(it => { if (it.wer === p.id) it.wer = null; }); saveMappe(m); mTeam(m); return; }
    const c = e.target.closest('[data-copy]'); if (c) { const t = crewInfo(m, pOf(c)); try { await navigator.clipboard.writeText(t); toast('Crew-Info kopiert'); } catch (er) { prompt('Crew-Info zum Kopieren:', t); } }
  });
  $('tm-crew').onchange = e => { const c = C.find(x => x.id === e.target.value); if (!c) return; T.push(newPerson(m, c)); saveMappe(m); mTeam(m); };
  $('tm-new').onclick = () => { T.push(newPerson(m, null)); saveMappe(m); mTeam(m); const ins = $('mbody').querySelectorAll('.tn2'); ins[ins.length - 1].focus(); };
  if ($('tm-std')) $('tm-std').onclick = () => { C.slice(0, 2).forEach(c => T.push(newPerson(m, c))); autoZuteilen(m); saveMappe(m); mTeam(m); toast('Standard-Team eingefügt und Programmpunkte zugeteilt'); };
  if ($('tm-time')) $('tm-time').onclick = () => { const z = zeitRahmen(m); T.forEach(p => { p.ankunft = z.a; p.ende = z.e; }); saveMappe(m); mTeam(m); toast('Ankunft ' + z.a + ', Ende ' + z.e); };
}
// Programmpunkte passend zur Rolle verteilen (nur leere)
function autoZuteilen(m) {
  const T = teamOf(m); if (!T.length) return;
  const find = rs => T.find(p => p.rollen.some(r => rs.includes(r)));
  const map = { aufbau: ['Aufbau', 'Technik', 'Strom'], abbau: ['Abbau', 'Aufbau', 'Technik'], technik: ['Ton', 'Technik'], rede: ['Ton', 'Moderation'], party: ['DJ'], tanz: ['DJ'], einzug: ['DJ'], torte: ['DJ'], empfang: ['DJ'], essen: ['DJ'], programm: ['DJ', 'Moderation'] };
  (m.daten.ablauf || []).forEach(it => { if (it.wer) return; const p = find(map[it.typ] || ['DJ']) || T[0]; it.wer = p.id; });
}

// =====================================================================
//  LIVE-MODUS
// =====================================================================
let liveM = null, liveTick = null, liveTab = 'ablauf', probe = false, wake = null;
function liveTimes(m) {
  const k = m.daten.kopf; const day = probe ? today() : (k.datum || today());
  return ablaufCalc(m).filter(x => x.s !== null).map(x => { const st = new Date(pd(day)); st.setMinutes(x.s); const en = new Date(pd(day)); en.setMinutes(x.e); return { ...x, st, en }; });
}
async function openLive(m) {
  liveM = m; liveTab = 'ablauf'; probe = false;
  $('live').classList.add('on'); document.body.classList.add('nolive');
  try { if ('wakeLock' in navigator) wake = await navigator.wakeLock.request('screen'); } catch (e) { wake = null; }
  try { if (document.documentElement.requestFullscreen && matchMedia('(pointer:coarse)').matches) await document.documentElement.requestFullscreen(); } catch (e) {}
  renderLive(); clearInterval(liveTick); liveTick = setInterval(renderLiveClock, 1000);
}
function closeLive() { $('live').classList.remove('on'); document.body.classList.remove('nolive'); clearInterval(liveTick); liveM = null; try { wake && wake.release(); } catch (e) {} wake = null; try { document.fullscreenElement && document.exitFullscreen(); } catch (e) {} if (view === 'events') renderMappe(); }
document.addEventListener('visibilitychange', async () => { if (liveM && !document.hidden && 'wakeLock' in navigator) { try { wake = await navigator.wakeLock.request('screen'); } catch (e) {} } });
const mmss = ms => { ms = Math.max(0, ms); const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), mi = Math.floor(s % 3600 / 60), se = s % 60; return (h ? h + ':' + String(mi).padStart(2, '0') : mi) + ':' + String(se).padStart(2, '0'); };
function liveState() {
  const T = liveTimes(liveM), now = new Date();
  const cur = T.filter(x => x.st <= now && now < x.en).pop() || null;
  const next = T.find(x => x.st > now) || null;
  return { T, now, cur, next };
}
function renderLive() {
  const m = liveM; if (!m) return; const k = m.daten.kopf, L = m.daten.location || {}, M = m.daten.musik || {};
  const isDay = k.datum === today() || probe;
  const gesp = new Set(m.daten.live?.gespielt || []);
  $('live').innerHTML = `
    <header class="lh"><button class="lx" id="lv-x" aria-label="Beenden">✕</button><div><b>${esc(k.name || '')}</b><small>${esc((ANLASS[k.anlass] || ANLASS.sonst).n)}${k.ort ? ' · ' + esc(k.ort) : ''}</small></div><span class="clk" id="lv-clk"></span></header>
    ${!isDay ? `<div class="lwarn">Event am ${dWd(k.datum) || '–'} · noch ${cd(k.datum, k.beginn)}<button class="b sm" id="lv-probe">Probelauf mit heutigem Datum</button></div>` : probe ? '<div class="lwarn">Probelauf – Zeiten auf heute gesetzt <button class="b sm" id="lv-probe">Probelauf beenden</button></div>' : ''}
    <section class="lnow" id="lv-now"></section>
    <nav class="ltabs">${[['ablauf', 'Ablauf'], ['kontakte', 'Kontakte'], ['musik', 'Musik'], ['notizen', 'Notizen']].map(([v, l]) => `<button data-lt="${v}" class="${v === liveTab ? 'on' : ''}">${l}</button>`).join('')}</nav>
    <section class="lbody">${liveTab === 'ablauf' ? `<ol class="lal" id="lv-al"></ol>`
      : liveTab === 'kontakte' ? `<div class="lct">
          ${k.tel ? `<a href="tel:${esc(telHref(k.tel))}"><small>Kunde</small><b>${esc(k.name)}</b><span>${esc(k.tel)}</span></a>` : ''}
          ${L.tel ? `<a href="tel:${esc(telHref(L.tel))}"><small>Location</small><b>${esc(L.kontakt || L.name || 'Ansprechpartner')}</b><span>${esc(L.tel)}</span></a>` : ''}
          ${teamOf(m).length ? teamOf(m).map(p => `<a href="${p.tel ? 'tel:' + esc(telHref(p.tel)) : '#'}"><small>Team · ${esc(p.rollen.join(', ') || 'Crew')}</small><b>${esc(p.name)}</b><span>${esc(p.tel || 'keine Nummer')}${p.ankunft ? ' · ab ' + esc(p.ankunft) : ''}</span></a>`).join('')
            : `${S.tel ? `<a href="tel:${esc(telHref(S.tel))}"><small>Team</small><b>Flo</b><span>${esc(S.tel)}</span></a>` : ''}${S.tel2 ? `<a href="tel:${esc(telHref(S.tel2))}"><small>Team</small><b>Chrisi</b><span>${esc(S.tel2)}</span></a>` : ''}`}
          ${L.adresse ? `<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(L.adresse)}"><small>Navigation</small><b>${esc(L.name || 'Location')}</b><span>${esc(L.adresse)}</span></a>` : ''}
          ${L.strom || L.sperrstunde ? `<div class="linf">${L.strom ? `<span>⚡ ${esc(L.strom)}${L.stromWeg ? ' · ' + esc(L.stromWeg) : ''}</span>` : ''}${L.sperrstunde ? `<span>🕐 Sperrstunde ${esc(L.sperrstunde)}</span>` : ''}${L.besonderheiten ? `<span>ℹ ${esc(L.besonderheiten)}</span>` : ''}</div>` : ''}</div>`
      : liveTab === 'musik' ? `<div class="lmu">
          ${(M.nogo || []).length ? `<div class="lng"><small>⛔ NICHT spielen</small>${M.nogo.map(s => `<b>${esc(s.titel || s.link)}</b>`).join('')}</div>` : ''}
          <small class="lsh">✅ Must-Play – antippen, wenn gespielt</small>
          ${(M.must || []).map(s => `<button class="lmp${gesp.has(s.id) ? ' done' : ''}" data-g="${s.id}"><span>${esc(s.titel || s.link)}</span><i>${gesp.has(s.id) ? '✓ gespielt' : ''}</i></button>`).join('') || '<p class="hint">Keine Must-Play-Songs.</p>'}
          ${(m.daten.ablauf || []).filter(x => x.song).length ? `<small class="lsh">♪ Songs im Ablauf</small>${m.daten.ablauf.filter(x => x.song).map(x => `<div class="lsg"><span>${esc(x.zeit)} ${esc(x.titel)}</span><b>${esc(x.song)}</b></div>`).join('')}` : ''}
          ${M.genres?.length ? `<p class="lgen">${M.genres.map(esc).join(' · ')}</p>` : ''}${M.moderation ? `<div class="linf"><span>🎤 ${esc(M.moderation)}</span></div>` : ''}</div>`
      : `<form class="lnf" id="lv-nf"><input id="lv-ni" placeholder="Schnelle Notiz …" maxlength="300"><button class="b main">Speichern</button></form>
         <ul class="lnl">${(m.daten.live?.notizen || []).slice().reverse().map(n => `<li><small>${esc(n.t)}</small>${esc(n.text)}</li>`).join('')}</ul>
         ${m.daten.notizen ? `<div class="linf"><span>📝 ${esc(m.daten.notizen)}</span></div>` : ''}`}</section>`;
  $('lv-x').onclick = closeLive;
  if ($('lv-probe')) $('lv-probe').onclick = () => { probe = !probe; renderLive(); };
  $('live').querySelector('.ltabs').onclick = e => { const b = e.target.closest('[data-lt]'); if (b) { liveTab = b.dataset.lt; renderLive(); } };
  $('live').querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const L2 = m.daten.live.gespielt = m.daten.live.gespielt || []; const i = L2.indexOf(b.dataset.g); if (i < 0) L2.push(b.dataset.g); else L2.splice(i, 1); saveMappe(m, true); renderLive(); });
  if ($('lv-nf')) $('lv-nf').onsubmit = e => { e.preventDefault(); const v = $('lv-ni').value.trim(); if (!v) return; (m.daten.live.notizen = m.daten.live.notizen || []).push({ t: new Date().toLocaleTimeString('de-AT', { hour: '2-digit', minute: '2-digit' }), text: v }); saveMappe(m, true); renderLive(); setTimeout(() => $('lv-ni') && $('lv-ni').focus(), 30); };
  renderLiveClock();
}
function renderLiveClock() {
  if (!liveM) return;
  const { T, now, cur, next } = liveState();
  $('lv-clk').textContent = now.toLocaleTimeString('de-AT', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const pct = cur ? Math.min(100, (now - cur.st) / (cur.en - cur.st) * 100) : 0;
  $('lv-now').innerHTML = `
    <div class="lcur">${cur ? `<small>JETZT · seit ${min2hm(cur.s)} · bis ${min2hm(cur.e)}</small><h2>${icon(cur.it.typ, 30)} ${esc(cur.it.titel || TYP[cur.it.typ])}</h2>${cur.it.wer && personOf(liveM, cur.it.wer) ? `<p class="lwer">👤 ${esc(personOf(liveM, cur.it.wer).name)}</p>` : ''}${cur.it.song ? `<p class="lsong">♪ ${esc(cur.it.song)}</p>` : ''}${cur.it.notiz ? `<p class="lno">${esc(cur.it.notiz)}</p>` : ''}<div class="lpb"><i style="width:${pct}%"></i></div><span class="lrem">noch ${mmss(cur.en - now)}</span>`
      : `<small>JETZT</small><h2>${T.length && now > T[T.length - 1].en ? 'Programm beendet 🎉' : 'Freie Zeit'}</h2>`}</div>
    <div class="lnext">${next ? `<small>ALS NÄCHSTES · ${min2hm(next.s)}</small><h3>${icon(next.it.typ, 22)} ${esc(next.it.titel || TYP[next.it.typ])}</h3>${next.it.wer && personOf(liveM, next.it.wer) ? `<p class="lwer">👤 ${esc(personOf(liveM, next.it.wer).name)}</p>` : ''}${next.it.song ? `<p class="lsong">♪ ${esc(next.it.song)}</p>` : ''}<div class="lcd ${next.st - now < 300000 ? 'soon' : ''}">${mmss(next.st - now)}</div>` : '<small>ALS NÄCHSTES</small><h3>–</h3>'}</div>`;
  const al = $('lv-al');
  if (al) {
    const sig = T.map(x => x.it.id + (x === cur ? 'c' : x.en < now ? 'p' : '')).join();
    if (al.dataset.sig !== sig) { al.dataset.sig = sig;
      al.innerHTML = T.map(x => `<li class="${x === cur ? 'cur' : x.en <= now ? 'past' : ''}"><span class="lt">${min2hm(x.s)}</span><span>${icon(x.it.typ, 18)} <b>${esc(x.it.titel || TYP[x.it.typ])}</b>${x.it.wer && personOf(liveM, x.it.wer) ? `<i class="lwi">${esc(personOf(liveM, x.it.wer).name)}</i>` : ''}${x.it.song ? `<small>♪ ${esc(x.it.song)}</small>` : ''}${x.it.notiz ? `<small>${esc(x.it.notiz)}</small>` : ''}</span><span class="ld">${x.it.dauer} Min.</span></li>`).join('') || '<li>Kein Ablaufplan.</li>';
      const c = al.querySelector('.cur'); if (c) c.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  }
}
addEventListener('keydown', e => { if (e.key === 'Escape' && liveM) closeLive(); });

// =====================================================================
//  PDF-EXPORT DER EVENT-MAPPE
// =====================================================================
const PSEC = [['info', 'Allgemeine Informationen', 0], ['ablauf', 'Ablaufplan', 0], ['loc', 'Location & Logistik', 0], ['musik', 'Musik & Wünsche', 0], ['fin', 'Zahlungsübersicht', 0], ['team', 'Team & Zuständigkeiten', 1], ['check', 'Checkliste', 1], ['notiz', 'Interne Notizen', 1]];
function openPdf(m) {
  $('pdf-sec').innerHTML = PSEC.map(([v, l, intern]) => `<label class="chk"><input type="checkbox" value="${v}" data-int="${intern}" checked>${l}${intern ? ' <span class="lock">intern</span>' : ''}</label>`).join('');
  $('pdf-kunde').checked = false; $('modal-pdf').classList.add('on'); $('modal-pdf').dataset.m = m.id;
}
$('pdf-kunde').addEventListener('change', e => { $('pdf-sec').querySelectorAll('input').forEach(i => { if (i.dataset.int === '1') { i.checked = !e.target.checked; i.disabled = e.target.checked; } }); });
$('pdf-go').addEventListener('click', async () => {
  const m = MAP.find(x => x.id === $('modal-pdf').dataset.m); if (!m) return;
  const sec = new Set([...$('pdf-sec').querySelectorAll('input:checked')].map(i => i.value)); const kunde = $('pdf-kunde').checked;
  if (kunde) { sec.delete('check'); sec.delete('notiz'); sec.delete('team'); }
  await flushMappe(m);
  $('mprint').innerHTML = printMappe(m, sec, kunde);
  $('modal-pdf').classList.remove('on');
  const old = document.title; document.title = `Event-Mappe ${m.daten.kopf.name || ''} ${m.daten.kopf.datum || ''}${kunde ? ' (Kunde)' : ''}`.trim();
  document.body.classList.add('pr-mappe');
  const done = () => { document.body.classList.remove('pr-mappe'); document.title = old; removeEventListener('afterprint', done); };
  addEventListener('afterprint', done); setTimeout(() => { window.print(); setTimeout(done, 1500); }, 80);
});
function printMappe(m, sec, kunde) {
  const k = m.daten.kopf, L = m.daten.location || {}, M = m.daten.musik || {}, f = fin(m), A = ANLASS[k.anlass] || ANLASS.sonst;
  const row = (l, v) => v ? `<tr><td>${l}</td><td>${esc(v)}</td></tr>` : '';
  const R = ablaufCalc(m);
  let h = `<div class="mp"><div class="pbar"></div><table class="mpg"><thead><tr><td><div class="sp1"></div></td></tr></thead><tfoot><tr><td><div class="sp2"></div></td></tr></tfoot><tbody><tr><td>
    <header class="mph"><img src="img/wm-dark.webp" alt="Schallwerk Eventvision"><div><b>Event-Mappe${kunde ? '' : ' <span class="int">intern</span>'}</b><span>${esc(S.name)} · ${esc(S.tel)} · ${esc(S.email)}</span></div></header>
    <h1>${esc(k.name || '')}</h1><p class="sub">${esc(A.n)} · ${k.datum ? dWd(k.datum) : ''}${k.beginn ? ' · ' + k.beginn + (k.ende ? ' – ' + k.ende : '') + ' Uhr' : ''}${k.ort ? ' · ' + esc(k.ort) : ''}</p>`;
  if (sec.has('info')) h += `<section><h2>Allgemeine Informationen</h2><table class="kv">${row('Kunde', k.name)}${row('Telefon', k.tel)}${row('E-Mail', k.email)}${row('Anlass', A.n)}${row('Datum', dWd(k.datum))}${row('Uhrzeit', k.beginn ? k.beginn + (k.ende ? ' – ' + k.ende : '') + ' Uhr' : '')}${row('Location', k.ort)}${row('Gäste', k.gaeste ? 'ca. ' + k.gaeste : '')}${kunde ? '' : row('Vorbereitung', progress(m) + ' % erledigt')}</table></section>`;
  if (sec.has('ablauf') && R.length) h += `<section><h2>Ablaufplan</h2><table class="ab"><thead><tr><th>Zeit</th><th>Programmpunkt</th><th>Musik</th><th>Anmerkung</th></tr></thead><tbody>${R.map(({ it, s, e }) => `<tr><td class="t">${s !== null ? min2hm(s) + '–' + min2hm(e) : ''}</td><td><b>${esc(it.titel || TYP[it.typ])}</b><small>${TYP[it.typ] || ''}${!kunde && it.wer && personOf(m, it.wer) ? ' · 👤 ' + esc(personOf(m, it.wer).name) : ''}</small></td><td>${esc(it.song || '')}</td><td>${esc(it.notiz || '')}</td></tr>`).join('')}</tbody></table></section>`;
  if (sec.has('loc')) h += `<section><h2>Location &amp; Logistik</h2><table class="kv">${row('Location', L.name)}${row('Adresse', L.adresse)}${row('Ansprechpartner', [L.kontakt, L.tel, L.email].filter(Boolean).join(' · '))}${row('Aufbau ab', L.aufbauAb ? L.aufbauAb + ' Uhr' : '')}${row('Sperrstunde', L.sperrstunde ? L.sperrstunde + ' Uhr' : '')}${row('Zufahrt', L.zufahrt)}${row('Parken', L.parken)}${row('Ladezone', L.ladezone)}${row('Strom', [L.strom, L.stromWeg].filter(Boolean).join(' · '))}${row('Bühne / Fläche', L.buehne)}${row('Vorhandene Technik', L.technik)}${row('Besonderheiten', L.besonderheiten)}</table></section>`;
  if (sec.has('musik')) h += `<section><h2>Musik &amp; Wünsche</h2>${M.genres?.length ? `<p><b>Musikrichtungen:</b> ${M.genres.map(esc).join(', ')}</p>` : ''}
    <div class="two"><div><h3>Must-Play</h3><ul>${(M.must || []).map(s => `<li>${esc(s.titel || s.link)}</li>`).join('') || '<li>–</li>'}</ul></div><div><h3>No-Go</h3><ul>${(M.nogo || []).map(s => `<li>${esc(s.titel || s.link)}</li>`).join('') || '<li>–</li>'}</ul></div></div>
    ${(M.playlists || []).length ? `<h3>Playlists</h3><ul>${M.playlists.map(s => `<li>${esc(s.titel)}: ${esc(s.link)}</li>`).join('')}</ul>` : ''}
    ${M.moderation ? `<h3>Moderation</h3><p>${esc(M.moderation)}</p>` : ''}${M.wuensche ? `<h3>Allgemeine Wünsche</h3><p>${esc(M.wuensche)}</p>` : ''}</section>`;
  if (sec.has('fin') && f.basis) h += `<section><h2>Zahlungsübersicht</h2><table class="kv">${row('Gesamtpreis', fmt(f.total))}${row('Anzahlung (' + fmtQ(f.anzP) + ' %)', fmt(f.anz) + (f.anzDue ? ' · fällig bis ' + dShort(f.anzDue) : ''))}${row('Bereits bezahlt', fmt(f.paid))}${row('Restbetrag', fmt(f.offen) + (f.restDue ? ' · fällig bis ' + dShort(f.restDue) : ''))}${S.iban ? row('Bankverbindung', S.name + ' · IBAN ' + S.iban) : ''}${kunde ? '' : (m.daten.zahlungen || []).map(z => row('Zahlung ' + dShort(z.datum), fmt(z.betrag) + ' · ' + z.art)).join('')}</table></section>`;
  if (sec.has('team') && teamOf(m).length) h += `<section><h2>Team &amp; Zuständigkeiten</h2><table class="ab"><thead><tr><th>Person</th><th>Rolle</th><th>Telefon</th><th>Zeit</th><th>Programmpunkte</th></tr></thead><tbody>${teamOf(m).map(p => `<tr><td><b>${esc(p.name)}</b><small>${esc(p.status)}</small></td><td>${esc(p.rollen.join(', '))}</td><td>${esc(p.tel)}</td><td class="t">${esc(p.ankunft || '')}–${esc(p.ende || '')}</td><td>${aufgabenVon(m, p.id).map(x => min2hm(x.s) + ' ' + esc(x.it.titel)).join('<br>')}</td></tr>`).join('')}</tbody></table></section>`;
  if (sec.has('check') && (m.daten.check || []).length) { const C = m.daten.check; const ks = [...new Set(C.map(c => c.kat))];
    h += `<section><h2>Checkliste <small>${progress(m)} % erledigt</small></h2><div class="two">${ks.map(kk => `<div><h3>${esc(kk)}</h3><ul class="cl">${C.filter(c => c.kat === kk).map(c => `<li class="${c.done ? 'd' : ''}">${c.done ? '☑' : '☐'} ${esc(c.text)}${dueOf(m, c) ? ` <small>${dShort(dueOf(m, c))}</small>` : ''}</li>`).join('')}</ul></div>`).join('')}</div></section>`; }
  if (sec.has('notiz') && (m.daten.notizen || (m.daten.live?.notizen || []).length)) h += `<section><h2>Interne Notizen</h2><p>${esc(m.daten.notizen || '').replace(/\n/g, '<br>')}</p>${(m.daten.live?.notizen || []).map(n => `<p><small>${esc(n.t)}</small> ${esc(n.text)}</p>`).join('')}</section>`;
  h += `<footer>${esc(S.name)} · ${esc(S.strasse)}, ${esc(S.ort)} · ${esc(S.tel)} · ${esc(S.web)} · erstellt am ${dShort(today())}</footer></td></tr></tbody></table></div>`;
  return h;
}

// ---------- Absage an Kunden ----------
let absA = null;
const isMail = k => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test((k || '').trim());
function absText(a, grund) {
  const vn = vorname(a.name), an = ART_FORM[a.art] ? ANLASS[ART_FORM[a.art]].dat : 'eurem Event', wann = a.datum ? ` am ${dLong(a.datum)}` : '';
  const firma = /\b(GmbH|KG|OG|AG|e\.?\s?V\.?|Verein|Feuerwehr|FF|Musikverein|Union|Club|Firma|Gemeinde|Schule|Landjugend)\b/i.test(a.name || '');
  const hallo = firma ? `Hallo liebes Team von ${a.name},` : `Hallo ${vn || ''},`.replace(' ,', ',');
  const kern = {
    termin: `vielen Dank für eure Anfrage zu ${an}${wann}! Leider sind wir an diesem Tag bereits für eine andere Veranstaltung gebucht und können euch deshalb nicht zusagen.\n\nWir hätten euren Abend sehr gern begleitet. Falls sich euer Termin noch ändert, meldet euch jederzeit gerne wieder.`,
    weit: `vielen Dank für eure Anfrage zu ${an}${wann}! Leider liegt ${a.ort || 'die Location'} für uns zu weit entfernt, deshalb können wir euch für diesen Termin nicht zusagen.\n\nWir wünschen euch, dass ihr ein tolles Team in eurer Nähe findet.`,
    leistung: `vielen Dank für eure Anfrage zu ${an}${wann}! Leider bieten wir genau diese Leistung nicht an und können euch deshalb nicht weiterhelfen.\n\nWenn ihr in Zukunft DJ, Sound oder Licht braucht, sind wir gern für euch da.`,
    kurz: `vielen Dank für eure Anfrage zu ${an}${wann}! Leider ist der Termin für uns zu kurzfristig, um eure Feier so vorzubereiten, wie sie es verdient – deshalb müssen wir diesmal absagen.\n\nFür eure nächste Feier sind wir gern wieder für euch da.`,
    sonst: `vielen Dank für eure Anfrage zu ${an}${wann}! Leider können wir euch diesmal nicht zusagen.`
  }[grund] || '';
  return `${hallo}\n\n${kern}\n\nAlles Gute und liebe Grüße\n${S.ap}\n${S.name}\n${S.tel}${S.web ? '\n' + S.web : ''}`;
}
function openAbsage(a, grund) {
  absA = a; const k = (a.kontakt || '').trim();
  $('abs-grund').value = grund || (clash(a).length ? 'termin' : 'termin');
  $('abs-betreff').value = a.datum ? `Eure Anfrage für den ${dShort(a.datum)}` : 'Eure Anfrage bei ' + S.name;
  $('abs-text').value = absText(a, $('abs-grund').value);
  const telOk = k.replace(/\D/g, '').length >= 6;
  $('abs-an').textContent = `An: ${a.name} · ${k}` + (isMail(k) ? '' : telOk ? ' (keine E-Mail – Absage per WhatsApp)' : ' ⚠ keine gültige E-Mail oder Telefonnummer – bitte zuerst den Kontakt ändern');
  $('abs-go').textContent = isMail(k) ? 'Absage per E-Mail senden' : telOk ? 'Absage per WhatsApp öffnen' : 'Ohne Nachricht absagen';
  $('abs-info').textContent = ''; $('abs-acts').hidden = false; $('abs-acts2').hidden = true; $('abs-del').checked = true;
  $('modal-abs').classList.add('on');
}
$('abs-grund').onchange = () => { if (absA) $('abs-text').value = absText(absA, $('abs-grund').value); };
function absFallback() {
  const a = absA, k = (a.kontakt || '').trim(), t = $('abs-text').value;
  if (isMail(k)) location.href = `mailto:${encodeURIComponent(k)}?subject=${encodeURIComponent($('abs-betreff').value)}&body=${encodeURIComponent(t)}`;
  else window.open(`https://wa.me/${k.replace(/[^\d+]/g, '').replace(/^\+/, '').replace(/^0/, '43')}?text=${encodeURIComponent(t)}`, '_blank');
  $('abs-acts').hidden = true; $('abs-acts2').hidden = false;
}
$('abs-go').onclick = async () => {
  const a = absA; if (!a) return; const k = (a.kontakt || '').trim();
  if (!$('abs-text').value.trim()) return toast('Bitte eine Nachricht schreiben');
  if (!isMail(k) && k.replace(/\D/g, '').length < 6) { if (!confirm('Es gibt keine gültige E-Mail oder Telefonnummer. Trotzdem ohne Nachricht absagen?')) return; return absFinish(false); }
  if (!isMail(k)) { $('abs-info').textContent = 'WhatsApp öffnet sich mit der fertigen Nachricht. Abschicken, dann hier bestätigen.'; return absFallback(); }
  $('abs-go').disabled = true; $('abs-go').textContent = 'Wird gesendet …';
  let res = null, err = null;
  try { res = await sb.functions.invoke('absage-mail', { body: { anfrage_id: a.id, betreff: $('abs-betreff').value, text: $('abs-text').value } }); err = res.error; } catch (e) { err = e; }
  $('abs-go').disabled = false; $('abs-go').textContent = 'Absage per E-Mail senden';
  if (!err && res?.data?.ok) { toast('Absage an ' + k + ' verschickt ✓'); await absFinish(true); return; }
  let msg = ''; try { msg = (await err?.context?.json?.())?.error || ''; } catch (e) {}
  $('abs-info').textContent = (msg ? 'Automatischer Versand ging nicht (' + msg + '). ' : 'Automatischer Versand ist noch nicht eingerichtet. ') + 'Die Mail öffnet sich jetzt in eurem Mailprogramm – abschicken und dann hier bestätigen.';
  absFallback();
};
$('abs-again').onclick = absFallback;
$('abs-done').onclick = () => absFinish(false);
async function absFinish(auto) {
  const a = absA; if (!a) return;
  const del = $('abs-del').checked;
  const notiz = (a.notiz ? a.notiz + '\n' : '') + `Absage ${auto ? 'automatisch per E-Mail' : 'verschickt'} am ${dShort(today())}: ${$('abs-grund').selectedOptions[0].textContent}`;
  const m = MAP.find(x => x.anfrage_id === a.id);
  if (m) { m.daten.storniert = true; m.daten.notizen = (m.daten.notizen ? m.daten.notizen + '\n' : '') + 'Kunde abgesagt am ' + dShort(today()); saveMappe(m, true); await flushMappe(m); }
  if (del) {
    const weg = DOCS.filter(d => d.anfrage_id === a.id && d.typ === 'angebot' && !['angenommen', 'bezahlt'].includes(d.status));
    for (const d of weg) { await sb.from('dokumente').delete().eq('id', d.id); }
    DOCS = DOCS.filter(d => !weg.includes(d)); if (doc && weg.includes(doc)) doc = null;
    const { error } = await sb.from('anfragen').delete().eq('id', a.id);
    if (error) { toast('Löschen ging nicht: ' + error.message); return; }
    ANF = ANF.filter(x => x.id !== a.id); if (m) m.anfrage_id = null;
    toast(`Anfrage von ${a.name} gelöscht${weg.length ? ' (+ ' + weg.length + ' Angebot' + (weg.length > 1 ? 'e' : '') + ')' : ''}`);
  } else {
    await sb.from('anfragen').update({ notiz }).eq('id', a.id); a.notiz = notiz;
    await setAnfStatus(a.id, 'absage');
    DOCS.filter(d => d.anfrage_id === a.id && d.typ === 'angebot' && d.status === 'offen').forEach(d => { d.status = 'abgelehnt'; saveDocRow(d); });
    toast('Als „Absage“ markiert');
  }
  $('modal-abs').classList.remove('on'); absA = null;
  $('cnt-neu').textContent = ANF.filter(x => x.status === 'neu').length || '';
  curAnf = del ? null : curAnf; renderAnfList(); if (view === 'anfragen') { renderAnf(del ? null : ANF.find(x => x.id === curAnf)); if (del) document.querySelector('.split').classList.remove('show'); }
  if (view === 'dash') renderDash();
}

// ---------- Crew in den Einstellungen ----------
let crewT;
$('crewl').addEventListener('input', e => { const row = e.target.closest('.crow'), f = e.target.dataset.c; if (!row || !f) return;
  const c = S.crew.find(x => x.id === row.dataset.c); c[f] = f === 'rollen' ? e.target.value.split(',').map(x => x.trim()).filter(Boolean) : e.target.value;
  if (f === 'name') row.querySelector('.av').textContent = initials(c.name);
  $('setst').textContent = 'Speichert …'; clearTimeout(crewT); crewT = setTimeout(async () => { const er = await saveSettings(); $('setst').textContent = er ? '⚠ ' + er.message : 'Gespeichert ✓'; }, 700); });
$('crewl').addEventListener('click', async e => { const d = e.target.closest('[data-cdel]'); if (!d) return; const id = d.closest('.crow').dataset.c, c = S.crew.find(x => x.id === id);
  if (!confirm(`${c.name || 'Person'} aus der Crew-Liste entfernen? (Bereits geplante Events bleiben unverändert.)`)) return; S.crew = S.crew.filter(x => x.id !== id); await saveSettings(); renderCrew(); });
$('crew-add').onclick = async () => { S.crew.push({ id: uid(), name: '', tel: '', rollen: ['Aushilfe'] }); renderCrew(); const ins = $('crewl').querySelectorAll('input[data-c="name"]'); ins[ins.length - 1].focus(); };
// ---------- Einstellungen inkl. Vorlagen speichern ----------
async function saveSettings() {
  const d = {}; Object.keys(DEF_S).filter(k => !['nextA', 'nextR'].includes(k)).forEach(k => { d[k] = S[k]; });
  d.vorlagen = vorlagen();
  if (Array.isArray(S.crew)) d.crew = S.crew;
  const { error } = await sb.from('einstellungen').update({ daten: d }).eq('id', 1);
  if (error) toast('Einstellungen nicht gespeichert: ' + error.message);
  return error;
}

// ================= Login =================
const lgErr = t => { $('lg-err').textContent = t || ''; };
function showLogin(mode) {
  $('shell').hidden = true; $('login').hidden = false;
  $('lg-normal').hidden = mode === 'new'; $('lg-new').hidden = mode !== 'new';
  $('lgtxt').textContent = mode === 'new' ? 'Lege ein neues Passwort fest.' : 'Nur für Flo & Chrisi.';
}
$('lgform').addEventListener('submit', async e => {
  e.preventDefault(); lgErr(''); $('lg-btn').disabled = true; $('lg-btn').textContent = 'Anmelden …';
  const { error } = await sb.auth.signInWithPassword({ email: $('lg-mail').value.trim(), password: $('lg-pw').value });
  $('lg-btn').disabled = false; $('lg-btn').textContent = 'Anmelden';
  if (error) lgErr(/invalid/i.test(error.message) ? 'E-Mail oder Passwort falsch.' : error.message);
});
$('lg-forgot').addEventListener('click', async e => {
  e.preventDefault(); const m = $('lg-mail').value.trim();
  if (!m) { lgErr('Bitte zuerst die E-Mail-Adresse eintragen.'); return; }
  const { error } = await sb.auth.resetPasswordForEmail(m, { redirectTo: location.origin + location.pathname });
  lgErr(error ? error.message : ''); if (!error) toast('Link zum Zurücksetzen wurde geschickt');
});
$('lg-set').addEventListener('click', async () => {
  const pw = $('lg-pw2').value; if (pw.length < 10) { lgErr('Mindestens 10 Zeichen.'); return; }
  const { error } = await sb.auth.updateUser({ password: pw });
  if (error) { lgErr(error.message); return; }
  toast('Passwort gespeichert'); start();
});
$('logout').addEventListener('click', async () => { await flush(); await flushAllMappen(); await sb.auth.signOut(); location.reload(); });

let started = false, poll;
async function start() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { showLogin(); return; }
  // Admin-Check: Nur freigeschaltete E-Mails sehen etwas
  const { data: adm, error: aerr } = await sb.from('admins').select('email');
  if (aerr || !adm || !adm.length) { await sb.auth.signOut(); showLogin(); lgErr('Diese E-Mail ist nicht freigeschaltet.'); return; }
  $('login').hidden = true; $('shell').hidden = false;
  $('who').textContent = session.user.email;
  if (started) return; started = true;
  const [st, ds] = await Promise.all([sb.from('einstellungen').select('*').eq('id', 1).maybeSingle(), sb.from('dokumente').select('daten').order('updated_at', { ascending: false })]);
  if (st.data) { S = Object.assign({}, DEF_S, st.data.daten || {}); NEXT = { a: st.data.next_a, r: st.data.next_r }; }
  DOCS = (ds.data || []).map(r => r.daten);
  $('cnt').textContent = '(' + DOCS.length + ')';
  doc = DOCS[0] || null;
  await loadAnf();
  await loadMappen();
  await ensureMappen();
  const h = (location.hash || '').slice(1);
  go(['dash', 'anfragen', 'events', 'angebote', 'kalender', 'einst'].includes(h) ? h : 'dash');
  clearInterval(poll); poll = setInterval(async () => { if (document.hidden || liveM) return; if (view === 'anfragen' || view === 'dash') { await loadAnf(); if (view === 'dash') renderDash(); } }, 60000);
  document.addEventListener('visibilitychange', async () => { if (!document.hidden && !liveM) { await loadAnf(); if (view === 'dash') renderDash(); } });
}
sb.auth.onAuthStateChange((ev) => {
  // keine Supabase-Aufrufe direkt im Callback (Deadlock-Gefahr) – daher setTimeout
  if (ev === 'PASSWORD_RECOVERY') setTimeout(() => showLogin('new'), 0);
  else if (ev === 'SIGNED_IN' && !started && $('lg-new').hidden) setTimeout(start, 0);
});
if (document.fonts) document.fonts.ready.then(() => fit());
start();

})();
