"use client"

import type { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDownIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { User, UserStatus } from "@/features/users/types"

const statusVariant: Record<UserStatus, "default" | "secondary" | "destructive" | "outline"> = {
  active: "default",
  invited: "secondary",
  blocked: "destructive",
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value))
}

export const userColumns: ColumnDef<User>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Nama
        <ArrowUpDownIcon className="size-3.5" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="min-w-48">
        <p className="font-medium">{row.original.name}</p>
        <p className="text-xs text-muted-foreground">{row.original.email}</p>
      </div>
    ),
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => <Badge variant="outline">{row.original.role}</Badge>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={statusVariant[row.original.status]}>
        {row.original.status === "active"
          ? "Active"
          : row.original.status === "invited"
            ? "Invited"
            : "Blocked"}
      </Badge>
    ),
  },
  {
    accessorKey: "lastSeen",
    header: "Last seen",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{formatDate(row.original.lastSeen)}</span>
    ),
  },
  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{formatDate(row.original.createdAt)}</span>
    ),
  },
]
