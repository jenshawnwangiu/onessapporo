// Reads the Agoda calendars (secret AGODA_ICAL = {"201":"https://...", ...}) and writes avail.json.
// Never print the calendar links: this log is public.
import { readFile, writeFile, appendFile } from 'node:fs/promises';

const OUT = process.argv[2];
const LIVE = 'https://onessapporo.pages.dev/avail.json';
const ROOMS = ['201', '202', '203', '502', '503', '601', '702'];

export function parse(txt) {
  if (!/^\s*BEGIN:VCALENDAR/.test(txt) || !/END:VCALENDAR\s*$/.test(txt)) return null;
  const day = s => `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`, out = [];
  for (const ev of txt.split('BEGIN:VEVENT').slice(1)) {
    const a = (ev.match(/DTSTART[^:]*:(\d{8})/) || [])[1], b = (ev.match(/DTEND[^:]*:(\d{8})/) || [])[1];
    if (!a || !b) return null;
    if (b > a) out.push([day(a), day(b)]);
  }
  return out.sort((x, y) => (x[0] + x[1] < y[0] + y[1] ? -1 : 1));
}

async function get(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (r.ok) return await r.text();
    } catch { /* retry; the error is not printed because it may contain the link */ }
    await new Promise(r => setTimeout(r, 3000));
  }
  return null;
}

let live = null;
try { live = JSON.parse(await get(`${LIVE}?static=1&t=${Date.now()}`)); } catch { /* not published yet */ }
const repo = JSON.parse(await readFile(OUT, 'utf8'));
const old = live && live.booked && live.at >= repo.at ? live : repo; // the newer copy is the last known state
let links = {};
try { links = JSON.parse(process.env.AGODA_ICAL || '{}'); } catch { console.log('::error::AGODA_ICAL is not valid JSON'); }

const booked = {};
let failed = 0;
for (const room of ROOMS) {
  const txt = links[room] ? await get(links[room]) : null;
  const now = txt && parse(txt);
  booked[room] = now || old.booked[room] || repo.booked[room];
  if (!now) { failed++; console.log(`::warning::Room ${room}: calendar not read, keeping the last known dates`); }
}
const changed = !live || JSON.stringify(live.booked) !== JSON.stringify(booked);
await writeFile(OUT, JSON.stringify({ at: changed ? new Date().toISOString() : live.at, booked }));
await appendFile(process.env.GITHUB_OUTPUT, `changed=${changed}\n`);
console.log(`rooms read: ${ROOMS.length - failed}/${ROOMS.length}, changed: ${changed}`);
