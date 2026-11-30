// Van-e olyan időzített cikk, amelynek a megjelenési ideje már elérkezett, de még nincs kint?
// (Az „🕒 időzítve” állapotot a jóváhagyó szkript a megjelenéskor „✅ megjelent”-re cseréli.)
import { readdirSync, readFileSync } from 'node:fs';
const DIR = 'src/content/hirek';
const due = readdirSync(DIR).filter((f) => f.endsWith('.md')).filter((f) => {
  const t = readFileSync(`${DIR}/${f}`, 'utf8');
  const st = t.match(/^status:\s*["']?(.*?)["']?\s*$/m)?.[1] || '';
  const at = t.match(/^publishedAt:\s*["']?(.*?)["']?\s*$/m)?.[1];
  return st.includes('időzítve') && at && new Date(at).getTime() <= Date.now();
});
for (const f of due) console.log(`Esedékes: ${f}`);
console.log(due.length ? 'ESEDEKES' : 'nincs esedékes cikk');
