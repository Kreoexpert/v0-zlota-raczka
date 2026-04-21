"use client"

import { useEffect, useState } from "react"
import { Eye } from "lucide-react"

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const sessionKey = "visitor_counted"
    const alreadyCounted = sessionStorage.getItem(sessionKey)

    const incrementCounter = async () => {
      try {
        const res = await fetch("/api/visitor-count", { method: "POST" })
        const data = await res.json()
        setCount(data.count ?? 0)
        sessionStorage.setItem(sessionKey, "true")
        setIsLoaded(true)
      } catch {
        setIsLoaded(true)
      }
    }

    const getCount = async () => {
      try {
        const res = await fetch("/api/visitor-count")
        const data = await res.json()
        setCount(data.count ?? 0)
        setIsLoaded(true)
      } catch {
        setIsLoaded(true)
      }
    }

    if (!alreadyCounted) {
      incrementCounter()
    } else {
      getCount()
    }
  }, [])

  // Show only when loaded
  if (!isLoaded) {
    return null
  }

  return (
    <div 
      className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/60"
      title="Liczba odwiedzin"
    >
      <Eye className="w-3 h-3" aria-hidden="true" />
      <span className="tabular-nums">{(count ?? 0).toLocaleString("pl-PL")}</span>
    </div>
  )
}
