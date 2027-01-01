// Cloudflare Pages Function for /avail.json (the deploy workflow copies it to functions/avail.json.js).
// Reads the Agoda calendars when a visitor asks, at most once every 4 minutes per data centre.
// The calendar links come from the secret AGODA_ICAL. Never print or return them.
const ROOMS = ['201', '202', '203', '502', '503', '601', '702'];
const TTL = 240;
let memo = null;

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

async function calendar(url) {
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(8000), cf: { cacheTtl: 0 } });
      if (r.ok) { const d = parse(await r.text()); if (d) return d; }
    } catch { /* retry; not logged because the error may contain the link */ }
  }
  return null;
}

const fresh = d => d && Date.now() - Date.parse(d.tried) < TTL * 1000;
const json = d => new Response(JSON.stringify(d), {
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
});

async function refresh(env, old) {
  let links = {};
  try { links = JSON.parse(env.AGODA_ICAL || '{}'); } catch { /* keep the last known dates */ }
  const got = await Promise.all(ROOMS.map(r => (links[r] ? calendar(links[r]) : null)));
  const booked = {};
  ROOMS.forEach((r, i) => { booked[r] = got[i] || old.booked[r]; });
  const read = got.filter(Boolean).length, now = new Date().toISOString();
  // "at" only moves forward when every room was read, so the page never claims to be newer than it is
  return { at: read === ROOMS.length ? now : old.at, tried: now, read, booked };
}

export async function onRequestGet({ request, env, waitUntil }) {
  const url = new URL(request.url);
  const file = () => env.ASSETS.fetch(new Request(new URL('/avail.json', url)));
  if (url.searchParams.has('static')) return file(); // the copy saved by the last deploy
  const key = new Request(new URL('/avail.json?cached=2', url));
  try { const c = await caches.default.match(key); if (c) { const d = await c.json(); if (!memo || d.tried > memo.tried) memo = d; } } catch { /* no cache here */ }
  if (fresh(memo)) return json(memo);
  try {
    let old = memo;
    const saved = await (await file()).json();
    if (!old || saved.at > old.at) old = saved;
    memo = await refresh(env, old);
    const copy = new Response(JSON.stringify(memo), { headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${TTL}` } });
    waitUntil(caches.default.put(key, copy).catch(() => {}));
    return json(memo);
  } catch { return file(); }
}