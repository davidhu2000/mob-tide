import { DurableObject } from 'cloudflare:workers';

const origins = ['https://davidhu.io', 'https://www.davidhu.io', 'https://davidhu2000.github.io'];
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const callsigns = ['Mako', 'Viper', 'Falcon', 'Otter', 'Lynx', 'Orca', 'Tiger', 'Cobra', 'Wolf', 'Raven'];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin && !origins.includes(origin)) return new Response(null, { status: 403 });
    const headers = {
      'Access-Control-Allow-Origin': origin || url.origin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '3600',
      'Cache-Control': 'no-store',
      'Vary': 'Origin'
    };
    const reply = (data, status = 200) => Response.json(data, { status, headers });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    const path = url.pathname;
    if (!['/start', '/score', '/leaderboard'].includes(path)) return reply(null, 404);
    const key = request.headers.get('CF-Connecting-IP') || 'local';
    if (!(await env.REQUESTS.limit({ key })).success) return reply(null, 429);
    const board = env.SCORES.getByName('global');
    if (request.method === 'GET' && path === '/leaderboard') return reply(await board.standings(''));
    if (request.method !== 'POST') return reply(null, 405);
    const size = Number(request.headers.get('Content-Length'));
    if (request.headers.get('Content-Type') !== 'application/json' || !size || size > 512) return reply(null, 400);
    const data = await request.json().catch(() => null);
    if (typeof data?.player !== 'string' || !uuid.test(data.player)) return reply(null, 400);
    const { player, run, score } = data;
    if (path === '/leaderboard') return reply(await board.standings(player));
    if (path === '/start') return reply(await board.start(player));
    if (typeof run !== 'string' || !uuid.test(run) || !Number.isSafeInteger(score) || score < 1) return reply(null, 400);
    const result = await board.finish(player, run, score);
    return result ? reply(result) : reply(null, 409);
  }
};

export class Leaderboard extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS runs (id TEXT PRIMARY KEY, player TEXT, started INTEGER);
      CREATE INDEX IF NOT EXISTS by_start ON runs(started);
      CREATE TABLE IF NOT EXISTS scores (player TEXT PRIMARY KEY, score INTEGER, posted INTEGER);
      CREATE INDEX IF NOT EXISTS by_score ON scores(score DESC, posted);
    `);
  }

  start(player) {
    const run = crypto.randomUUID();
    const now = Date.now();
    this.sql.exec('DELETE FROM runs WHERE started < ?', now - 86400000);
    this.sql.exec('INSERT INTO runs VALUES (?, ?, ?)', run, player, now);
    return { run };
  }

  finish(player, run, score) {
    const now = Date.now();
    // One result per start. Scores are in hundredths. Allow for the outbound start request.
    const [ticket] = this.sql.exec('DELETE FROM runs WHERE id = ? AND player = ? RETURNING started', run, player);
    if (!ticket || now - ticket.started > 86400000 || score * 10 > now - ticket.started + 2000) return null;
    this.sql.exec(`
      INSERT INTO scores VALUES (?, ?, ?)
      ON CONFLICT(player) DO UPDATE SET score = excluded.score, posted = excluded.posted
      WHERE excluded.score > scores.score
    `, player, score, now);
    return this.standings(player);
  }

  standings(player) {
    const top = this.sql.exec(`
      SELECT rowid AS id, score, player = ? AS mine FROM scores
      ORDER BY score DESC, posted, rowid LIMIT 10
    `, player).toArray();
    const rows = top.map((entry, i) => this.entry(entry, i + 1));
    const [me] = this.sql.exec('SELECT rowid AS id, score, posted, 1 AS mine FROM scores WHERE player = ?', player);
    if (me && !rows.some(row => row.mine)) {
      const { rank } = this.sql.exec(`
        SELECT 1 + COUNT(*) AS rank FROM scores
        WHERE score > ? OR (score = ? AND (posted, rowid) < (?, ?))
      `, me.score, me.score, me.posted, me.id).one();
      rows.push(this.entry(me, rank));
    }
    return { rows };
  }

  entry({ id, score, mine }, rank) {
    const name = callsigns[(id - 1) % callsigns.length] + ' ' + String(id).padStart(3, '0');
    return { rank, name, score, mine: !!mine };
  }
}
