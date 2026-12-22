// =====================================================================
//  Kétlépcsős jóváhagyás – minden mentés (push) után lefut a GitHubon
// ---------------------------------------------------------------------
//  - Szerkesztő jóváhagyja a cikket (approved: true)
//  - Ha a szerkesztő "ellenőrzés nélkül publikálhat", a cikk azonnal kimegy,
//    különben "főszerkesztőre vár", amíg a főszerkesztő is jóvá nem hagyja.
//  - Főszerkesztői jóváhagyást csak főszerkesztő adhat (máskor visszaállítjuk).
//  - A szerkesztők listáját (szerkesztok.yml) csak főszerkesztő módosíthatja.
//  - Ha egy ellenőrzött (nem megbízható) szerkesztő egy már jóváhagyott cikk
//    szövegét módosítja, a cikk újra főszerkesztői jóváhagyásra kerül.
//  - Rögzíti: ki szerkesztette utoljára, ki hagyta jóvá – időponttal együtt.
//  - Késleltetett megjelenés: ha egyszerre több cikk kap jóváhagyást, egymás után,
//    óránként kerülnek ki (sorban állás). Az „azonnal” kapcsolóval egy fontos hír
//    a sort megelőzve, rögtön megjelenik.
// =====================================================================
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import YAML from 'yaml';

const BEFORE = process.env.BEFORE || '';
const AFTER = process.env.AFTER || 'HEAD';
const DIR = 'src/content/hirek';
const EDITORS_FILE = 'szerkesztok.yml';
const ZERO = /^0+$/;

const sh = (cmd) => execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
const tryShow = (rev, file) => { try { return sh(`git show ${rev}:${file}`); } catch { return null; } };

function parseMd(text) {
  if (!text) return null;
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return null;
  return { data: YAML.parse(m[1]) || {}, body: m[2] };
}
function writeMd(file, data, body) {
  writeFileSync(file, `---\n${YAML.stringify(data, { lineWidth: 0 }).trimEnd()}\n---\n${body}`);
}

function loadEditors(text) {
  const list = (text && YAML.parse(text)?.szerkesztok) || [];
  const map = new Map();
  // A commit szerzője a GitHub-felhasználónév, vagy ha a profilban meg van adva, a teljes név –
  // ezért mindkettővel (és az opcionális githubNev mezővel) azonosítunk.
  for (const e of list) {
    if (!e?.github) continue;
    for (const k of [e.github, e.nev, e.githubNev]) if (k) map.set(String(k).trim().toLowerCase(), e);
  }
  return map;
}

