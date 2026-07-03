# Publishing `@meenoey/client` to npm

คู่มือ publish package นี้ขึ้น npm registry

---

## สิ่งที่ต้องมีก่อน

1. **บัญชี npm** — สมัครที่ [https://www.npmjs.com/signup](https://www.npmjs.com/signup)
2. **npm org `@meenoey`** — scoped package ต้องสร้าง organization ก่อน (ฟรีสำหรับ public package)
3. **MoodengSQL repo** (optional) — ถ้าจะวาง package ใน monorepo ที่ `packages/meenoey`

---

## โครงสร้าง folder (หลัง refactor)

```
meenoey/
├── src/
│   ├── index.ts              # public API
│   ├── client/               # createPool, ping, withTransaction
│   ├── config/               # env parsing, SSL, merge
│   ├── constants/            # MOODENG_DEFAULTS, ENV_KEYS
│   ├── capabilities/         # SUPPORTED_SQL, assertSupportedSql
│   ├── errors/               # mapPgError
│   └── types/                # TypeScript types
├── tests/unit/               # unit tests (vitest)
├── examples/                 # smoke-test.mjs
├── docs/                     # เอกสารเพิ่มเติม
├── dist/                     # build output (publish แค่นี้ + README/LICENSE)
├── package.json
├── tsconfig.build.json
└── README.md
```

---

## Step 1 — สร้าง npm organization

1. Login [npmjs.com](https://www.npmjs.com)
2. ไป **Organizations → Create Organization**
3. ตั้งชื่อ: **`meenoey`**
4. เลือก **Unlimited public packages** (ฟรี)

> ถ้าไม่สร้าง org จะ publish scoped package `@meenoey/client` ไม่ได้

---

## Step 2 — เตรียม package ในเครื่อง

```bash
cd /home/arizkami/yuuma/meenoey

# ติดตั้ง dependencies
npm install

# ตรวจ build + tests
npm run build
npm test
npm run typecheck
```

### ดูว่า npm จะ publish อะไรบ้าง (dry run)

```bash
npm pack --dry-run
```

ควรเห็นแค่:
- `dist/**`
- `README.md`
- `LICENSE`
- `CHANGELOG.md`

**ไม่ควรมี** `src/`, `tests/`, `examples/` (กำหนดใน `files` ของ package.json แล้ว)

---

## Step 3 — Login npm CLI

```bash
npm login
```

ใส่:
- Username
- Password
- Email
- OTP (ถ้าเปิด 2FA)

ตรวจสอบ:

```bash
npm whoami
```

---

## Step 4 — Publish ครั้งแรก

```bash
cd /home/arizkami/yuuma/meenoey
npm publish --access public
```

`--access public` **จำเป็น** สำหรับ scoped package (`@meenoey/...`) ไม่งั้นจะเป็น private (เสียเงิน)

สครipt `prepublishOnly` จะรัน `build` + `test` ให้อัตโนมัติก่อน publish

---

## Step 5 — ตรวจหลัง publish

```bash
npm view @meenoey/client
```

หรือเปิด: [https://www.npmjs.com/package/@meenoey/client](https://www.npmjs.com/package/@meenoey/client)

ทดสอบติดตั้งในโปรเจกต์ใหม่:

```bash
mkdir /tmp/meenoey-test && cd /tmp/meenoey-test
npm init -y
npm install @meenoey/client pg
node --input-type=module -e "import { MOODENG_DEFAULTS } from '@meenoey/client'; console.log(MOODENG_DEFAULTS)"
```

---

## อัปเดต version ครั้งถัดไป

ใช้ [semver](https://semver.org/):

| การเปลี่ยนแปลง | คำสั่ง |
|----------------|--------|
| bug fix | `npm version patch` |
| feature ใหม่ (ไม่ breaking) | `npm version minor` |
| breaking change | `npm version major` |

แล้ว publish อีกครั้ง:

```bash
npm version patch   # 0.1.0 → 0.1.1
npm publish --access public
git push && git push --tags   # ถ้าใช้ git
```

อัปเดต `CHANGELOG.md` ทุกครั้ง

---

## CI/CD (GitHub Actions) — optional

สร้าง `.github/workflows/publish.yml` ใน repo:

```yaml
name: Publish npm

on:
  release:
    types: [published]

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          registry-url: https://registry.npmjs.org
      - run: npm ci
      - run: npm test
      - run: npm publish --access public
        working-directory: packages/meenoey
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

สร้าง **NPM Token** ที่ npmjs.com → Access Tokens → Granular Access Token (publish ได้แค่ `@meenoey`)

---

## Troubleshooting

| ปัญหา | วิธีแก้ |
|-------|---------|
| `402 Payment Required` | ใส่ `--access public` |
| `403 Forbidden` | ยังไม่มีสิทธิ์ใน org `@meenoey` — เชิญ account เข้า org |
| `403 You cannot publish over the previously published versions` | bump version ด้วย `npm version patch` |
| `ENEEDAUTH` | รัน `npm login` ใหม่ |
| package ใหญ่เกิน | ตรวจว่า `files` ไม่รวม `node_modules` / `src` |

---

## สรุปคำสั่ง (copy-paste)

```bash
# one-time setup
npm login
# สร้าง org "meenoey" บน npmjs.com

# ทุกครั้งที่ publish
cd /home/arizkami/yuuma/meenoey
npm run build && npm test
npm publish --access public

# user ติดตั้ง
npm install @meenoey/client pg
```
