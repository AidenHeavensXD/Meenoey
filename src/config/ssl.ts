import type { MeenoeyConfig } from '../types/index.js';

export function parseSslMode(value: string | undefined): MeenoeyConfig['ssl'] | undefined {
  if (!value) return undefined;

  switch (value.toLowerCase()) {
    case 'require':
    case 'verify-full':
    case 'verify-ca':
      return { rejectUnauthorized: true };
    case 'prefer':
    case 'allow':
      return true;
    case 'disable':
      return false;
    default:
      return undefined;
  }
}
