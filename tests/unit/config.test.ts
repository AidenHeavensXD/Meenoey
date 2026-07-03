import { describe, expect, it } from 'vitest';
import { MOODENG_DEFAULTS } from '../../src/constants/index.js';
import { resolveConfig, resolveConfigFromEnv } from '../../src/config/index.js';

describe('resolveConfigFromEnv', () => {
  it('reads MOODENG_URL (MoodengSQL server convention)', () => {
    const config = resolveConfigFromEnv({
      MOODENG_URL: 'postgres://moodeng:pass@127.0.0.1:5432/moodeng?sslmode=require',
    });
    expect(config.connectionString).toContain('127.0.0.1');
    expect(config.ssl).toEqual({ rejectUnauthorized: true });
  });

  it('reads MEENOEY_URL as package alias', () => {
    const config = resolveConfigFromEnv({
      MEENOEY_URL: 'postgres://user:pass@127.0.0.1:5432/db?sslmode=require',
    });
    expect(config.connectionString).toContain('127.0.0.1');
  });

  it('falls back to DATABASE_URL', () => {
    const config = resolveConfigFromEnv({
      DATABASE_URL: 'postgres://user:pass@localhost:5432/app',
    });
    expect(config.host).toBe('localhost');
  });

  it('prefers MOODENG_URL over MEENOEY_URL', () => {
    const config = resolveConfigFromEnv({
      MOODENG_URL: 'postgres://moodeng:a@127.0.0.1:5432/moodeng',
      MEENOEY_URL: 'postgres://other:b@10.0.0.1:5432/other',
    });
    expect(config.user).toBe('moodeng');
  });

  it('reads MOODENG_PASSWORD (same env as MoodengSQL server)', () => {
    const config = resolveConfigFromEnv({ MOODENG_PASSWORD: 'secret' });
    expect(config).toMatchObject({ ...MOODENG_DEFAULTS, password: 'secret' });
  });

  it('reads discrete MOODENG_* vars', () => {
    const config = resolveConfigFromEnv({
      MOODENG_HOST: '10.0.0.1',
      MOODENG_PORT: '5433',
      MOODENG_USER: 'moodeng',
      MOODENG_PASSWORD: 'secret',
      MOODENG_SSL: 'disable',
    });
    expect(config).toMatchObject({
      host: '10.0.0.1',
      port: 5433,
      user: 'moodeng',
      password: 'secret',
      ssl: false,
    });
  });
});

describe('resolveConfig', () => {
  it('applies defaults then override', () => {
    const config = resolveConfig({ user: 'app', max: 5 }, {});
    expect(config).toMatchObject({
      host: MOODENG_DEFAULTS.host,
      port: MOODENG_DEFAULTS.port,
      user: 'app',
      max: 5,
    });
  });
});
