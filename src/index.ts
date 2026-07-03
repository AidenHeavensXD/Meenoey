export {
  createPool,
  createPoolFromEnv,
  createClient,
  createClientFromEnv,
  ping,
  withTransaction,
} from './client/index.js';

export {
  mergeConfig,
  resolveConfig,
  resolveConfigFromEnv,
} from './config/index.js';

export {
  mapPgError,
  MeenoeyError,
  MeenoeyErrorCode,
  isMeenoeyError,
} from './errors/index.js';

export { SUPPORTED_SQL, assertSupportedSql } from './capabilities/index.js';

export { MOODENG_DEFAULTS, ENV_KEYS, PING_QUERY } from './constants/index.js';

export type {
  MeenoeyConfig,
  MeenoeyPool,
  MeenoeyClient,
  MeenoeyPoolClient,
} from './types/index.js';
