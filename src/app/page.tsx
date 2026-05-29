import { AppShell } from "@/components/layout/app-shell"
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header"
import { MetricsGrid } from "@/features/dashboard/components/metrics-grid"
import { UsersOverview } from "@/features/users/components/users-overview"

export default function Home() {
  return (
    <AppShell>
      <DashboardHeader />
      <MetricsGrid />
      <UsersOverview />
    </AppShell>
  )
}
