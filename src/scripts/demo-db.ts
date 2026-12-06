// Demo-opslag voor console en cliëntenportaal. Alles blijft in deze browser (localStorage).
// Verzonnen gegevens, nooit echte cliënten. Later te vervangen door de database (Supabase, EU).

export type Tier = 'verlaagd' | 'standaard' | 'solidair';
export type Client = { id: string; name: string; email: string; phone: string; lang: 'nl' | 'fr' | 'en'; tier: Tier; kind: string; since: string; portal: boolean };
export type ApptStatus = 'aangevraagd' | 'gepland' | 'geweest' | 'tijdig geannuleerd' | 'laat geannuleerd' | 'niet opgedaagd';
export type Appt = { id: string; client: string; date: string; time: string; status: ApptStatus; invoice?: string };
export type Request = { id: string; name: string; email: string; phone: string; moment: string; pref?: string; phoneOnly: boolean; note: string; status: 'nieuw' | 'geaccepteerd' | 'ander moment' | 'geweigerd' | 'gecontacteerd'; at: string };
export type Task = { id: string; client: string; title: string; body: string; kind: string; sent: string; due?: string; status: 'nieuw' | 'bekeken' | 'gedaan'; reply?: string };
export type Line = { label: string; amount: number };
export type Invoice = { id: string; no: string; client: string; date: string; lines: Line[]; status: 'open' | 'betaald'; ogm: string; paidAt?: string };
export type Mail = { id: string; to: string; subject: string; body: string; at: string };
// agenda: 'agendabeheer aanzetten'. Uit (standaard) = bezoekers en cliënten sturen een aanvraag of bericht en Anne-Lize spreekt zelf een moment af.
// Aan = een kalender met de momenten die Anne-Lize zelf vrijgeeft.
export type Settings = { prices: Record<Tier, number>; cancelFraction: number; payDays: number; nextNo: number; agenda?: boolean };
export type DB = { v: number; clients: Client[]; appts: Appt[]; requests: Request[]; tasks: Task[]; invoices: Invoice[]; mails: Mail[]; settings: Settings };

const KEY = 'cocoun-demo-db';
const VERSION = 2;

