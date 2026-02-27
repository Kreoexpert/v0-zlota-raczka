"use client"

import Link from "next/link"
import { X, GitCompareArrows } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCompare } from "./compare-provider"

export function CompareBar() {
  const { items, removeItem, clearAll } = useCompare()

  if (items.length === 0) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border shadow-lg">
      <div className="container mx-auto px-3 md:px-4 py-2.5 md:py-3">
        <div className="flex items-center justify-between gap-2 md:gap-4">
          <div className="flex items-center gap-2 md:gap-3 overflow-x-auto min-w-0">
            <GitCompareArrows className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0" />
            <span className="text-xs md:text-sm text-muted-foreground shrink-0">
              ({items.length}/2)
            </span>
            {items.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-1.5 md:gap-2 bg-secondary rounded-md md:rounded-lg px-2 md:px-3 py-1 md:py-1.5 shrink-0"
              >
                <span className="text-[11px] md:text-xs text-foreground max-w-[80px] md:max-w-[120px] truncate">
                  {product.model || product.name}
                </span>
                <button
                  onClick={() => removeItem(product.id)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-3 h-3 md:w-3.5 md:h-3.5" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={clearAll}
              className="bg-transparent text-[11px] md:text-xs h-7 md:h-8 px-2 md:px-3"
            >
              Wyczysc
            </Button>
            {items.length >= 2 && (
              <Link href="/sklep/porownaj">
                <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 text-[11px] md:text-xs h-7 md:h-8 px-2 md:px-3">
                  Porownaj
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
