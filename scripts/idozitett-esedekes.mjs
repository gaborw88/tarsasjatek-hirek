// Időzített (sorban álló) cikkek állapota:
//  - ESEDEKES: van olyan cikk, amelynek a megjelenési ideje elérkezett, de még nincs kint
//  - KOVETKEZO=<mp>: ennyi másodperc múlva esedékes a következő sorban álló cikk (vagy egy főcím-kiemelés lejárata)
// (Az „🕒 időzítve” állapotot a jóváhagyó szkript a megjelenéskor „✅ megjelent”-re cseréli.)
import { readdirSync, readFileSync } from 'node:fs';
const DIR = 'src/content/hirek';
const now = Date.now();
const queued = [];
for (const f of readdirSync(DIR).filter((x) => x.endsWith('.md'))) {
  const t = readFileSync(`${DIR}/${f}`, 'utf8');
  const st = t.match(/^status:\s*["']?(.*?)["']?\s*$/m)?.[1] || '';
  const at = t.match(/^publishedAt:\s*["']?(.*?)["']?\s*$/m)?.[1];
  if (st.includes('időzítve') && at) queued.push({ f, t: new Date(at).getTime() });
  // ⭐ Főcím lejárata (6 óra a bekapcsolástól, legkorábban a megjelenéstől): ekkor is frissíteni kell a címlapot
  if (/^focim:\s*true\s*$/m.test(t)) {
    const k = t.match(/^focimKezdete:\s*["']?(.*?)["']?\s*$/m)?.[1];
    if (k) queued.push({ f: `${f} (főcím lejár)`, t: Math.max(new Date(k).getTime(), at ? new Date(at).getTime() : 0) + 6 * 3600 * 1000 });
  }
}
const due = queued.filter((q) => q.t <= now);
for (const q of due) console.log(`Esedékes: ${q.f}`);
const next = queued.filter((q) => q.t > now).sort((a, b) => a.t - b.t)[0];
if (next) console.log(`Következő: ${next.f} – ${new Date(next.t).toISOString()}`);
console.log(due.length ? 'ESEDEKES' : 'nincs esedékes cikk');
if (next) console.log(`KOVETKEZO=${Math.ceil((next.t - now) / 1000)}`);
