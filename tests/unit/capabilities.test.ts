import { describe, expect, it } from 'vitest';
import { assertSupportedSql } from '../../src/capabilities/index.js';
import { MeenoeyErrorCode } from '../../src/types/index.js';

describe('assertSupportedSql', () => {
  it('allows simple queries', () => {
    expect(() => assertSupportedSql('SELECT * FROM users')).not.toThrow();
  });

  it('rejects COPY with MeenoeyError code', () => {
    try {
      assertSupportedSql('COPY users TO STDOUT');
      expect.unreachable('should throw');
    } catch (err) {
      expect(err).toMatchObject({ code: MeenoeyErrorCode.UNSUPPORTED_SQL });
    }
  });
});
