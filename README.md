# @meenoey/client

Official Node.js client for **[MoodengSQL](https://github.com/AidenHeavensXD/MoodengSQL)** — PostgreSQL wire protocol, built on [`pg`](https://node-postgres.com/).

| | ชื่อ |
|---|------|
| **Database** | MoodengSQL |
| **Package** | `@meenoey/client` (install from GitHub) |

## Install

ต้องติดตั้ง **`pg`** คู่กันเสมอ (peer dependency)

### npm

```bash
npm install github:AidenHeavensXD/meenoey pg
```

### bun

```bash
bun add github:AidenHeavensXD/meenoey pg
```

### yarn / pnpm

```bash
yarn add github:AidenHeavensXD/meenoey pg
pnpm add github:AidenHeavensXD/meenoey pg
```

### ใส่ใน `package.json`

```json
{
  "dependencies": {
    "@meenoey/client": "github:AidenHeavensXD/meenoey",
    "pg": "^8.13.0"
  }
}
```

pin branch หรือ tag:

```json
"@meenoey/client": "github:AidenHeavensXD/meenoey#main"
"@meenoey/client": "github:AidenHeavensXD/meenoey#v0.1.0"
```

### ติดตั้งจาก path (local dev)

```bash
npm install ../meenoey pg
# หรือ
npm link ../meenoey && npm install pg
```

> npm จะ clone repo แล้วรัน `prepare` → build TypeScript ให้อัตโนมัติ

## Quick start

```typescript
import { createPoolFromEnv, ping } from '@meenoey/client';

const pool = createPoolFromEnv();
await ping(pool);

const { rows } = await pool.query('SELECT * FROM users WHERE id = $1', [1]);
await pool.end();
```

```bash
# MoodengSQL server
MOODENG_PASSWORD=secret moodengsql serve

# client env
export MOODENG_PASSWORD=secret
```

## Environment variables

| Variable | Notes |
|----------|-------|
| `MOODENG_URL` | Preferred connection string |
| `MOODENG_PASSWORD` | Same as MoodengSQL server |
| `MOODENG_HOST` / `MOODENG_PORT` | Default `127.0.0.1:5432` |
| `MEENOEY_*` | Package alias for `MOODENG_*` |
| `DATABASE_URL` | Heroku/Railway fallback |

## API

| Export | Description |
|--------|-------------|
| `createPool(config?)` | Connection pool with MoodengSQL defaults |
| `createPoolFromEnv(override?)` | Pool from env |
| `createClient(config?)` | Single connection |
| `createClientFromEnv(override?)` | Client from env |
| `ping(pool)` | Health check |
| `withTransaction(pool, fn)` | BEGIN/COMMIT/ROLLBACK |
| `resolveConfig(override?, env?)` | Defaults + env + override |
| `mapPgError(err)` | Map `pg` errors |
| `assertSupportedSql(sql)` | Client-side SQL guard |
| `SUPPORTED_SQL` | Compatibility matrix |
| `MOODENG_DEFAULTS` | `{ host: '127.0.0.1', port: 5432 }` |

## Development

```bash
git clone https://github.com/AidenHeavensXD/meenoey.git
cd meenoey
npm install
npm test
npm run build
MOODENG_PASSWORD=secret npm run smoke
```

## Push to GitHub (maintainer)

```bash
git remote add origin git@github.com:AidenHeavensXD/meenoey.git
git push -u origin main
```

See **[docs/INSTALL.md](./docs/INSTALL.md)** for more install options.

## License

MIT
