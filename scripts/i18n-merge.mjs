// Usage: node scripts/i18n-merge.mjs <source.html> <translated.html> <lang>
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const [, , src, translated, lang] = process.argv;
const keys = JSON.parse(readFileSync(src + '.keys.json', 'utf8'));
const html = readFileSync(translated, 'utf8');
const file = `src/i18n/${lang}.json`;
const dict = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
let n = 0;
for (const m of html.matchAll(/<p id="u(\d+)">([\s\S]*?)<\/p>\s*(?=<p id="u|<\/body>)/g)) {
  dict[keys[+m[1]]] = m[2].trim(); n++;
}
writeFileSync(file, JSON.stringify(dict, null, 1) + '\n');
console.log(`${lang}: merged ${n}/${keys.length}`);
