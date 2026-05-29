# Maintenance

## Checklist Harian

```bash
npm run lint
npm run typecheck
npm run build
```

## Audit Dependency

```bash
npm audit --audit-level=moderate
```

Jika ada audit warning dari dependency framework yang belum punya patch stabil, cek rilis terbaru package terkait sebelum menjalankan `npm audit fix --force`.

## Update Dependency

Lihat package outdated:

```bash
npm outdated
```

Update minor/patch:

```bash
npm update
```

Untuk major update, baca changelog dulu. Next.js, React, Tailwind, dan shadcn bisa punya breaking change.

## Format dan Lint

```bash
npm run format
npm run lint
```

## Build Production

```bash
npm run build
npm run start
```

## Menambah Feature Baru

Gunakan pola:

```text
src/features/<feature>/
  api/
  components/
  hooks/
  types.ts
```

Route tetap di `src/app`, logic feature di `src/features`.

## Naming

- Component: `PascalCase`
- File component: `kebab-case.tsx`
- Hook: `use-something.ts`
- API function: `getUsers`, `createUser`, `updateUser`
- Query key: `queryKeys.users.list()`

## Environment

Jangan commit `.env.local`. Commit hanya `.env.example`.

Jika menambah env baru:

1. Tambahkan ke `.env.example`.
2. Tambahkan pembacaan di `src/lib/config.ts` jika dipakai client.
3. Pakai prefix `NEXT_PUBLIC_` hanya untuk value yang aman dibaca browser.

## Deploy

Untuk Vercel:

```bash
npm run build
```

Pastikan environment berikut diisi di dashboard deploy:

```text
NEXT_PUBLIC_APP_NAME
NEXT_PUBLIC_APP_URL
NEXT_PUBLIC_API_BASE_URL
```

## Debug Umum

- Hydration mismatch theme: pastikan `suppressHydrationWarning` ada di `<html>` dan theme toggle menunggu mounted state.
- API terkena CORS: pastikan backend mengizinkan origin frontend.
- Query tidak refresh: panggil `queryClient.invalidateQueries`.
- Table tidak filter: pastikan `filterColumn` cocok dengan `accessorKey`.
- Shadcn component baru tidak styled: pastikan import CSS tetap ada di `src/app/globals.css`.
