import type { Client, Pool, PoolClient, PoolConfig } from 'pg';

export type MeenoeyConfig = PoolConfig & {
  connectionString?: string;
};

export type MeenoeyPool = Pool;
export type MeenoeyClient = Client;
export type MeenoeyPoolClient = PoolClient;

export enum MeenoeyErrorCode {
  DUPLICATE_KEY = 'DUPLICATE_KEY',
  AUTH_FAILED = 'AUTH_FAILED',
  TLS_REQUIRED = 'TLS_REQUIRED',
  POOL_EXHAUSTED = 'POOL_EXHAUSTED',
  QUERY_FAILED = 'QUERY_FAILED',
  UNSUPPORTED_SQL = 'UNSUPPORTED_SQL',
}

export class MeenoeyError extends Error {
  readonly code: MeenoeyErrorCode;
  readonly cause?: unknown;

  constructor(code: MeenoeyErrorCode, message: string, cause?: unknown) {
    super(message);
    this.name = 'MeenoeyError';
    this.code = code;
    this.cause = cause;
  }
}

export function isMeenoeyError(err: unknown): err is MeenoeyError {
  return err instanceof MeenoeyError;
}
