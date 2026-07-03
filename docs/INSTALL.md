# Install from GitHub

`@meenoey/client` ติดตั้งจาก GitHub โดยตรง ไม่ต้อง publish npm

---

## วิธีที่ 1 — CLI (แนะนำ)

```bash
npm install github:AidenHeavensXD/meenoey pg
```

```bash
bun add github:AidenHeavensXD/meenoey pg
```

---

## วิธีที่ 2 — `package.json`

```json
{
  "dependencies": {
    "@meenoey/client": "github:AidenHeavensXD/meenoey",
    "pg": "^8.13.0"
  }
}
```

จากนั้น `npm install`

### Pin version / branch

```json
"@meenoey/client": "github:AidenHeavensXD/meenoey#main"
"@meenoey/client": "github:AidenHeavensXD/meenoey#v0.1.0"
"@meenoey/client": "git+https://github.com/AidenHeavensXD/meenoey.git#v0.1.0"
```

---

## วิธีที่ 3 — Local path

```bash
npm install /path/to/meenoey pg
```

```json
"@meenoey/client": "file:../meenoey"
```

---

## วิธีที่ 4 — npm link (dev)

```bash
cd /path/to/meenoey && npm link
cd /path/to/your-app && npm link @meenoey/client && npm install pg
```

---

## ใช้งาน

```typescript
import { createPoolFromEnv, ping } from '@meenoey/client';

const pool = createPoolFromEnv();
await ping(pool);
await pool.end();
```

---

## Maintainer — อัปโหลด GitHub ครั้งแรก

```bash
cd ~/yuuma/meenoey

# 1. สร้าง repo บน GitHub: https://github.com/new
#    ชื่อ: meenoey
#    Public, ไม่ต้อง add README (มีใน local แล้ว)

git init
git add .
git commit -m "feat: initial @meenoey/client for MoodengSQL"
git branch -M main
git remote add origin git@github.com:AidenHeavensXD/meenoey.git
git push -u origin main

# 2. (optional) tag release
git tag v0.1.0
git push origin v0.1.0
```

---

## Troubleshooting

| ปัญหา | วิธีแก้ |
|-------|---------|
| `Cannot find module '@meenoey/client'` | รัน `npm install` ใหม่ — ต้องมี `prepare` build |
| `Cannot find module 'pg'` | `npm install pg` |
| build fail ตอน install | ต้องมี Node >= 18 + network สำหรับ clone |
| อยาก skip build | clone แล้ว `npm run build` manual ก่อน link |
