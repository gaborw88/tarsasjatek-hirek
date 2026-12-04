// =====================================================================
//  Belső linkek védelme (az oldal felépítése után fut)
// ---------------------------------------------------------------------
//  A cikkekben a korábbi cikkeinkre mutató linkek (/hirek/<cikk>/) csak akkor
//  maradnak linkek, ha a hivatkozott cikk már megjelent (vagyis felépült az oldala).
//  Ha még tervezet vagy időzítve vár, a link helyén sima szöveg látszik – amint a
//  cikk megjelenik, a következő frissítéskor magától linkké válik. Így nem lehet
//  törött link az oldalon.
// =====================================================================
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export default function belsoLinkek() {
  return {
    name: 'belso-linkek',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const hirek = `${root}hirek`;
        if (!existsSync(hirek)) return;
        const live = new Set(readdirSync(hirek).map((s) => s.normalize('NFC').toLowerCase()));
        const re = /<a\s[^>]*href="(?:https?:\/\/(?:www\.)?dobjektiv\.hu)?\/hirek\/([^"/?#]+)\/?(?:[?#][^"]*)?"[^>]*>([\s\S]*?)<\/a>/g;
        let fixed = 0;
        for (const slug of readdirSync(hirek)) {
          const file = `${hirek}/${slug}/index.html`;
          if (!existsSync(file)) continue;
          const html = readFileSync(file, 'utf8');
          const out = html.replace(re, (all, target, text) => {
            let t = target;
            try { t = decodeURIComponent(t); } catch {}
            if (live.has(t.normalize('NFC').toLowerCase())) return all;
            fixed++;
            return text;
          });
          if (out !== html) writeFileSync(file, out);
        }
        if (fixed) logger.info(`${fixed} link még meg nem jelent cikkre mutatott – egyelőre sima szövegként látszik`);
      },
    },
  };
}
