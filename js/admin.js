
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
  return { sub, rab, after, net, tax, gross, anz, rest: r2(gross - anz), paid, open: r2(gross - paid) };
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
  r.datum = today(); r.ziel = 14; r.bezahlt = calc(src).anz || ''; r.status = 'offen';
  r.bed = BED_R; r.schluss = SCHLUSS_R; r.intro = null; r.created = Date.now();
  doc = r; save(); showDoc();
  toast('Rechnung ' + r.nr + ' erstellt');
}
$('b-conv').addEventListener('click', () => doc && toRechnung(false));
$('b-new').addEventListener('click', async () => {
  await flush();
  try { doc = await newDoc(); } catch (e) { toast('Fehler: ' + e.message); return; }
  save(); $('imp').value = ''; $('imp-res').innerHTML = ''; showDoc(); toast('Neues Angebot ' + doc.nr);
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
  DOCS = DOCS.filter(d => d.id !== doc.id); dirty = false; doc = DOCS[0] || null;
  $('cnt').textContent = '(' + DOCS.length + ')'; showDoc(); toast('Gelöscht');
});
// Status des Angebots → Anfrage mitziehen
document.getElementById('form').addEventListener('change', e => {
  if (e.target.dataset.k === 'status' && doc && doc.anfrage_id) {
    const m = { angenommen: 'zusage', abgelehnt: 'absage', bezahlt: 'erledigt' }[doc.status];
    if (m) setAnfStatus(doc.anfrage_id, m);
  }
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
$('b-list').addEventListener('click', () => { renderList(); $('drawer').classList.add('on'); $('q').focus(); });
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
let view = 'anfragen';
function go(v) {
  view = v;
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  document.querySelectorAll('.view').forEach(s => { s.hidden = s.id !== 'v-' + v; });
  if (v === 'angebote') { showDoc(); requestAnimationFrame(fit); }
  if (v === 'kalender') renderKal();
  if (v === 'einst') bindSettings();
  try { history.replaceState(null, '', '#' + v); } catch (e) {}
}
document.querySelectorAll('#tabs button').forEach(b => b.addEventListener('click', () => go(b.dataset.v)));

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
  return [...ANF.filter(x => x.id !== a.id && x.datum === a.datum && x.status === 'zusage').map(x => x.name),
          ...DOCS.filter(d => d.event.datum === a.datum && d.anfrage_id !== a.id && ['angenommen', 'bezahlt'].includes(d.status)).map(d => d.kunde.name)];
}
function renderAnf(a) {
  if (!a) { $('adetail').innerHTML = '<div class="empty">Anfrage links auswählen.</div>'; return; }
  const k = a.kontakt || '', mail = k.includes('@') ? k : '', tel = mail ? '' : k.replace(/[^\d+]/g, '');
  const wa = tel ? 'https://wa.me/' + tel.replace(/^\+/, '').replace(/^0/, '43') : '';
  const docsA = DOCS.filter(d => d.anfrage_id === a.id);
  const cl = clash(a);
  const tage = a.datum ? Math.round((pd(a.datum) - pd(today())) / 864e5) : null;
  $('adetail').innerHTML = `
    <button class="b sm back" id="a-back">‹ Zurück</button>
    <div class="dh"><div><h2>${esc(a.name)}</h2><div class="sub">Eingegangen ${new Date(a.created_at).toLocaleString('de-AT', { dateStyle: 'medium', timeStyle: 'short' })} · ${ago(a.created_at)}</div></div>
      ${a.richtpreis ? `<div style="text-align:right"><div class="hint" style="margin:0">Richtpreis</div><div class="big">ca. ${fmt(a.richtpreis).replace(',00', '')}</div></div>` : ''}</div>
    <div class="acts">
      ${docsA.length ? docsA.map(d => `<button class="b" data-doc="${d.id}">${d.typ === 'rechnung' ? 'Rechnung' : 'Angebot'} ${esc(d.nr)} öffnen</button>`).join('') : ''}
      <button class="b main" id="a-ang">${docsA.length ? 'Neues Angebot' : 'Angebot erstellen'} →</button>
      ${mail ? `<a class="b" href="mailto:${esc(mail)}">E-Mail</a>` : ''}
      ${tel ? `<a class="b" href="tel:${esc(tel)}">Anrufen</a><a class="b" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a>` : ''}
    </div>
    ${cl.length ? `<div class="box warnbox"><small>Achtung – Termin schon vergeben</small>Am ${dLong(a.datum)} habt ihr schon eine Zusage: ${esc(cl.join(', '))}</div>` : ''}
    <div class="facts">
      <div><small>Kontakt</small><b>${esc(k)}</b></div>
      <div><small>Anlass</small><b>${esc(a.art || '–')}</b></div>
      <div><small>Datum</small><b>${a.datum ? dWd(a.datum) : '–'}</b>${tage !== null ? `<span class="hint">${tage < 0 ? 'schon vorbei' : tage === 0 ? 'heute' : 'in ' + tage + ' Tagen'}</span>` : ''}</div>
      <div><small>Ort</small><b>${esc(a.ort || '–')}</b></div>
      <div><small>Gäste</small><b>${a.gaeste ?? '–'}</b></div>
    </div>
    ${a.preisrechner ? `<div class="box"><small>Auswahl im Preisrechner</small>${esc(a.preisrechner.replace(/^Preisrechner: /, ''))}</div>` : ''}
    ${a.nachricht ? `<div class="box" style="border-color:var(--line);background:var(--bg3)"><small>Nachricht</small>${esc(a.nachricht).replace(/\n/g, '<br>')}</div>` : ''}
    <div class="g2">
      <label class="f">Status<select id="a-st">${Object.entries(STAT).map(([v, n]) => `<option value="${v}"${v === a.status ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <span></span>
    </div>
    <label class="f">Eure Notizen (sieht nur ihr)<textarea id="a-notiz" rows="5" placeholder="z. B. angerufen am …, will noch Bodennebel, Location hat nur 1 Steckdose …">${esc(a.notiz || '')}</textarea></label>
    <p class="hint" id="a-sv"></p>
    <button class="b danger sm" id="a-del" style="margin-top:20px">Anfrage löschen</button>`;
  $('a-back').onclick = () => { document.querySelector('.split').classList.remove('show'); };
  $('a-st').onchange = e => setAnfStatus(a.id, e.target.value);
  let nt; $('a-notiz').oninput = e => { clearTimeout(nt); $('a-sv').textContent = 'Speichert …'; nt = setTimeout(async () => {
    const { error } = await sb.from('anfragen').update({ notiz: e.target.value }).eq('id', a.id);
    a.notiz = e.target.value; $('a-sv').textContent = error ? '⚠ ' + error.message : 'Notiz gespeichert ✓'; }, 700); };
  $('a-ang').onclick = () => angebotAus(a);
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
  renderAnfList(); if (curAnf === id && view === 'anfragen') renderAnf(a);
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
  const E = [];
  const seen = new Set();
  DOCS.forEach(d => { if (!d.event.datum || d.status === 'abgelehnt') return;
    const c = ['angenommen', 'bezahlt'].includes(d.status) ? 'z' : 'a';
    if (d.anfrage_id) seen.add(d.anfrage_id);
    E.push({ d: d.event.datum, c, t: (d.kunde.name || d.nr) + (c === 'a' ? ' (Angebot)' : ''), open: () => { doc = d; go('angebote'); } }); });
  ANF.forEach(a => { if (!a.datum || seen.has(a.id) || ['absage', 'erledigt'].includes(a.status)) return;
    E.push({ d: a.datum, c: a.status === 'zusage' ? 'z' : a.status === 'angebot' ? 'a' : 'n', t: a.name, open: () => { curAnf = a.id; go('anfragen'); renderAnfList(); renderAnf(a); document.querySelector('.split').classList.add('show'); } }); });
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
function bindSettings() {
  document.querySelectorAll('[data-s]').forEach(el => { el.value = S[el.dataset.s] ?? ''; });
  $('nrinfo').textContent = `Nächste Nummern: Angebot ${nrA(NEXT.a)} · Rechnung ${nrR(NEXT.r)}`;
}
let setT;
$('v-einst').addEventListener('input', e => {
  const el = e.target; if (!el.dataset.s) return;
  S[el.dataset.s] = el.value; $('setst').textContent = 'Speichert …';
  clearTimeout(setT); setT = setTimeout(async () => {
    const d = {}; Object.keys(DEF_S).filter(k => !['nextA', 'nextR'].includes(k)).forEach(k => { d[k] = S[k]; });
    const { error } = await sb.from('einstellungen').update({ daten: d }).eq('id', 1);
    $('setst').textContent = error ? '⚠ ' + error.message : 'Gespeichert ✓';
  }, 700);
});
$('b-exp').addEventListener('click', async () => {
  const [a, d, s] = await Promise.all([sb.from('anfragen').select('*'), sb.from('dokumente').select('*'), sb.from('einstellungen').select('*')]);
  const blob = new Blob([JSON.stringify({ v: 2, exportiert: new Date().toISOString(), anfragen: a.data, dokumente: d.data, einstellungen: s.data }, null, 1)], { type: 'application/json' });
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
$('logout').addEventListener('click', async () => { await flush(); await sb.auth.signOut(); location.reload(); });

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
  const h = (location.hash || '').slice(1);
  go(['anfragen', 'angebote', 'kalender', 'einst'].includes(h) ? h : 'anfragen');
  clearInterval(poll); poll = setInterval(() => { if (!document.hidden && view === 'anfragen') loadAnf(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loadAnf(); });
}
sb.auth.onAuthStateChange((ev) => {
  // keine Supabase-Aufrufe direkt im Callback (Deadlock-Gefahr) – daher setTimeout
  if (ev === 'PASSWORD_RECOVERY') setTimeout(() => showLogin('new'), 0);
  else if (ev === 'SIGNED_IN' && !started && $('lg-new').hidden) setTimeout(start, 0);
});
if (document.fonts) document.fonts.ready.then(() => fit());
start();

})();
