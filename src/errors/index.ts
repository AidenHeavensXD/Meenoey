import { DatabaseError } from 'pg';
import {
  MeenoeyError,
  MeenoeyErrorCode,
  isMeenoeyError,
} from '../types/index.js';

type ErrorRule = {
  test: RegExp;
  code: MeenoeyErrorCode;
};

const PG_ERROR_RULES: readonly ErrorRule[] = [
  { test: /duplicate key/i, code: MeenoeyErrorCode.DUPLICATE_KEY },
  { test: /authentication failed/i, code: MeenoeyErrorCode.AUTH_FAILED },
  { test: /ssl required/i, code: MeenoeyErrorCode.TLS_REQUIRED },
  { test: /max_connections|too many clients/i, code: MeenoeyErrorCode.POOL_EXHAUSTED },
];

export function mapPgError(err: DatabaseError): MeenoeyError {
  const message = err.message ?? String(err);
  const rule = PG_ERROR_RULES.find(({ test }) => test.test(message));
  const code = rule?.code ?? MeenoeyErrorCode.QUERY_FAILED;
  return new MeenoeyError(code, message, err);
}

export { MeenoeyError, MeenoeyErrorCode, isMeenoeyError };
