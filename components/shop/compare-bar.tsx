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
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-x-auto">
            <GitCompareArrows className="w-5 h-5 text-primary shrink-0" />
            <span className="text-sm text-muted-foreground shrink-0">
              Porownaj ({items.length}/2):
            </span>
            {items.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-2 bg-secondary rounded-lg px-3 py-1.5 shrink-0"
              >
                <span className="text-xs text-foreground max-w-[120px] truncate">
                  {product.model || product.name}
                </span>
                <button
                  onClick={() => removeItem(product.id)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={clearAll}
              className="bg-transparent text-xs"
            >
              Wyczysc
            </Button>
            {items.length >= 2 && (
              <Link href="/sklep/porownaj">
                <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs">
                  Porownaj teraz
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
