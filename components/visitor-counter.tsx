"use client"

import { useEffect, useState } from "react"
import { Eye } from "lucide-react"

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    const sessionKey = "visitor_counted"
    const alreadyCounted = sessionStorage.getItem(sessionKey)

    const incrementCounter = async () => {
      try {
        const res = await fetch("/api/visitor-count", { method: "POST" })
        const data = await res.json()
        if (data.count > 0) {
          setCount(data.count)
          sessionStorage.setItem(sessionKey, "true")
        }
      } catch {
        // Silently fail - counter is optional
      }
    }

    const getCount = async () => {
      try {
        const res = await fetch("/api/visitor-count")
        const data = await res.json()
        if (data.count > 0) {
          setCount(data.count)
        }
      } catch {
        // Silently fail
      }
    }

    if (!alreadyCounted) {
      incrementCounter()
    } else {
      getCount()
    }
  }, [])

  // Don't show anything if count is 0 or null (db not configured)
  if (!count) {
    return null
  }

  return (
    <div 
      className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/60"
      title="Liczba odwiedzin"
    >
      <Eye className="w-3 h-3" aria-hidden="true" />
      <span className="tabular-nums">{count.toLocaleString("pl-PL")}</span>
    </div>
  )
}
