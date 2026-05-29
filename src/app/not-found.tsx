import Link from "next/link"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <AppShell>
      <section className="flex min-h-[55vh] flex-col items-start justify-center gap-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">404</p>
          <h1 className="text-3xl font-semibold">Halaman tidak ditemukan</h1>
          <p className="max-w-xl text-sm text-muted-foreground">
            Route ini belum tersedia. Tambahkan halaman baru di folder `src/app`.
          </p>
        </div>
        <Button render={<Link href="/" />} nativeButton={false}>
          Kembali ke dashboard
        </Button>
      </section>
    </AppShell>
  )
}
