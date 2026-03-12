# Nuxt 4 CMS Starter

Starter project dengan stack:

- Nuxt 4
- Tailwind CSS
- daisyUI
- PostgreSQL
- Prisma ORM

## 1) Install dependency

```bash
npm install
```

## 2) Set environment database

Copy `.env.example` ke `.env`, lalu sesuaikan `DATABASE_URL`:

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/cms?schema=public"
```

## 3) Generate client Prisma dan migrasi

```bash
npm run db:generate
npm run db:migrate -- --name init
```

## 4) Jalankan server development

```bash
npm run dev
```

## Script penting

- `npm run dev`: jalankan Nuxt local
- `npm run build`: build production
- `npm run preview`: preview hasil build
- `npm run db:generate`: generate Prisma Client
- `npm run db:migrate`: create/apply migration
- `npm run db:studio`: buka Prisma Studio

## Endpoint contoh

- `GET /api/health`: cek status koneksi Prisma ke database
