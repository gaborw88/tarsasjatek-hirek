// =====================================================================
//  Feltöltött képek kicsinyítése és tömörítése (az arányok megtartásával)
// ---------------------------------------------------------------------
//  - legfeljebb 1600 pixel széles (az oldalon a kép max. 760 px széles, kétszeres felbontás mellett is éles)
//  - a fotónak való, átlátszóság nélküli nagy PNG-k JPG-vé alakulnak (5–10× kisebb fájl);
//    a cikkekben a hivatkozás ilyenkor automatikusan az új fájlra cserélődik
//  - átlátszó PNG (pl. logó, körbevágott dobozkép) PNG marad: kicsinyül, a nagy fájl színszám-csökkentést kap
//  - egy képet csak akkor ír újra, ha legalább 10%-kal kisebb lesz (így nem romlik ismételt futtatáskor)
// =====================================================================
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync, unlinkSync } from 'node:fs';
import sharp from 'sharp';

const DIR = 'public/images/uploads';
const MAX_W = 1600;
const PNG_TO_JPG_OVER = 300 * 1024;
const CONTENT_DIRS = ['src/content/hirek', 'src/content/oldalak'];

let changed = false;
const renames = [];

for (const name of readdirSync(DIR)) {
  const ext = name.split('.').pop().toLowerCase();
  if (!['jpg', 'jpeg', 'png', 'webp'].includes(ext)) continue;
  const file = `${DIR}/${name}`;
  const size = statSync(file).size;
  let meta;
  try { meta = await sharp(file).metadata(); } catch { continue; }
  const wide = (meta.width || 0) > MAX_W;
  const resize = (img) => (wide ? img.resize({ width: MAX_W, withoutEnlargement: true }) : img);

  if (ext === 'png') {
    let opaque = !meta.hasAlpha;
    if (!opaque) { try { opaque = (await sharp(file).stats()).isOpaque; } catch {} }
    if (opaque && size > PNG_TO_JPG_OVER) {
      // átlátszóság nélküli nagy PNG (jellemzően fotó vagy képernyőkép) -> JPG
      let target = name.replace(/\.png$/i, '.jpg');
      for (let i = 2; existsSync(`${DIR}/${target}`); i++) target = name.replace(/\.png$/i, `-${i}.jpg`);
      const buf = await resize(sharp(file).rotate()).flatten({ background: '#ffffff' }).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
      if (buf.length < size * 0.9) {
        writeFileSync(`${DIR}/${target}`, buf);
        unlinkSync(file);
        renames.push([name, target]);
        console.log(`${name} -> ${target} (${Math.round(size / 1024)} KB -> ${Math.round(buf.length / 1024)} KB)`);
        changed = true;
      }
      continue;
    }
    if (wide || (size > 500 * 1024 && !meta.isPalette)) {
      // átlátszó PNG: kicsinyítés, nagy fájlnál színszám-csökkentéssel (szemre nem látható különbség)
      const opts = size > 500 * 1024 && !meta.isPalette ? { palette: true, quality: 90, effort: 10, compressionLevel: 9 } : { compressionLevel: 9, adaptiveFiltering: true };
      const buf = await resize(sharp(file)).png(opts).toBuffer();
      if (buf.length < size * 0.9) { writeFileSync(file, buf); changed = true; console.log(`${name}: kicsinyítve (${Math.round(size / 1024)} -> ${Math.round(buf.length / 1024)} KB)`); }
    }
    continue;
  }

  // JPG / WEBP
  if (!wide && size <= 500 * 1024) continue;
  const img = resize(sharp(file).rotate());
  const buf = ext === 'webp' ? await img.webp({ quality: 82 }).toBuffer() : await img.jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  if (buf.length < size * 0.9) { writeFileSync(file, buf); changed = true; console.log(`${name}: tömörítve (${Math.round(size / 1024)} -> ${Math.round(buf.length / 1024)} KB)`); }
}

// Hivatkozások cseréje a cikkekben (a fájlnév szóközös/ékezetes is lehet, ezért kódolt alakban is)
if (renames.length) {
  for (const dir of CONTENT_DIRS) {
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.md'))) {
      const path = `${dir}/${f}`;
      let text = readFileSync(path, 'utf8');
      const orig = text;
      for (const [from, to] of renames) {
        for (const [a, b] of [[from, to], [encodeURI(from), encodeURI(to)], [encodeURIComponent(from), encodeURIComponent(to)]]) {
          text = text.split(`/images/uploads/${a}`).join(`/images/uploads/${b}`);
        }
      }
      if (text !== orig) writeFileSync(path, text);
    }
  }
}
console.log(changed ? 'VALTOZOTT' : 'a képek rendben vannak');
