"use client"

import { useQuery } from "@tanstack/react-query"
import { RefreshCcwIcon, UsersIcon } from "lucide-react"
import { DataTable } from "@/components/tables/data-table"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { getUsers } from "@/features/users/api/users"
import { userColumns } from "@/features/users/components/user-columns"
import { queryKeys } from "@/lib/api/query-keys"

export function UsersOverview() {
  const usersQuery = useQuery({
    queryKey: queryKeys.users.list(),
    queryFn: getUsers,
  })

  return (
    <section className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Users</h2>
          <p className="text-sm text-muted-foreground">
            Contoh fetching API dengan TanStack Query dan table cache-friendly.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => usersQuery.refetch()}
          disabled={usersQuery.isFetching}
        >
          <RefreshCcwIcon className={usersQuery.isFetching ? "size-4 animate-spin" : "size-4"} />
          Refresh
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <UsersIcon className="size-4 text-primary" />
            API Users
          </CardTitle>
          <span className="text-xs text-muted-foreground">staleTime: 60s, gcTime: 5m</span>
        </CardHeader>
        <CardContent>
          {usersQuery.isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-8 w-full max-w-sm" />
              <Skeleton className="h-64 w-full" />
            </div>
          ) : usersQuery.isError ? (
            <Alert variant="destructive">
              <AlertTitle>Gagal mengambil data</AlertTitle>
              <AlertDescription>{usersQuery.error.message}</AlertDescription>
            </Alert>
          ) : (
            <DataTable
              columns={userColumns}
              data={usersQuery.data ?? []}
              filterColumn="name"
              filterPlaceholder="Cari nama user..."
            />
          )}
        </CardContent>
      </Card>
    </section>
  )
}
