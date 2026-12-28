// The live profile views counter, a Cloudflare Worker.
//
// GET /views.svg draws the panel with the total. GitHub loads README images through its own image proxy,
// so a request from that proxy is one load of the profile and adds one view. Anyone who opens the address
// directly sees the total and adds nothing.
//
// Bindings:
//   DB               D1 database that keeps the total. The table is made on first use.
//   GITHUB_NETWORKS  optional, network numbers (ASNs) the proxy calls from, separated by commas. With it
//                    set, a request that only borrows the proxy's name is not counted.
//   COUNTER          optional, the row to count in, so a trial run can stay apart from the real total.
import { drawPanel } from './panel.js';

const HEADERS = {
  'content-type': 'image/svg+xml; charset=utf-8',
  'cache-control': 'no-cache, no-store, must-revalidate, max-age=0', // a fresh number on every load
  'x-content-type-options': 'nosniff',
};
const ADD = 'INSERT INTO views (id, n) VALUES (?1, 1) ON CONFLICT (id) DO UPDATE SET n = n + 1 RETURNING n';
const READ = 'SELECT n FROM views WHERE id = ?1';
const CREATE = 'CREATE TABLE IF NOT EXISTS views (id TEXT PRIMARY KEY, n INTEGER NOT NULL)';

function isGitHub(request, networks) {
  if (!(request.headers.get('user-agent') || '').startsWith('github-camo')) return false;
  return !networks || networks.split(',').map(Number).includes(request.cf?.asn);
}

async function views(db, id, add) {
  const ask = () => db.prepare(add ? ADD : READ).bind(id).first();
  let row;
  try {
    row = await ask();
  } catch (error) {
    if (!String(error).includes('no such table')) throw error;
    await db.prepare(CREATE).run();
    row = await ask();
  }
  return row?.n ?? 0;
}

export default {
  async fetch(request, env) {
    if (request.method !== 'GET') return new Response(null, { status: 405 });
    if (new URL(request.url).pathname !== '/views.svg') return new Response('Not found', { status: 404 });
    const count = await views(env.DB, env.COUNTER || 'profile', isGitHub(request, env.GITHUB_NETWORKS));
    return new Response(drawPanel({ count }), { headers: HEADERS });
  },
};
