// =====================================================================
//  Cikkbe szövegként beágyazott képek kiemelése külön fájlba
// ---------------------------------------------------------------------
//  Ha egy képet bemásolással (nem feltöltéssel) tesznek a cikkbe, az a cikk
//  szövegébe kerül hatalmas „data:image/…;base64,…” szövegként: lassítja az
//  oldalt, és összezavarja a keresőt. Ez a szkript az ilyen képeket kimenti a
//  public/images/uploads mappába, és a cikkben a fájlra hivatkozik helyette.
// =====================================================================
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const DIR = 'src/content/hirek';
const OUT = 'public/images/uploads';
const EXT = { png: 'png', jpeg: 'jpg', jpg: 'jpg', webp: 'webp', gif: 'gif', avif: 'avif' };
const RE = /data:image\/(png|jpe?g|webp|gif|avif);base64,([A-Za-z0-9+/=\s]+?)(?=[)"'\s])/g;

let changed = false;
mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(DIR).filter((x) => x.endsWith('.md'))) {
  const file = `${DIR}/${f}`;
  const text = readFileSync(file, 'utf8');
  if (!text.includes('data:image/')) continue;
  const slug = f.replace(/\.md$/, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9-]+/g, '-').toLowerCase();
  const out = text.replace(RE, (_, type, b64) => {
    const buf = Buffer.from(b64.replace(/\s+/g, ''), 'base64');
    const name = `${slug}-${createHash('sha1').update(buf).digest('hex').slice(0, 8)}.${EXT[type]}`;
    if (!existsSync(`${OUT}/${name}`)) writeFileSync(`${OUT}/${name}`, buf);
    console.log(`${f}: beágyazott kép kiemelve -> /images/uploads/${name} (${Math.round(buf.length / 1024)} KB)`);
    return `/images/uploads/${name}`;
  });
  if (out !== text) { writeFileSync(file, out); changed = true; }
}
console.log(changed ? 'VALTOZOTT' : 'nincs beágyazott kép');
