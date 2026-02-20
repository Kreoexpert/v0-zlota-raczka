"use client"

import { useEffect, useState } from "react"
import { CheckCircle, TrendingUp } from "lucide-react"

export function DailyCounter() {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [mounted, setMounted] = useState(false)
  
  // Simulate a realistic daily count (between 3-8 jobs per day)
  // Uses date as seed for consistent daily value that changes each day
  const getDailyCount = () => {
    const today = new Date()
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate()
    // Simple hash function to get pseudo-random but consistent value per day
    const hash = ((seed * 9301 + 49297) % 233280) / 233280
    return Math.floor(hash * 6) + 3 // Returns 3-8
  }

  useEffect(() => {
    setMounted(true)
    const targetCount = getDailyCount()
    // Animate count up
    const duration = 1500
    const steps = 30
    const increment = targetCount / steps
    let current = 0
    
    const timer = setInterval(() => {
      current += increment
      if (current >= targetCount) {
        setCount(targetCount)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [])

  if (!isVisible || !mounted) return null

  return (
    <div className="fixed left-4 bottom-44 z-30 animate-in slide-in-from-left duration-500">
      <div className="bg-zinc-900/95 backdrop-blur-sm border border-zinc-800 rounded-xl p-3 shadow-lg max-w-[200px]">
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute -top-2 -right-2 w-5 h-5 bg-zinc-800 rounded-full flex items-center justify-center text-xs hover:bg-zinc-700 transition-colors"
          aria-label="Zamknij"
        >
          ×
        </button>
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center shrink-0">
            <CheckCircle className="h-5 w-5 text-green-500" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold text-green-500">{count}</span>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <p className="text-xs text-muted-foreground leading-tight">
              zleceń dzisiaj
            </p>
          </div>
        </div>
        
        <div className="mt-2 pt-2 border-t border-zinc-800">
          <p className="text-[10px] text-muted-foreground">
            Dziękujemy za zaufanie!
          </p>
        </div>
      </div>
    </div>
  )
}
