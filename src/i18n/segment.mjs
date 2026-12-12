// Splits built HTML into translatable units, and applies translations.
// Used by the build (astro.config.mjs) and by scripts/i18n-extract.mjs.
export const LANGS = ['en', 'fr'];
const INLINE = new Set(['a', 'strong', 'em', 'b', 'i', 'br', 'small', 'span', 'abbr', 'u', 'sup', 'sub']);
const ATTRS = ['alt', 'title', 'aria-label', 'placeholder'];
const hasWords = (s) => {
  const t = s.replace(/<[^>]*>/g, '').replace(/&[a-z]+;/g, '').trim();
  return /[A-Za-zÀ-ÿ]{2}/.test(t) && !/^[A-Z]{2,3}$/.test(t) && !/^[\w.+-]+@[\w.-]+$/.test(t);
};

// Tokenize into [type, text]: 'raw' (script/style/comments/svg kept verbatim), 'tag', 'text'.
function tokenize(html) {
  const out = [];
  const re = /<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<svg\b[\s\S]*?<\/svg>|<!--[\s\S]*?-->|<!doctype[^>]*>|<[^>]+>|[^<]+/gi;
  let m;
  while ((m = re.exec(html))) {
    const t = m[0];
    if (/^<(script|style|svg|!)/i.test(t)) out.push(['raw', t]);
    else if (t[0] === '<') out.push(['tag', t]);
    else out.push(['text', t]);
  }
  return out;
}
const tagName = (t) => (t.match(/^<\/?\s*([a-zA-Z0-9-]+)/) || [])[1]?.toLowerCase();

function balanced(s) {
  const stack = [];
  for (const m of s.matchAll(/<(\/?)([a-zA-Z0-9]+)[^>]*?(\/?)>/g)) {
    const [, close, name, self] = m;
    const n = name.toLowerCase();
    if (self || n === 'br') continue;
    if (!close) stack.push(n);
    else if (stack.pop() !== n) return false;
  }
  return stack.length === 0;
}

// Returns list of segments: {kind:'keep'|'unit', s, pre, post}
function segments(html) {
  const toks = tokenize(html);
  const segs = [];
  let run = [];
  const flush = () => {
    if (!run.length) return;
    const s = run.join('');
    run = [];
    const lead = s.match(/^(\s*)/)[1];
    const trail = s.match(/(\s*)$/)[1];
    const core = s.slice(lead.length, s.length - trail.length);
    const outside = core.replace(/<(a|span|strong|em|b|i|small)\b[^>]*>[\s\S]*?<\/\1>/g, '');
    const wrapped = !hasWords(outside);
    if (core.includes('data-lang')) segs.push({ kind: 'keep', s });
    else if (core && hasWords(core) && balanced(core) && !wrapped) segs.push({ kind: 'unit', s: core, pre: lead, post: trail });
    else if (core && hasWords(core)) {
      // unbalanced: fall back to individual text nodes
      for (const part of s.split(/(<[^>]+>)/)) {
        if (part.startsWith('<') || !hasWords(part)) segs.push({ kind: 'keep', s: part });
        else {
          const l = part.match(/^(\s*)/)[1], r = part.match(/(\s*)$/)[1];
          segs.push({ kind: 'unit', s: part.slice(l.length, part.length - r.length), pre: l, post: r });
        }
      }
    } else segs.push({ kind: 'keep', s });
  };
  for (const [type, t] of toks) {
    if (type === 'text' || (type === 'tag' && INLINE.has(tagName(t)))) run.push(t);
    else { flush(); segs.push({ kind: 'keep', s: t }); }
  }
  flush();
  return segs;
}

const attrRe = new RegExp(`\\s(${ATTRS.join('|')})="([^"]*)"`, 'g');
const metaRe = /(<meta\s+(?:name="(?:description|keywords)"|property="og:(?:title|description)")\s+content=")([^"]*)(")/g;
const titleRe = /(<title>)([^<]*)(<\/title>)/;

export function extractUnits(html) {
  const units = new Set();
  for (const seg of segments(html)) {
    if (seg.kind === 'unit') units.add(seg.s);
    else if (seg.s.startsWith('<')) for (const m of seg.s.matchAll(attrRe)) if (hasWords(m[2])) units.add(m[2]);
  }
  for (const m of html.matchAll(metaRe)) units.add(m[2]);
  const t = html.match(titleRe); if (t) units.add(t[2]);
  return units;
}

const SKIP_PREFIX = ['/_astro/', '/images/', '/favicon', '/sitemap', '/en/', '/fr/', '/upload/'];

export function translatePage(html, dict, lang, missing) {
  const tr = (s) => { if (dict[s] != null) return dict[s]; missing?.add(s); return s; };
  // Interne links krijgen het taalvoorvoegsel, behalve de taalkeuzelinks (data-lang)
  const prefix = (h) => h.replace(/<[a-zA-Z][^>]*>/g, (tag) => /\sdata-lang[\s=>]/.test(tag) ? tag
    : tag.replace(/(\s(?:href|action)=")(\/[^"]*)"/g, (all, a, url) =>
      SKIP_PREFIX.some((p) => url.startsWith(p)) ? all : `${a}/${lang}${url}"`));
  let out = segments(html).map((seg) => {
    if (seg.kind === 'unit') return prefix(seg.pre + tr(seg.s) + seg.post);
    if (!seg.s.startsWith('<')) return prefix(seg.s);
    return prefix(seg.s.replace(attrRe, (all, a, v) => (hasWords(v) ? ` ${a}="${tr(v)}"` : all)));
  }).join('');
  out = out.replace(metaRe, (all, a, v, c) => a + tr(v) + c).replace(titleRe, (all, a, v, c) => a + tr(v) + c);
  out = out.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(/content="nl_BE"/, `content="${lang === 'fr' ? 'fr_BE' : 'en_GB'}"`)
    .replace(/(<link rel="canonical" href="https:\/\/cocoun\.be)\//, `$1/${lang}/`)
    .replace(/(<meta property="og:url" content="https:\/\/cocoun\.be)\//, `$1/${lang}/`);
  return out;
}
