import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, translatePage } from './src/i18n/segment.mjs';

// Builds /en/ and /fr/ copies of every page from the Dutch build, using src/i18n/<lang>.json.
const i18n = () => ({
  name: 'cocoun-i18n',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const out = fileURLToPath(dir);
      const files = [];
      const walk = (d) => readdirSync(d).forEach((f) => {
        const p = join(d, f);
        if (statSync(p).isDirectory()) { if (!['_astro', 'images', 'console', ...LANGS].includes(f) || d !== out) walk(p); }
        else if (f.endsWith('.html')) files.push(p.slice(out.length));
      });
      walk(out);
      for (const lang of LANGS) {
        const dictFile = new URL(`./src/i18n/${lang}.json`, import.meta.url);
        if (!existsSync(dictFile)) continue;
        const dict = JSON.parse(readFileSync(dictFile, 'utf8'));
        const missing = new Set();
        for (const f of files) {
          const html = readFileSync(join(out, f), 'utf8');
          const target = join(out, lang, f);
          mkdirSync(dirname(target), { recursive: true });
          // Gestructureerde data van FAQ/nieuws is Nederlandstalig: niet meegeven op vertaalde pagina's (moet overeenkomen met zichtbare tekst).
          writeFileSync(target, translatePage(html, dict, lang, missing).replace(/<script type="application\/ld\+json">(?:(?!<\/script>)[\s\S])*?"(?:FAQPage|CollectionPage)"[\s\S]*?<\/script>/g, ''));
        }
        logger.info(`${lang}: ${files.length} pages, ${missing.size} untranslated strings`); if (process.env.I18N_DEBUG) logger.info([...missing].join(" ¦ "));
      }
    },
  },
});

export default defineConfig({
  site: 'https://cocoun.be',
  build: { inlineStylesheets: 'always' },
  trailingSlash: 'always',
  integrations: [i18n(), sitemap({ filter: (page) => !/\/(intakeformulier|console)\//.test(page) })],
  image: { domains: ['cocoun.be', 'www.cocoun.be', 'zorgtoren.be', 'www.zorgtoren.be'] },
});
