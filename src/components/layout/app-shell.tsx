import Link from "next/link"
import { ActivityIcon, DatabaseIcon, LayoutDashboardIcon } from "lucide-react"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { appConfig } from "@/lib/config"

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboardIcon },
  { label: "API", href: "/api/health", icon: ActivityIcon },
  { label: "Data", href: "/api/users", icon: DatabaseIcon },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <LayoutDashboardIcon className="size-4" />
              </span>
              <span className="truncate text-sm font-semibold">{appConfig.name}</span>
            </Link>
            <Badge variant="secondary" className="hidden sm:inline-flex">
              Starter
            </Badge>
          </div>
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <item.icon className="size-4" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </main>
      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>Next.js + Tailwind + shadcn/ui + TanStack</span>
          <div className="flex items-center gap-2">
            <span>Light/Dark ready</span>
            <Separator orientation="vertical" className="h-3" />
            <span>API ready</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
