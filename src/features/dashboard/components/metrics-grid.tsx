import { ActivityIcon, DatabaseZapIcon, MoonStarIcon, PackageCheckIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const metrics = [
  {
    title: "API layer",
    value: "Ready",
    description: "Fetch wrapper, error class, query keys",
    icon: DatabaseZapIcon,
  },
  {
    title: "Caching",
    value: "60s",
    description: "Default staleTime TanStack Query",
    icon: ActivityIcon,
  },
  {
    title: "Theme",
    value: "2 mode",
    description: "Light, dark, dan system preference",
    icon: MoonStarIcon,
  },
  {
    title: "UI kit",
    value: "shadcn",
    description: "Komponen penting sudah terpasang",
    icon: PackageCheckIcon,
  },
]

export function MetricsGrid() {
  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.title}>
          <CardHeader className="flex flex-row items-center justify-between gap-3 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {metric.title}
            </CardTitle>
            <metric.icon className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{metric.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{metric.description}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  )
}
