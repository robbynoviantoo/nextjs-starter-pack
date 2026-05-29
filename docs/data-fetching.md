# Data Fetching, Caching, dan Table

Project ini memakai TanStack Query dan TanStack Table.

## Query Client

Konfigurasi default ada di:

```text
src/lib/api/query-client.ts
```

Default saat ini:

```ts
staleTime: 60_000
gcTime: 5 * 60_000
retry: 1
refetchOnWindowFocus: false
```

Artinya data dianggap fresh selama 60 detik, lalu tetap disimpan di cache selama 5 menit.

## Query Keys

Query keys ada di:

```text
src/lib/api/query-keys.ts
```

Tambahkan key baru:

```ts
export const queryKeys = {
  products: {
    all: ["products"] as const,
    list: (filters?: Record<string, unknown>) => ["products", "list", filters ?? {}] as const,
    detail: (id: string) => ["products", "detail", id] as const,
  },
}
```

## Contoh Query

```tsx
"use client"

import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/lib/api/query-keys"
import { getProducts } from "@/features/products/api/products"

export function ProductsPanel() {
  const productsQuery = useQuery({
    queryKey: queryKeys.products.list(),
    queryFn: getProducts,
  })

  if (productsQuery.isLoading) return <p>Loading...</p>
  if (productsQuery.isError) return <p>{productsQuery.error.message}</p>

  return <pre>{JSON.stringify(productsQuery.data, null, 2)}</pre>
}
```

## Mutation dan Invalidation

```tsx
const queryClient = useQueryClient()

const createProduct = useMutation({
  mutationFn: postProduct,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.products.all })
  },
})
```

## TanStack Table

Reusable table ada di:

```text
src/components/tables/data-table.tsx
```

Columns dibuat per fitur:

```tsx
"use client"

import type { ColumnDef } from "@tanstack/react-table"
import type { Product } from "@/features/products/types"

export const productColumns: ColumnDef<Product>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "price",
    header: "Price",
  },
]
```

Pakai di component:

```tsx
<DataTable columns={productColumns} data={products} filterColumn="name" />
```

## Kapan Pakai Server Component?

Gunakan Server Component untuk data yang:

- Tidak butuh interaksi client-side
- Aman diambil di server
- Tidak butuh cache TanStack Query

Gunakan TanStack Query untuk data yang:

- Perlu refresh manual
- Perlu optimistic update
- Perlu cache antar halaman
- Perlu loading/error state client-side
- Dipakai di table, filter, dan form interaktif