const FOCIM_MS = 6 * 60 * 60 * 1000; // a ⭐ Főcím legfeljebb ennyi ideig áll a címlap tetején (6 óra)
const GAP_MS = 60 * 60 * 1000; // két cikk megjelenése között legalább ennyi idő telik el (1 óra)
const NOW = Date.now();
const STATUS = { draft: '⏳ tervezet', waiting: '👀 főszerkesztőre vár', live: '✅ megjelent', queued: '🕒 időzítve' };
const statusOf = (d) => {
  if (!d.approved) return STATUS.draft;
  if (!d.chiefApproved) return STATUS.waiting;
  const at = d.publishedAt ? new Date(d.publishedAt).getTime() : 0;
  return at > NOW ? `${STATUS.queued} – megjelenik: ${hhmm(at)}` : STATUS.live;
};
const hhmm = (t) => new Intl.DateTimeFormat('hu-HU', { timeZone: 'Europe/Budapest', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(t));

// --- Mely fájlok változtak, és ki módosította őket utoljára? -----------------
const hasBefore = BEFORE && !ZERO.test(BEFORE) && tryShow(BEFORE, 'package.json') !== null;
const range = hasBefore ? `${BEFORE}..${AFTER}` : `${AFTER}~1..${AFTER}`;
const lastAuthor = new Map(); // fájl -> GitHub-felhasználónév (commit szerzője)
const lastTime = new Map();   // fájl -> a módosítás (commit) időpontja
try {
  const log = sh(`git log --reverse --format=@@%an@@%aI --name-only ${range}`);
  let author = '', time = '';
  for (const line of log.split('\n')) {
    if (line.startsWith('@@')) [, author, time] = line.split('@@').map((x) => x.trim());
    // A rendszer saját („Jóváhagyási állapotok frissítése”) commitjait nem számítjuk szerkesztésnek
    else if (line.trim() && author !== 'github-actions') { lastAuthor.set(line.trim(), author); lastTime.set(line.trim(), time); }
  }
} catch { /* első futás */ }

const baseRev = hasBefore ? BEFORE : `${AFTER}~1`;
let changedSomething = false;

// --- 1. Szerkesztők listája: csak főszerkesztő módosíthatja -------------------
const prevEditorsText = tryShow(baseRev, EDITORS_FILE);
const prevEditors = loadEditors(prevEditorsText);
let editors = loadEditors(existsSync(EDITORS_FILE) ? readFileSync(EDITORS_FILE, 'utf8') : '');
if (lastAuthor.has(EDITORS_FILE) && prevEditorsText !== null) {
  const who = (lastAuthor.get(EDITORS_FILE) || '').toLowerCase();
  const role = prevEditors.get(who)?.szerep;
  if (role !== 'foszerkeszto') {
    console.log(`A szerkesztők listáját nem főszerkesztő (${who}) módosította – visszaállítva.`);
    writeFileSync(EDITORS_FILE, prevEditorsText.endsWith('\n') ? prevEditorsText : prevEditorsText + '\n');
    editors = prevEditors;
    changedSomething = true;
  }
}
const nameOf = (login) => editors.get(login)?.nev || login;
// Időbélyegző a név mögé, budapesti idő szerint – pl. „Weszprémy Gábor · 2026. 11. 09. 09:24”
const stamp = (who, iso) => {
  const t = new Date(iso || Date.now());
  const s = new Intl.DateTimeFormat('hu-HU', { timeZone: 'Europe/Budapest', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).format(t);
  return `${who} · ${s}`;
};

// --- 1/b. Fix oldalak (Rólunk, Impresszum): csak főszerkesztő vagy a hírgyűjtő (kérésre) módosíthatja ---
for (const [file, who] of lastAuthor) {
  if (!file.startsWith('src/content/oldalak/')) continue;
  const isBot = who === 'Claude';
  if (isBot || editors.get(who.toLowerCase())?.szerep === 'foszerkeszto') continue;
  const prevText = tryShow(baseRev, file);
  if (prevText !== null) {
    console.log(`${file}: nem főszerkesztő (${who}) módosította – visszaállítva.`);
    writeFileSync(file, prevText.endsWith('\n') ? prevText : prevText + '\n');
    changedSomething = true;
  }
}

// --- 1/c. Üzenetek (cikkenkénti egyeztetés és üzenőfal): a név és az időpont kitöltése ---
const timeStr = (iso) => new Intl.DateTimeFormat('hu-HU', { timeZone: 'Europe/Budapest', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(iso || Date.now()));
/** Az új (még névtelen) üzenetekre ráírja, ki és mikor írta; az üres üzeneteket törli. Igaz, ha változott. */
function stampMessages(list, loginRaw, when) {
  if (!Array.isArray(list)) return false;
  const login = String(loginRaw || '').toLowerCase();
  const isBot = loginRaw === 'Claude' || /\[bot\]$/.test(loginRaw || '') || login === 'github-actions';
  let changed = false;
  for (let i = list.length - 1; i >= 0; i--) {
    const m = list[i] || {};
    if (!String(m.uzenet || '').trim()) { list.splice(i, 1); changed = true; continue; }
    if (!m.szerzo && loginRaw) {
      m.szerzo = isBot ? 'Hírgyűjtő (nyelvi modell)' : nameOf(login);
      m.ido = timeStr(when);
      list[i] = m; changed = true;
    }
  }
  return changed;
}
const BOARD = 'src/data/uzenofal.yml';
if (lastAuthor.has(BOARD) && existsSync(BOARD)) {
  const doc = YAML.parse(readFileSync(BOARD, 'utf8')) || {};
  if (stampMessages(doc.uzenetek, lastAuthor.get(BOARD), lastTime.get(BOARD))) {
    writeFileSync(BOARD, YAML.stringify(doc, { lineWidth: 0 }));
    changedSomething = true;
    console.log('Üzenőfal: új üzenet(ek) aláírva');
  }
}

// --- 2. Cikkek -----------------------------------------------------------------
const items = []; // az újonnan megjelenő cikkek sorba állításához előbb mindent feldolgozunk
for (const f of readdirSync(DIR).filter((x) => x.endsWith('.md'))) {
  const file = `${DIR}/${f}`;
  const cur = parseMd(readFileSync(file, 'utf8'));
  if (!cur) continue;
  const d = cur.data;
  const before = JSON.stringify(d);

  // Régi cikkek átállítása az új mezőkre
  if (d.approved === undefined) d.approved = !!d.published;
  if (d.chiefApproved === undefined) d.chiefApproved = !!d.published;

  if (lastAuthor.has(file)) {
    const loginRaw = lastAuthor.get(file) || '';
    const login = loginRaw.toLowerCase();
    const isBot = loginRaw === 'Claude' || /\[bot\]$/.test(loginRaw) || login === 'github-actions';
    const ed = editors.get(login);
    const isChief = !isBot && ed?.szerep === 'foszerkeszto';
    const trusted = !isBot && (isChief || ed?.ellenorzesNelkul === true);
    const when = lastTime.get(file);
    const prev = parseMd(tryShow(baseRev, file));
    const p = prev?.data || {};
    const pApproved = p.approved ?? !!p.published;
    const pChief = p.chiefApproved ?? !!p.published;

    // Utolsó szerkesztő
    stampMessages(d.egyeztetes, loginRaw, when);
    d.lastEditedBy = stamp(isBot ? 'Hírgyűjtő (nyelvi modell)' : nameOf(login), when);

    // Jóváhagyást a hírgyűjtő vagy listán kívüli felhasználó nem adhat
    if ((isBot || !ed) && d.approved && !pApproved) { d.approved = false; console.log(`${f}: jóváhagyás visszavonva (${loginRaw} nem szerkesztő)`); }
    // Főszerkesztői jóváhagyást csak főszerkesztő adhat
    if (d.chiefApproved && !pChief && !isChief && !(trusted && d.approved)) {
      d.chiefApproved = false; console.log(`${f}: főszerkesztői jóváhagyás visszavonva (${loginRaw})`);
    }

    // Szerkesztői jóváhagyás most történt
    if (d.approved && !pApproved) {
      d.approvedBy = stamp(nameOf(login), when);
      if (trusted) {
        d.chiefApproved = true;
        d.chiefApprovedBy = stamp(isChief ? nameOf(login) : 'automatikus', when);
      }
    }
    // Főszerkesztő most hagyta jóvá
    if (d.chiefApproved && !pChief && isChief) {
      d.chiefApprovedBy = stamp(nameOf(login), when);
      if (!d.approved) { d.approved = true; d.approvedBy = d.approvedBy || stamp(nameOf(login), when); }
    }
    // Ellenőrzött szerkesztő módosította egy már jóváhagyott cikk szövegét -> újra ellenőrzés
    if (prev && pChief && d.chiefApproved && !trusted && !isBot && ed) {
      // (a szöveg végi üres sorok nem számítanak – a korábbi változat beolvasásakor levágódnak)
      const contentChanged = prev.body.trim() !== cur.body.trim() || p.title !== d.title || p.description !== d.description;
      if (contentChanged) { d.chiefApproved = false; d.chiefApprovedBy = ''; console.log(`${f}: módosult, újra főszerkesztőre vár`); }
    }
    // Visszavonások
    if (!d.approved) { d.chiefApproved = false; d.approvedBy = ''; d.chiefApprovedBy = ''; }
    if (!d.chiefApproved) d.chiefApprovedBy = '';
  }

  d.published = !!(d.approved && d.chiefApproved);
  if (!d.published && 'publishedAt' in d) delete d.publishedAt;
  if (!d.published && d.azonnal) d.azonnal = false; // a kapcsoló visszaáll, ha a cikk visszakerül tervezetbe
  // A mentés (commit) időpontja – így két egyszerre futó feldolgozás ugyanazt az eredményt adja
  const when = new Date(lastAuthor.has(file) ? (lastTime.get(file) || NOW) : d.date).getTime();
  // Már időzített cikknél utólag bekapcsolták az „azonnal” kapcsolót -> most rögtön kimegy
  if (d.published && d.publishedAt && d.azonnal && lastAuthor.has(file) && new Date(d.publishedAt).getTime() > when) {
    d.publishedAt = new Date(when).toISOString();
  }
  // ⭐ Főcím: legfeljebb 6 óráig áll a címlap tetején (a bekapcsolástól, de legkorábban a megjelenéstől számítva)
  if (d.focim) {
    if (!d.focimKezdete) d.focimKezdete = new Date(lastAuthor.has(file) ? (lastTime.get(file) || NOW) : NOW).toISOString();
    const start = Math.max(new Date(d.focimKezdete).getTime(), d.publishedAt ? new Date(d.publishedAt).getTime() : 0);
    if (start + FOCIM_MS <= NOW) { d.focim = false; delete d.focimKezdete; console.log(`${f}: a főcím-kiemelés lejárt`); }
  } else if ('focimKezdete' in d) delete d.focimKezdete;
  items.push({ f, file, d, body: cur.body, before, when });
}

// --- 3. Sorba állítás: az újonnan jóváhagyott cikkek óránként egymás után jelennek meg ---
const queued = () => items.filter((x) => x.d.published && x.d.publishedAt && !x.d.azonnal)
  .map((x) => new Date(x.d.publishedAt).getTime());
const fresh = items.filter((x) => x.d.published && !x.d.publishedAt)
  .sort((a, b) => a.when - b.when || a.f.localeCompare(b.f));
for (const x of fresh) {
  if (x.d.azonnal) { x.d.publishedAt = new Date(x.when).toISOString(); continue; }
  // a legkésőbbi (már megjelent vagy sorban álló) cikk után legalább 1 órával
  const last = Math.max(0, ...queued());
  x.d.publishedAt = new Date(Math.max(x.when, last + GAP_MS)).toISOString();
}

// --- 4. Megjegyzések jelzése: 💬 a cikklistában, és összesítő az Üzenőfalon ---
const notes = [];
for (const { f, d } of items) {
  const list = Array.isArray(d.egyeztetes) ? d.egyeztetes.filter((m) => m && String(m.uzenet || '').trim()) : [];
  // 📞 = megkeresésre javasolt (még nem kerestük meg), ✉️ = megkerestük, válaszra várunk
  const jel = [];
  if (list.length) jel.push(`💬 ${list.length}`);
  const mk = String(d.megkeresendo || '').trim();
  const ma = String(d.megkeresesAllapot || '');
  if (mk && (!ma || ma.startsWith('📞'))) jel.push('📞');
  else if (ma.startsWith('✉️')) jel.push('✉️');
  if (jel.length) d.jelzes = jel.join(' '); else delete d.jelzes;
  for (const m of list) notes.push({ slug: f.replace(/\.md$/, ''), title: d.title || f, ...m });
}
if (existsSync(BOARD)) {
  // a legfrissebb 20 cikk-megjegyzés, a legújabb felül (az időpont szövege időrendben rendezhető)
  notes.sort((a, b) => String(b.ido || '').localeCompare(String(a.ido || '')));
  const md = notes.slice(0, 20).map((n) =>
    `**[${String(n.title).replace(/[\[\]]/g, '')}](/admin/#/collections/hirek/entries/${n.slug})**  \n${n.szerzo || '?'}, ${n.ido || ''}: ${String(n.uzenet).replace(/\s*\n\s*/g, ' ')}`
  ).join('\n\n') || '_Még nincs megjegyzés egyik cikknél sem._';
  const doc = YAML.parse(readFileSync(BOARD, 'utf8')) || {};
  if (doc.cikkMegjegyzesek !== md) {
    const out = { cikkMegjegyzesek: md, uzenetek: doc.uzenetek || [] };
    writeFileSync(BOARD, YAML.stringify(out, { lineWidth: 0 }));
    changedSomething = true;
    console.log('Üzenőfal: cikk-megjegyzések összesítője frissítve');
  }
}

for (const { f, file, d, body, before } of items) {
  d.status = statusOf(d);
  if (JSON.stringify(d) !== before) {
    writeMd(file, d, body);
    changedSomething = true;
    console.log(`${f}: ${d.status}`);
  }
}

console.log(changedSomething ? 'VALTOZOTT' : 'nincs változás');
