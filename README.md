# Next.js Starter Pack

Starter pack frontend Next.js lengkap untuk dashboard, admin panel, SaaS internal, atau frontend API. Sudah memakai TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, TanStack Table, dark mode/light mode, GSAP, Lenis, dan API helper.

## Fitur

- Next.js App Router + TypeScript strict
- Tailwind CSS v4
- shadcn/ui penting sudah terpasang: button, input, form helper, card, badge, table, dialog, sheet, dropdown, tabs, select, checkbox, switch, tooltip, skeleton, alert, sonner
- Dark mode, light mode, dan system theme via `next-themes`
- TanStack Query untuk caching API
- TanStack Table untuk tabel data
- API fetch wrapper dengan typed response dan typed error
- Route handler contoh: `/api/health` dan `/api/users`
- GSAP dan Lenis sudah siap dipakai saat diperlukan
- Struktur folder feature-based agar mudah scale
- Dokumentasi tambah halaman, tambah API, data fetching, UI, dan maintenance

## Mulai Cepat

```bash
cp .env.example .env.local
npm install
npm run dev
```

App berjalan di `http://localhost:3000`.

## Script

```bash
npm run dev           # jalankan development server
npm run build         # build production
npm run start         # jalankan hasil build
npm run lint          # ESLint
npm run typecheck     # TypeScript check
npm run format        # format semua file
npm run format:check  # cek format
```

## Environment

```env
NEXT_PUBLIC_APP_NAME="Next.js Starter Pack"
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_BASE_URL=
```

Kosongkan `NEXT_PUBLIC_API_BASE_URL` untuk memakai route handler lokal `/api`. Isi dengan backend API jika ingin terhubung ke backend eksternal, misalnya:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api/v1
```

## Struktur Folder

```text
src/
  app/
    api/                  # route handler Next.js
    layout.tsx            # root layout
    page.tsx              # dashboard contoh
    loading.tsx           # loading route
    not-found.tsx         # 404
  components/
    layout/               # shell, header, nav, theme toggle
    providers/            # theme, query, lenis provider
    tables/               # reusable TanStack table
    ui/                   # shadcn/ui components
  features/
    dashboard/            # contoh dashboard widgets
    users/                # contoh API + query + table
  hooks/                  # hooks reusable
  lib/
    api/                  # apiFetch, query keys, response helper
    config.ts             # app config dari env
docs/
  add-page.md
  api.md
  data-fetching.md
  ui-theme-animation.md
  maintenance.md
```

## Contoh Yang Sudah Ada

- Dashboard di `/`
- Health API di `/api/health`
- Users API di `/api/users`
- Users table memakai TanStack Query + TanStack Table
- Theme toggle di kanan atas
- Smooth scroll Lenis aktif global

## Panduan Lanjutan

- Tambah halaman: `docs/add-page.md`
- Tambah API dan koneksi backend: `docs/api.md`
- TanStack Query/Table: `docs/data-fetching.md`
- shadcn, theme, GSAP, Lenis: `docs/ui-theme-animation.md`
- Maintenance: `docs/maintenance.md`

## Catatan Integrasi Backend

Jika dipasangkan dengan backend starter pack Node.js kemarin:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api/v1
```

Lalu panggil endpoint backend dengan:

```ts
import { apiFetch } from "@/lib/api/client"

const users = await apiFetch("/users", {
  token: accessToken,
})
```
