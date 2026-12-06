// Bezoekersstatistiek voor de console (tab "Website"), naar het voorbeeld van Momentum.
// De website laadt enkel Vercels cookieloze Web Analytics-script; deze functie vraagt
// dezelfde cijfers op die Vercel zelf toont, met een Vercel-token (VERCEL_STATS_TOKEN)
// voor team "Cocoun Website". Alleen totalen bestaan: Web Analytics herkent nooit
// individuele bezoekers. Zonder token antwoordt de functie { status: 'geen-token' }.

const API = 'https://api.vercel.com/v1/query/web-analytics/visits';
const PROJECT_ID = process.env.VERCEL_ANALYTICS_PROJECT_ID || 'prj_TGIhkO6AKGU1OYvI0hD6Fyad5rhr';
const TEAM_ID = process.env.VERCEL_ANALYTICS_TEAM_ID || 'team_W5DlslHVRY51OyfY3QMYd3KJ';
const PERIODES = [7, 30, 90];

const getal = (v) => { const n = typeof v === 'number' ? v : Number(v); return Number.isFinite(n) ? n : 0; };

async function vraag(pad, token, params) {
  const url = new URL(`${API}/${pad}`);
  url.searchParams.set('projectId', PROJECT_ID);
  url.searchParams.set('teamId', TEAM_ID);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`Vercel ${res.status}`);
  return res.json();
}

// Eén rij per groep; het sleutelveld heet naar de dimensie ("timestamp" per dag).
const rijen = (data, dim) => (Array.isArray(data) ? data : []).map((r) => ({
  sleutel: String(r[dim === 'day' ? 'timestamp' : dim] ?? r[dim] ?? ''),
  bezoekers: getal(r.visitors),
  weergaven: getal(r.pageviews),
}));

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  const token = process.env.VERCEL_STATS_TOKEN;
  if (!token) return res.status(200).json({ status: 'geen-token' });

  const gevraagd = Number(req.query?.dagen);
  const dagen = PERIODES.includes(gevraagd) ? gevraagd : 30;
  const nu = new Date();
  const periode = { since: new Date(nu.getTime() - dagen * 864e5).toISOString(), until: nu.toISOString() };
  const verdeling = (dim, limit) => vraag('aggregate', token, { ...periode, by: dim, limit: String(limit) }).then((r) => rijen(r.data, dim));

  try {
    const [totaal, perDag, paginas, verwijzers, landen, apparaten] = await Promise.all([
      vraag('count', token, periode),
      verdeling('day', 100),
      verdeling('requestPath', 15),
      verdeling('referrerHostname', 10),
      verdeling('country', 10),
      verdeling('deviceType', 5),
    ]);
    const t = totaal.data || {};
    return res.status(200).json({
      status: 'ok', dagen,
      totaal: { bezoekers: getal(t.visitors), weergaven: getal(t.pageviews) },
      perDag: perDag.sort((a, b) => a.sleutel.localeCompare(b.sleutel)),
      paginas, verwijzers, landen, apparaten,
    });
  } catch (e) {
    return res.status(200).json({ status: 'fout', melding: e instanceof Error ? e.message : String(e) });
  }
}
