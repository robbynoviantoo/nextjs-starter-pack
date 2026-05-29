import { RocketIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { appConfig } from "@/lib/config"

export function DashboardHeader() {
  return (
    <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl space-y-3">
        <Badge variant="secondary" className="w-fit">
          <RocketIcon className="size-3.5" />
          Production-minded starter
        </Badge>
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold text-balance md:text-4xl">{appConfig.name}</h1>
          <p className="text-sm leading-6 text-muted-foreground md:text-base">
            Struktur Next.js siap API, caching, tabel data, dark mode, shadcn/ui, GSAP, dan Lenis.
            Cocok untuk dashboard, admin panel, SaaS internal, atau frontend untuk backend starter
            kemarin.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 text-sm sm:min-w-72">
        <div className="rounded-lg border bg-card p-3">
          <p className="text-xs text-muted-foreground">Router</p>
          <p className="font-medium">App Router</p>
        </div>
        <div className="rounded-lg border bg-card p-3">
          <p className="text-xs text-muted-foreground">Data</p>
          <p className="font-medium">TanStack</p>
        </div>
      </div>
    </section>
  )
}