const iso = (d: Date) => d.toISOString().slice(0, 10);
export const nice = (iso: string, t: string) => new Date(iso + 'T12:00').toLocaleDateString('nl-BE', { weekday: 'long', day: 'numeric', month: 'long' }) + ' om ' + t;
const day = (n: number) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + (n < 0 ? -1 : 1)); return iso(d); };
export const uid = () => Math.random().toString(36).slice(2, 10);
export const nowStr = () => new Date().toLocaleString('nl-BE', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

// Belgische gestructureerde mededeling: 10 cijfers + controlegetal (mod 97, 0 wordt 97)
export function ogm(n: number) {
  const base = String(n).padStart(10, '0').slice(-10);
  const c = Number(base) % 97 || 97;
  const s = base + String(c).padStart(2, '0');
  return `+++${s.slice(0, 3)}/${s.slice(3, 7)}/${s.slice(7)}+++`;
}

function seed(): DB {
  const clients: Client[] = [
    { id: 'sam', name: 'Sam Janssens', email: 'demo@cocoun.be', phone: '0470 00 00 01', lang: 'nl', tier: 'standaard', kind: 'Volwassene', since: day(-60), portal: true },
    { id: 'lotte', name: 'Lotte Wouters & Jonas Maes', email: 'lotte.demo@example.com', phone: '0470 00 00 02', lang: 'nl', tier: 'standaard', kind: 'Koppel', since: day(-40), portal: true },
    { id: 'emma', name: 'Emma Claes (16) · ouder: Katrien Claes', email: 'katrien.demo@example.com', phone: '0470 00 00 03', lang: 'nl', tier: 'verlaagd', kind: 'Jongere', since: day(-25), portal: true },
    { id: 'julie', name: 'Julie Lambert', email: 'julie.demo@example.com', phone: '0470 00 00 04', lang: 'fr', tier: 'solidair', kind: 'Volwassene', since: day(-90), portal: true },
    { id: 'mark', name: 'Mark Peters', email: 'mark.demo@example.com', phone: '0470 00 00 05', lang: 'en', tier: 'standaard', kind: 'Volwassene (expat)', since: day(-10), portal: false },
  ];
  const appts: Appt[] = [
    { id: 'a1', client: 'sam', date: day(-14), time: '17:00', status: 'geweest', invoice: 'i1' },
    { id: 'a2', client: 'sam', date: day(-7), time: '17:00', status: 'geweest' },
    { id: 'a3', client: 'sam', date: day(3), time: '17:00', status: 'gepland' },
    { id: 'a4', client: 'lotte', date: day(-6), time: '18:00', status: 'laat geannuleerd' },
    { id: 'a5', client: 'lotte', date: day(8), time: '18:00', status: 'gepland' },
    { id: 'a6', client: 'emma', date: day(-3), time: '16:00', status: 'geweest' },
    { id: 'a7', client: 'emma', date: day(1), time: '16:00', status: 'gepland' },
    { id: 'a8', client: 'julie', date: day(-21), time: '09:00', status: 'geweest', invoice: 'i2' },
    { id: 'a9', client: 'julie', date: day(-2), time: '09:00', status: 'niet opgedaagd' },
    { id: 'a10', client: 'mark', date: day(0), time: '12:30', status: 'gepland' },
  ];
  const requests: Request[] = [
    { id: 'r1', name: 'Nora Verhoeven', email: 'nora.demo@example.com', phone: '0470 00 00 06', moment: '', pref: 'Overdag, behalve woensdag', phoneOnly: false, note: 'Stress op het werk, slaap slecht.', status: 'nieuw', at: nowStr() },
    { id: 'r2', name: 'Pieter Smeets', email: 'pieter.demo@example.com', phone: '0470 00 00 07', moment: '', pref: 'Liefst dinsdag- of donderdagavond', phoneOnly: true, note: 'Voor mijn zoon van 14.', status: 'nieuw', at: nowStr() },
  ];
  const tasks: Task[] = [
    { id: 't1', client: 'sam', title: 'Drie goede dingen', body: 'Schrijf deze week elke avond drie dingen op die goed gingen, hoe klein ook. Neem ze gerust mee naar de volgende sessie.', kind: 'Oefening', sent: day(-7), status: 'gedaan', reply: 'Lukte 5 van de 7 avonden.' },
    { id: 't2', client: 'emma', title: 'Ademhaling 4-7-8', body: 'Probeer voor het slapengaan drie keer de 4-7-8-ademhaling: 4 tellen in, 7 vasthouden, 8 uit.', kind: 'Ontspanning', sent: day(-3), status: 'bekeken' },
  ];
  const settings: Settings = { prices: { verlaagd: 50, standaard: 70, solidair: 90 }, cancelFraction: 1 / 3, payDays: 14, nextNo: 3 };
  const invoices: Invoice[] = [
    { id: 'i1', no: new Date().getFullYear() + '-001', client: 'sam', date: day(-14), lines: [{ label: 'Consult 55 min · ' + day(-14), amount: 70 }], status: 'betaald', ogm: ogm(Number(new Date().getFullYear() + '0001')), paidAt: day(-10) },
    { id: 'i2', no: new Date().getFullYear() + '-002', client: 'julie', date: day(-21), lines: [{ label: 'Consult 55 min · ' + day(-21), amount: 90 }], status: 'open', ogm: ogm(Number(new Date().getFullYear() + '0002')) },
  ];
  return { v: VERSION, clients, appts, requests, tasks, invoices, mails: [], settings };
}

export function load(): DB {
  try { const raw = localStorage.getItem(KEY); if (raw) { const d = JSON.parse(raw); if (d.v === VERSION) return d; } } catch {}
  const d = seed(); save(d); return d;
}
export function save(d: DB) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} }
export function reset() { try { localStorage.removeItem(KEY); } catch {} return load(); }

export const eur = (n: number) => n.toLocaleString('nl-BE', { style: 'currency', currency: 'EUR' });
export const price = (db: DB, c: Client) => db.settings.prices[c.tier];
export const fee = (db: DB, c: Client) => Math.round(price(db, c) * db.settings.cancelFraction * 100) / 100;
export const billable = (s: ApptStatus) => s === 'geweest' || s === 'laat geannuleerd' || s === 'niet opgedaagd';

export const agendaOn = (db: DB) => db.settings.agenda === true;
