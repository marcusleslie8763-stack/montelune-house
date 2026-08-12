"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

const TARGET_URL = "https://topaucklandhotels.com"

export function AgeGate() {
  const [open, setOpen] = useState(true)

  // Lock body scroll while the gate is open
  useEffect(() => {
    if (open) {
      const previous = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => {
        document.body.style.overflow = previous
      }
    }
  }, [open])

  const handleContinue = () => {
    // Forward all existing GET params from the current URL to the target link
    const search = typeof window !== "undefined" ? window.location.search : ""
    window.location.href = search ? `${TARGET_URL}${search}` : TARGET_URL
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      aria-describedby="age-gate-desc"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" aria-hidden="true" />

      {/* Card */}
      <div className="relative w-full max-w-md rounded-lg border border-border bg-card px-8 py-10 text-center shadow-2xl">
        <p className="font-sans text-xs uppercase tracking-[0.35em] text-primary">Montelune House</p>

        <h2
          id="age-gate-title"
          className="mt-6 text-balance font-serif text-3xl font-medium text-card-foreground md:text-4xl"
        >
          Are you 18 or older?
        </h2>

        <p id="age-gate-desc" className="mt-4 text-pretty font-sans text-sm leading-relaxed text-muted-foreground">
          This content is intended for adults only. Please verify your age to continue.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button onClick={handleContinue} className="min-w-32">
            Yes
          </Button>
          <Button onClick={handleContinue} variant="outline" className="min-w-32 bg-transparent">
            No
          </Button>
        </div>
      </div>
    </div>
  )
}
