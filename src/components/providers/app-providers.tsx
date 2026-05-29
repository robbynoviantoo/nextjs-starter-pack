"use client"

import { LenisProvider } from "@/components/providers/lenis-provider"
import { QueryProvider } from "@/components/providers/query-provider"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <QueryProvider>
        <TooltipProvider>
          <LenisProvider>{children}</LenisProvider>
          <Toaster closeButton richColors />
        </TooltipProvider>
      </QueryProvider>
    </ThemeProvider>
  )
}
