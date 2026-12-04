// A megjelent cikkek szókincse – a kereső ebből keresi a hasonló (elírt) szavakat
import { getPublished } from '../lib/utils';

export async function GET() {
  const words = new Map();
  for (const a of await getPublished()) {
    const d = a.data;
    const text = [d.title, d.description, ...(d.tags || []), ...(d.jatekok || []), a.body || '']
      .join(' ')
      .replace(/data:[^)\s"']+/g, ' ')          // beágyazott fájlok
      .replace(/\]\([^)]*\)/g, '] ')             // hivatkozások címe
      .replace(/https?:\/\/\S+/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .toLowerCase();
    for (const w of text.match(/[\p{L}\p{N}]{3,30}/gu) || []) words.set(w, (words.get(w) || 0) + 1);
  }
  // gyakoriság szerint, hogy az azonos távolságú jelöltek közül a gyakoribb jöjjön előbb
  const list = [...words.entries()].sort((a, b) => b[1] - a[1]).map(([w]) => w);
  return new Response(JSON.stringify(list), { headers: { 'Content-Type': 'application/json' } });
}
