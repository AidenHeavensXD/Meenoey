import type { MeenoeyConfig } from '../types/index.js';

/** Defaults matching MoodengSQL server (`moodeng-server/src/config.rs`). */
export const MOODENG_DEFAULTS: Readonly<MeenoeyConfig> = {
  host: '127.0.0.1',
  port: 5432,
};

/** Env var lookup order — MOODENG_* matches the server, MEENOEY_* is package alias. */
export const ENV_KEYS = {
  url: ['MOODENG_URL', 'MEENOEY_URL', 'DATABASE_URL'] as const,
  host: ['MOODENG_HOST', 'MEENOEY_HOST'] as const,
  port: ['MOODENG_PORT', 'MEENOEY_PORT'] as const,
  user: ['MOODENG_USER', 'MEENOEY_USER'] as const,
  password: ['MOODENG_PASSWORD', 'MEENOEY_PASSWORD'] as const,
  database: ['MOODENG_DATABASE', 'MEENOEY_DATABASE'] as const,
  ssl: ['MOODENG_SSL', 'MEENOEY_SSL'] as const,
} as const;

export const PING_QUERY = 'SELECT 1 AS ok' as const;
