# UI, Theme, GSAP, dan Lenis

## shadcn/ui

Konfigurasi shadcn ada di:

```text
components.json
```

Komponen UI ada di:

```text
src/components/ui
```

Tambah komponen baru:

```bash
npx shadcn@latest add calendar popover command
```

Gunakan import:

```tsx
import { Button } from "@/components/ui/button"
```

## Dark Mode dan Light Mode

Provider theme ada di:

```text
src/components/providers/theme-provider.tsx
```

Toggle theme ada di:

```text
src/components/layout/theme-toggle.tsx
```

Token warna ada di:

```text
src/app/globals.css
```

Ubah warna dengan mengganti CSS variables di `:root` dan `.dark`.

## Sonner Toast

`Toaster` sudah dipasang di `AppProviders`.

```tsx
"use client"

import { toast } from "sonner"

toast.success("Data berhasil disimpan")
```

## Lenis

Lenis aktif global di:

```text
src/components/providers/lenis-provider.tsx
```

Jika halaman tertentu tidak perlu smooth scroll, ubah provider atau buat opsi per layout.

## GSAP

GSAP sudah terpasang. Hook helper ada di:

```text
src/hooks/use-gsap.ts
```

Contoh:

```tsx
"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGsap } from "@/hooks/use-gsap"

export function AnimatedPanel() {
  const ref = useRef<HTMLDivElement>(null)

  useGsap(() => {
    gsap.from(ref.current, {
      opacity: 0,
      y: 16,
      duration: 0.4,
      ease: "power2.out",
    })
  }, [])

  return <div ref={ref}>Panel</div>
}
```

## Prinsip UI

- Simpan layout global di `components/layout`.
- Simpan komponen domain di `features/<feature>/components`.
- Simpan komponen primitive di `components/ui`.
- Jangan edit package shadcn langsung di `node_modules`.
- Jika komponen shadcn perlu custom permanen, edit file di `src/components/ui`.
