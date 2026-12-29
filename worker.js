import { DurableObject } from 'cloudflare:workers';

const origins = ['https://davidhu.io', 'https://www.davidhu.io', 'https://davidhu2000.github.io'];
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
// Raise this to reset the best times, only when asked to. Names and total kills carry over, and going back restores the old times.
const season = 4;
const scoresTable = 'scores_' + season;
const runsTable = 'runs_' + season;
const elements = ['fire', 'water', 'ice', 'lightning']; // Full sets, stored as bits. Only add to the end.
const maxKillRate = 150; // Kills per second. Good runs average about 50.
const callsigns = ['Mako', 'Viper', 'Falcon', 'Otter', 'Lynx', 'Orca', 'Tiger', 'Cobra', 'Wolf', 'Raven'];

// Names that look alike share a key, so 'David', 'DAV1D' and 'da_vid' can't belong to different players.
const lookalikes = { 0: 'o', 1: 'l', i: 'l', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b' };
const flatten = name => name.toLowerCase().replace(/[ _-]/g, '');
const nameKey = name => flatten(name).replace(/[013-578i]/g, c => lookalikes[c]).replace(/rn/g, 'm').replace(/vv/g, 'w');
const reserved = ['you', 'admin', 'mod', 'moderator', 'official', 'mob tide', 'player', 'anonymous'].map(nameKey);
// Add a name to either list and deploy to hide it from the board. Its owner gets their callsign back.
const blockedNames = ['ass', 'cock', 'cum', 'dick', 'fag', 'nazi', 'rape', 'slut'].map(nameKey);
const blockedParts = ['fuck', 'shit', 'cunt', 'nigger', 'nigga', 'faggot', 'bitch', 'whore', 'hitler', 'rapist', 'penis', 'pussy'].map(nameKey);

function nameError(name) {
  if (name.length < 3 || name.length > 12 || !/^[a-z0-9]+([ _-][a-z0-9]+)*$/i.test(name) || !/[a-z]/i.test(name)) {
    return 'Use 3–12 letters, numbers or single spaces.';
  }
  const key = nameKey(name);
  const single = text => text.replace(/(.)\1+/g, '$1');
  // Generated callsigns such as 'Mako 001' stay reserved for the players they were given to.
  const callsign = [...callsigns, 'Rookie'].some(c => key.startsWith(nameKey(c)) && /^[0-9oil]+$/.test(flatten(name).slice(c.length)));
  if (callsign || reserved.includes(key) || blockedNames.includes(key) ||
    blockedParts.some(part => key.includes(part) || single(key).includes(single(part)))) return "That name isn't available.";
  return null;
}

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
    if (!['/start', '/score', '/leaderboard', '/name'].includes(path)) return reply(null, 404);
    const key = request.headers.get('CF-Connecting-IP') || 'local';
    if (!(await env.REQUESTS.limit({ key })).success) return reply(null, 429);
    const board = env.SCORES.getByName('global');
    if (request.method === 'GET' && path === '/leaderboard') return reply(await board.standings(''));
    if (request.method !== 'POST') return reply(null, 405);
    const size = Number(request.headers.get('Content-Length'));
    if (request.headers.get('Content-Type') !== 'application/json' || !size || size > 512) return reply(null, 400);
    const data = await request.json().catch(() => null);
    if (typeof data?.player !== 'string' || !uuid.test(data.player)) return reply(null, 400);
    const { player, run, score, kills = 0, sets = [], quit } = data;
    if (path === '/leaderboard') return reply(await board.standings(player));
    if (path === '/start') return reply(await board.start(player));
    if (path === '/name') {
      if (typeof data.name !== 'string') return reply(null, 400);
      return reply(await board.rename(player, data.name.trim().replace(/\s+/g, ' ')));
    }
    if (typeof run !== 'string' || !uuid.test(run) || !Number.isSafeInteger(score) || score < 1 ||
        !Number.isSafeInteger(kills) || kills < 0 || !Array.isArray(sets)) return reply(null, 400);
    const result = await board.finish(player, run, score, kills, sets, quit === true);
    return result ? reply(result) : reply(null, 409);
  }
};

