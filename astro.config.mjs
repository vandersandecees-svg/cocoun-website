import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, translatePage } from './src/i18n/segment.mjs';
import { seo } from './src/seo.ts';
const esc = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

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
        // Zoekmachinetitels/-beschrijvingen per taal uit src/seo.ts (geen letterlijke vertaling: eigen zoektermen per taal).
        for (const e of Object.values(seo)) for (const f of ['t', 'd', 'k']) { const nl = e.nl[f].includes('Cocoun') || f !== 't' ? e.nl[f] : `${e.nl[f]} | Cocoun`; dict[esc(nl)] = esc(e[lang][f]); }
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
      // Vertaalde pagina's ook in de sitemap (de sitemap-integratie kent alleen de Nederlandse pagina's).
      const sm = join(out, 'sitemap-0.xml');
      if (existsSync(sm)) {
        const xml = readFileSync(sm, 'utf8');
        const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
        const extra = LANGS.flatMap((lang) => locs.map((u) => u.replace(/^(https:\/\/[^/]+)\//, `$1/${lang}/`)));
        writeFileSync(sm, xml.replace('</urlset>', extra.map((u) => `<url><loc>${u}</loc></url>`).join('') + '</urlset>'));
      }
    },
  },
});

export default defineConfig({
  site: 'https://cocoun.be',
  build: { inlineStylesheets: 'always' },
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !/\/(intakeformulier|console|clientenportaal|404)\//.test(page) }), i18n()],
  image: { domains: ['cocoun.be', 'www.cocoun.be', 'zorgtoren.be', 'www.zorgtoren.be'] },
});
