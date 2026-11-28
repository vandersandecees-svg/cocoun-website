// Usage: node scripts/i18n-extract.mjs <out.html> [lang]
// Collects Dutch strings from dist/ that are not yet in src/i18n/<lang>.json (or all, without lang)
// and writes them as an HTML document for translation (DeepL document translation keeps the tags).
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { extractUnits, LANGS } from '../src/i18n/segment.mjs';
const [, , outFile, lang] = process.argv;
const units = new Set();
const walk = (d, top) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) { if (!(top && ['_astro', 'images', ...LANGS].includes(f))) walk(p, false); }
  else if (f.endsWith('.html')) extractUnits(readFileSync(p, 'utf8')).forEach((u) => units.add(u));
});
walk('dist', true);
let have = {};
if (lang && existsSync(`src/i18n/${lang}.json`)) have = JSON.parse(readFileSync(`src/i18n/${lang}.json`, 'utf8'));
const todo = [...units].filter((u) => have[u] == null);
writeFileSync(outFile + '.keys.json', JSON.stringify(todo));
writeFileSync(outFile, '<!doctype html><html lang="nl"><head><meta charset="utf-8"><title>Cocoun</title></head><body>\n' +
  todo.map((u, i) => `<p id="u${i}">${u}</p>`).join('\n') + '\n</body></html>\n');
console.log(`${units.size} strings, ${todo.length} to translate`);
