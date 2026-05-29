# API dan Backend

Project ini punya dua jalur API:

- Route handler Next.js di `src/app/api`
- Backend eksternal melalui `apiFetch`

## Route Handler Lokal

Contoh:

```text
src/app/api/users/route.ts
```

```ts
import { NextResponse } from "next/server"
import { successResponse } from "@/lib/api/response"

export function GET() {
  return NextResponse.json(successResponse([{ id: "1", name: "Admin" }]))
}
```

Endpoint:

```text
GET /api/users
```

## Fetch ke Route Lokal

Gunakan `nextApiFetch` agar request tetap ke route Next.js lokal walaupun `NEXT_PUBLIC_API_BASE_URL` diisi.

```ts
import { nextApiFetch } from "@/lib/api/client"
import type { ApiResponse } from "@/lib/api/types"

const response = await nextApiFetch<ApiResponse<User[]>>("/api/users")
```

## Fetch ke Backend Eksternal

Set `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api/v1
```

Lalu:

```ts
import { apiFetch } from "@/lib/api/client"

const profile = await apiFetch<Profile>("/auth/me", {
  token: accessToken,
})
```

## POST, PATCH, DELETE

```ts
await apiFetch("/users", {
  method: "POST",
  body: {
    name: "Budi",
    email: "budi@example.com",
  },
})
```

`apiFetch` otomatis mengubah object `body` menjadi JSON dan menambahkan `Content-Type: application/json`.

## Query Parameter

```ts
await apiFetch("/users", {
  query: {
    page: 1,
    limit: 10,
    search: "admin",
  },
})
```

## Error Handling

Jika API mengembalikan status non-2xx, `apiFetch` melempar `ApiError`.

```ts
import { ApiError } from "@/lib/api/client"

try {
  await apiFetch("/users")
} catch (error) {
  if (error instanceof ApiError) {
    console.log(error.status, error.message, error.details)
  }
}
```

## Rekomendasi

- Simpan fungsi request per fitur di `src/features/<feature>/api`.
- Simpan tipe data di `src/features/<feature>/types.ts`.
- Jangan memanggil endpoint langsung dari banyak component; buat wrapper function.
- Gunakan TanStack Query untuk request client-side yang butuh caching, refetch, loading state, dan invalidation.
