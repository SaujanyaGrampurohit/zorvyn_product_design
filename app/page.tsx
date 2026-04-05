"use client"

import { AppProvider } from "@/lib/app-context"
import { ClarityApp } from "@/components/clarity-app"

export default function Page() {
  return (
    <AppProvider>
      <ClarityApp />
    </AppProvider>
  )
}
