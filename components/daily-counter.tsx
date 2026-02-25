"use client"

import { useEffect, useState } from "react"
import { Star } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"

export function DailyCounter() {
  const [isVisible, setIsVisible] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [avgRating, setAvgRating] = useState(0)
  const [totalReviews, setTotalReviews] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setMounted(true)

    async function fetchReviewStats() {
      try {
        const supabase = createClient()
        const { data: reviews, error } = await supabase
          .from("reviews")
          .select("rating")
          .eq("is_approved", true)

        if (error) {
          console.error("Error fetching reviews:", error)
          return
        }

        if (reviews && reviews.length > 0) {
          const total = reviews.length
          const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / total
          setTotalReviews(total)
          setAvgRating(avg)
        }
      } catch (err) {
        console.error("Error fetching review stats:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchReviewStats()
  }, [])

  if (!isVisible || !mounted) return null

  return (
    <div className="fixed left-4 bottom-44 z-30 animate-in slide-in-from-left duration-500">
      <Link href="/opinie" className="block">
        <div className="bg-zinc-900/95 backdrop-blur-sm border border-zinc-800 rounded-xl p-3 shadow-lg max-w-[220px] transition-all hover:border-yellow-500/40 hover:shadow-yellow-500/10 hover:shadow-xl">
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsVisible(false)
            }}
            className="absolute -top-2 -right-2 w-5 h-5 bg-zinc-800 rounded-full flex items-center justify-center text-xs hover:bg-zinc-700 transition-colors text-zinc-400"
            aria-label="Zamknij"
          >
            &times;
          </button>

          {loading ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-full animate-pulse" />
              <div className="space-y-2">
                <div className="w-16 h-4 bg-zinc-800 rounded animate-pulse" />
                <div className="w-12 h-3 bg-zinc-800 rounded animate-pulse" />
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center shrink-0">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-2xl font-bold text-yellow-400">
                      {avgRating.toFixed(1)}
                    </span>
                    <span className="text-xs text-muted-foreground">/5</span>
                  </div>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-3 w-3 ${
                          star <= Math.round(avgRating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-zinc-600"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-zinc-800">
                <p className="text-[11px] text-muted-foreground">
                  <span className="text-yellow-400 font-semibold">{totalReviews}</span>{" "}
                  {totalReviews === 1
                    ? "opinia"
                    : totalReviews >= 2 && totalReviews <= 4
                      ? "opinie"
                      : "opinii"}{" "}
                  &middot; Zobacz wszystkie
                </p>
              </div>
            </>
          )}
        </div>
      </Link>
    </div>
  )
}
