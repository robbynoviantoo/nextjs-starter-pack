# Menambah Halaman

Project ini memakai Next.js App Router. Route dibuat dari folder di `src/app`.

## Halaman Biasa

Buat file:

```text
src/app/reports/page.tsx
```

Contoh:

```tsx
import { AppShell } from "@/components/layout/app-shell"

export default function ReportsPage() {
  return (
    <AppShell>
      <section className="space-y-2">
        <h1 className="text-2xl font-semibold">Reports</h1>
        <p className="text-sm text-muted-foreground">Isi halaman reports.</p>
      </section>
    </AppShell>
  )
}
```

URL-nya menjadi:

```text
/reports
```

## Nested Route

```text
src/app/settings/profile/page.tsx
```

URL:

```text
/settings/profile
```

## Loading dan Error State

Untuk loading khusus halaman:

```text
src/app/reports/loading.tsx
```

Untuk error boundary khusus halaman:

```text
src/app/reports/error.tsx
```

`error.tsx` harus client component:

```tsx
"use client"

import { Button } from "@/components/ui/button"

export default function ReportsError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-destructive">Gagal membuka reports.</p>
      <Button onClick={reset}>Coba lagi</Button>
    </div>
  )
}
```

## Metadata Halaman

```tsx
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Reports",
  description: "Report dashboard",
}
```

## Pola Folder Feature

Untuk fitur besar, pisahkan UI dan data ke `src/features`.

```text
src/features/reports/
  api/reports.ts
  components/reports-table.tsx
  components/report-filters.tsx
  types.ts
```

Halaman di `src/app` sebaiknya tipis: susun layout dan panggil component dari `features`.
