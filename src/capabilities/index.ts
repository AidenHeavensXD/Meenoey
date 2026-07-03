import { MeenoeyError, MeenoeyErrorCode } from '../types/index.js';

/** Readonly compatibility notes for MoodengSQL server v0.1 */
export const SUPPORTED_SQL = {
  works: [
    'Simple query (pool.query)',
    'Extended query with $1, $2 parameters',
    'BEGIN / COMMIT / ROLLBACK transactions',
    'INSERT ... ON CONFLICT DO UPDATE',
    'SCRAM-SHA-256 auth',
    'TLS (ssl: true)',
    'Connection pooling',
  ],
  partial: [
    'ORMs (Drizzle, Knex) — only if generated SQL stays in subset',
    'Prisma — experimental, not recommended for production',
    'Prepared statement reuse — per connection only',
  ],
  notSupported: [
    'COPY',
    'LISTEN / NOTIFY',
    'Server-side cursors',
    'Multiple result sets',
    'MD5 auth (use SCRAM)',
    'Full pg_catalog',
    'PL/pgSQL, triggers, views',
    'SAVEPOINT / nested transactions',
  ],
} as const;

const UNSUPPORTED_PATTERNS: ReadonlyArray<{ pattern: RegExp; reason: string }> = [
  { pattern: /\bCOPY\b/i, reason: 'COPY is not supported' },
  { pattern: /\bLISTEN\b/i, reason: 'LISTEN is not supported' },
  { pattern: /\bNOTIFY\b/i, reason: 'NOTIFY is not supported' },
  { pattern: /\bSAVEPOINT\b/i, reason: 'SAVEPOINT is not supported' },
];

export function assertSupportedSql(sql: string): void {
  for (const { pattern, reason } of UNSUPPORTED_PATTERNS) {
    if (pattern.test(sql)) {
      throw new MeenoeyError(
        MeenoeyErrorCode.UNSUPPORTED_SQL,
        `Unsupported SQL: ${reason}`,
      );
    }
  }
}
