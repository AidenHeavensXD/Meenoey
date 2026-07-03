import { parse } from 'pg-connection-string';
import { ENV_KEYS, MOODENG_DEFAULTS } from '../constants/index.js';
import type { MeenoeyConfig } from '../types/index.js';
import { parseSslMode } from './ssl.js';

export function envFirst(
  env: NodeJS.ProcessEnv,
  keys: readonly string[],
): string | undefined {
  for (const key of keys) {
    const value = env[key];
    if (value) return value;
  }
  return undefined;
}

function configFromConnectionString(connectionString: string): MeenoeyConfig {
  const parsed = parse(connectionString);
  const config: MeenoeyConfig = { connectionString };

  if (parsed.host) config.host = parsed.host;
  if (parsed.port) config.port = Number(parsed.port);
  if (parsed.user) config.user = parsed.user;
  if (parsed.password) config.password = parsed.password;
  if (parsed.database) config.database = parsed.database;

  const sslmode = typeof parsed.sslmode === 'string' ? parsed.sslmode : undefined;
  const ssl = parseSslMode(sslmode);
  if (ssl !== undefined) config.ssl = ssl;

  return config;
}

/**
 * Read connection config from env.
 *
 * URL priority: MOODENG_URL → MEENOEY_URL → DATABASE_URL
 * Field priority: MOODENG_* → MEENOEY_*
 */
export function resolveConfigFromEnv(
  env: NodeJS.ProcessEnv = process.env,
): MeenoeyConfig {
  const connectionString = envFirst(env, ENV_KEYS.url);
  if (connectionString) {
    return mergeConfig(MOODENG_DEFAULTS, configFromConnectionString(connectionString));
  }

  const config: MeenoeyConfig = { ...MOODENG_DEFAULTS };

  const host = envFirst(env, ENV_KEYS.host);
  if (host) config.host = host;

  const port = envFirst(env, ENV_KEYS.port);
  if (port) config.port = Number(port);

  const user = envFirst(env, ENV_KEYS.user);
  if (user) config.user = user;

  const password = envFirst(env, ENV_KEYS.password);
  if (password) config.password = password;

  const database = envFirst(env, ENV_KEYS.database);
  if (database) config.database = database;

  const ssl = parseSslMode(envFirst(env, ENV_KEYS.ssl));
  if (ssl !== undefined) config.ssl = ssl;

  return config;
}

export function mergeConfig(
  base: MeenoeyConfig,
  override?: MeenoeyConfig,
): MeenoeyConfig {
  if (!override) return { ...base };
  return { ...base, ...override };
}

/** Merge MoodengSQL defaults → env → explicit override. */
export function resolveConfig(
  override?: MeenoeyConfig,
  env: NodeJS.ProcessEnv = process.env,
): MeenoeyConfig {
  return mergeConfig(mergeConfig(MOODENG_DEFAULTS, resolveConfigFromEnv(env)), override);
}

export { parseSslMode } from './ssl.js';
