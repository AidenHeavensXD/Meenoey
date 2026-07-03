import pg from 'pg';
import { PING_QUERY } from '../constants/index.js';
import { resolveConfig } from '../config/index.js';
import type {
  MeenoeyClient,
  MeenoeyConfig,
  MeenoeyPool,
  MeenoeyPoolClient,
} from '../types/index.js';

export function createPool(config?: MeenoeyConfig): MeenoeyPool {
  return new pg.Pool(resolveConfig(config));
}

export function createPoolFromEnv(override?: MeenoeyConfig): MeenoeyPool {
  return createPool(override);
}

export async function createClient(config?: MeenoeyConfig): Promise<MeenoeyClient> {
  const client = new pg.Client(resolveConfig(config));
  await client.connect();
  return client;
}

export async function createClientFromEnv(
  override?: MeenoeyConfig,
): Promise<MeenoeyClient> {
  return createClient(override);
}

export async function ping(pool: MeenoeyPool): Promise<void> {
  await pool.query(PING_QUERY);
}

export async function withTransaction<T>(
  pool: MeenoeyPool,
  fn: (client: MeenoeyPoolClient) => Promise<T>,
): Promise<T> {
  const client = await pool.connect();
  let inTransaction = false;

  try {
    await client.query('BEGIN');
    inTransaction = true;
    const result = await fn(client);
    await client.query('COMMIT');
    inTransaction = false;
    return result;
  } catch (err) {
    if (inTransaction) {
      await client.query('ROLLBACK').catch(() => undefined);
    }
    throw err;
  } finally {
    client.release();
  }
}
