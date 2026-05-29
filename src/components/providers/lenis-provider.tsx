"use client"

import { ReactLenis } from "lenis/react"

export function LenisProvider({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        duration: 0.9,
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  )
}