export class Leaderboard extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS ${runsTable} (id TEXT PRIMARY KEY, player TEXT, started INTEGER);
      CREATE INDEX IF NOT EXISTS by_start_${season} ON ${runsTable}(started);
      CREATE TABLE IF NOT EXISTS ${scoresTable} (player TEXT PRIMARY KEY, score INTEGER, posted INTEGER);
      CREATE INDEX IF NOT EXISTS by_score_${season} ON ${scoresTable}(score DESC, posted);
      CREATE TABLE IF NOT EXISTS kills (id INTEGER PRIMARY KEY, player TEXT UNIQUE, kills INTEGER, posted INTEGER);
      CREATE INDEX IF NOT EXISTS by_kills ON kills(kills DESC, posted);
      CREATE TABLE IF NOT EXISTS badges (player TEXT PRIMARY KEY, sets INTEGER);
      CREATE TABLE IF NOT EXISTS names (player TEXT PRIMARY KEY, name TEXT, key TEXT UNIQUE);
    `);
  }

  start(player) {
    const run = crypto.randomUUID();
    const now = Date.now();
    this.sql.exec(`DELETE FROM ${runsTable} WHERE started < ?`, now - 86400000);
    this.sql.exec(`INSERT INTO ${runsTable} VALUES (?, ?, ?)`, run, player, now);
    return { run };
  }

  finish(player, run, score, kills, sets, quit) {
    const now = Date.now();
    // One result per start. Scores are in hundredths. Allow for the outbound start request.
    const [ticket] = this.sql.exec(`DELETE FROM ${runsTable} WHERE id = ? AND player = ? RETURNING started`, run, player);
    if (!ticket || now - ticket.started > 86400000 || score * 10 > now - ticket.started + 2000) return null;
    // Abandoned runs add their kills but don't set a time.
    if (!quit) {
      this.sql.exec(`
        INSERT INTO ${scoresTable} AS scores VALUES (?, ?, ?)
        ON CONFLICT(player) DO UPDATE SET score = excluded.score, posted = excluded.posted
        WHERE excluded.score > scores.score
      `, player, score, now);
    }
    // Ignore totals no real run could reach in its time.
    if (kills && kills <= 50 + score * maxKillRate / 100) {
      this.sql.exec(`
        INSERT INTO kills (player, kills, posted) VALUES (?, ?, ?)
        ON CONFLICT(player) DO UPDATE SET kills = kills.kills + excluded.kills, posted = excluded.posted
      `, player, kills, now);
    }
    const earned = elements.reduce((bits, element, i) => bits | (sets.includes(element) << i), 0);
    if (earned) {
      this.sql.exec(`
        INSERT INTO badges VALUES (?, ?) ON CONFLICT(player) DO UPDATE SET sets = badges.sets | excluded.sets
      `, player, earned);
    }
    return this.standings(player);
  }

  rename(player, name) {
    const error = nameError(name);
    if (error) return { error };
    // Only ranked players can claim a name, so nobody can reserve names in bulk without playing.
    const ranked = this.sql.exec(`
      SELECT 1 FROM ${scoresTable} WHERE player = ? UNION ALL SELECT 1 FROM kills WHERE player = ?
    `, player, player).toArray().length;
    if (!ranked) return { error: 'Finish a run first.' };
    const key = nameKey(name);
    if (this.sql.exec('SELECT 1 FROM names WHERE key = ? AND player <> ?', key, player).toArray().length) {
      return { error: 'That name, or one too similar, is taken.' };
    }
    this.sql.exec(`
      INSERT INTO names VALUES (?, ?, ?)
      ON CONFLICT(player) DO UPDATE SET name = excluded.name, key = excluded.key
    `, player, name, key);
    return this.standings(player);
  }

  standings(player) {
    const top = this.sql.exec(`
      SELECT scores.rowid AS id, score, name, sets, scores.player = ? AS mine
      FROM ${scoresTable} AS scores LEFT JOIN names ON names.player = scores.player
      LEFT JOIN badges ON badges.player = scores.player
      ORDER BY score DESC, posted, scores.rowid LIMIT 10
    `, player).toArray();
    const rows = top.map((entry, i) => this.entry(entry, i + 1));
    const [me] = this.sql.exec(`
      SELECT scores.rowid AS id, score, posted, name, sets, 1 AS mine
      FROM ${scoresTable} AS scores LEFT JOIN names ON names.player = scores.player
      LEFT JOIN badges ON badges.player = scores.player WHERE scores.player = ?
    `, player);
    if (me && !rows.some(row => row.mine)) {
      const { rank } = this.sql.exec(`
        SELECT 1 + COUNT(*) AS rank FROM ${scoresTable}
        WHERE score > ? OR (score = ? AND (posted, rowid) < (?, ?))
      `, me.score, me.score, me.posted, me.id).one();
      rows.push(this.entry(me, rank));
    }
    return { rows, kills: this.killStandings(player) };
  }

  // Lifetime kills, kept when best times are reset.
  killStandings(player) {
    const select = `
      SELECT scores.rowid AS id, kills.id AS rookie, kills, kills.posted, name, sets, kills.player = ? AS mine
      FROM kills LEFT JOIN names ON names.player = kills.player
      LEFT JOIN badges ON badges.player = kills.player
      LEFT JOIN ${scoresTable} AS scores ON scores.player = kills.player
    `;
    const rows = this.sql.exec(select + 'ORDER BY kills DESC, kills.posted, kills.id LIMIT 10', player).toArray()
      .map((entry, i) => this.entry(entry, i + 1));
    const [me] = this.sql.exec(select + 'WHERE kills.player = ?', player, player);
    if (me && !rows.some(row => row.mine)) {
      const { rank } = this.sql.exec(`
        SELECT 1 + COUNT(*) AS rank FROM kills WHERE kills > ? OR (kills = ? AND (posted, id) < (?, ?))
      `, me.kills, me.kills, me.posted, me.rookie).one();
      rows.push(this.entry(me, rank));
    }
    return rows;
  }

  entry({ id, rookie, score, kills, name, sets, mine }, rank) {
    const named = !!name && !nameError(name);
    // Someone with kills but no finished run is a Rookie until they set a time.
    if (!named) name = (id ? callsigns[(id - 1) % callsigns.length] : 'Rookie') + ' ' + String(id || rookie).padStart(3, '0');
    return { rank, name, named, score, kills, sets: elements.filter((_, i) => sets >> i & 1), mine: !!mine };
  }
}
