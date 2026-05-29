"use client"

import gsap from "gsap"
import { useLayoutEffect } from "react"

type GsapSetup = (context: gsap.Context) => void | (() => void)

export function useGsap(setup: GsapSetup, dependencies: React.DependencyList = []) {
  useLayoutEffect(() => {
    const context = gsap.context(() => {
      setup(context)
    })

    return () => {
      context.revert()
    }
    // GSAP setup callbacks are intentionally controlled by the caller.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies)
}
