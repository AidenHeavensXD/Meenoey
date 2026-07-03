#!/usr/bin/env node
/**
 * Smoke test against a running MoodengSQL server.
 *
 * Terminal 1: moodengsql serve
 * Terminal 2: MOODENG_PASSWORD=secret npm run smoke
 */
import { createPool, ping } from '../dist/index.js';

const pool = createPool({
  user: 'moodeng',
  password: process.env.MOODENG_PASSWORD ?? 'secret',
  database: 'moodeng',
});

await ping(pool);

const simple = await pool.query('SELECT 1 AS ok');
console.log('simple:', simple.rows[0]);

const param = await pool.query('SELECT $1::int AS n', [42]);
console.log('param:', param.rows[0]);

await pool.query('BEGIN');
await pool.query('CREATE TABLE IF NOT EXISTS _node_test (id INT PRIMARY KEY)');
await pool.query('INSERT INTO _node_test VALUES ($1) ON CONFLICT DO NOTHING', [1]);
await pool.query('COMMIT');

await pool.end();
console.log('@meenoey/client → MoodengSQL smoke test OK');
