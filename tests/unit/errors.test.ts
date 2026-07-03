import { describe, expect, it } from 'vitest';
import { DatabaseError } from 'pg';
import { mapPgError, MeenoeyErrorCode } from '../../src/errors/index.js';

describe('mapPgError', () => {
  it('maps duplicate key errors', () => {
    const err = new DatabaseError('duplicate key value violates unique constraint', 0, 'error');
    expect(mapPgError(err).code).toBe(MeenoeyErrorCode.DUPLICATE_KEY);
  });

  it('maps auth failures', () => {
    const err = new DatabaseError('authentication failed for user', 0, 'error');
    expect(mapPgError(err).code).toBe(MeenoeyErrorCode.AUTH_FAILED);
  });

  it('maps TLS required errors', () => {
    const err = new DatabaseError('SSL required', 0, 'error');
    expect(mapPgError(err).code).toBe(MeenoeyErrorCode.TLS_REQUIRED);
  });

  it('defaults to QUERY_FAILED', () => {
    const err = new DatabaseError('syntax error at or near', 0, 'error');
    expect(mapPgError(err).code).toBe(MeenoeyErrorCode.QUERY_FAILED);
  });
});
