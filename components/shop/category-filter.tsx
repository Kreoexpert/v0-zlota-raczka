"use client"

import { cn } from "@/lib/utils"
import { LayoutGrid, Wrench, Battery, Zap, Hammer, CircuitBoard, Drill, ScanLine } from "lucide-react"
import { useMemo } from "react"
import Image from "next/image"

interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  image_url?: string | null
}

interface CategoryFilterProps {
  categories: Category[]
  activeCategory: string | null
  onCategoryChange: (slug: string | null) => void
}

const categoryIcons: Record<string, React.ReactNode> = {
  wiertarki: <Drill className="w-5 h-5" />,
  szlifierki: <ScanLine className="w-5 h-5" />,
  pilarki: <Hammer className="w-5 h-5" />,
  akumulatorowe: <Battery className="w-5 h-5" />,
  przewodowe: <Zap className="w-5 h-5" />,
  elektronarzedzia: <CircuitBoard className="w-5 h-5" />,
}

function getCategoryIcon(slug: string) {
  const matchedKey = Object.keys(categoryIcons).find((key) =>
    slug.toLowerCase().includes(key)
  )
  return matchedKey ? categoryIcons[matchedKey] : <Wrench className="w-5 h-5" />
}

export function CategoryFilter({ categories, activeCategory, onCategoryChange }: CategoryFilterProps) {
  const productCountLabel = useMemo(() => {
    return categories.length
  }, [categories])

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5">
        {/* All categories tile */}
        <button
          onClick={() => onCategoryChange(null)}
          className={cn(
            "group relative flex flex-col items-center justify-center gap-2 px-4 py-4 rounded-xl border text-center transition-all duration-200",
            activeCategory === null
              ? "bg-primary/10 border-primary text-primary ring-1 ring-primary/20"
              : "bg-card border-border text-muted-foreground hover:border-primary/40 hover:text-foreground hover:bg-card/80"
          )}
        >
          <LayoutGrid className={cn(
            "w-6 h-6 transition-colors duration-200",
            activeCategory === null ? "text-primary" : "text-muted-foreground group-hover:text-primary"
          )} />
          <span className="text-sm font-semibold leading-tight">Wszystkie</span>
          <span className={cn(
            "text-[10px] uppercase tracking-wider font-medium",
            activeCategory === null ? "text-primary/70" : "text-muted-foreground/60"
          )}>
            {productCountLabel} {productCountLabel === 1 ? "kategoria" : productCountLabel < 5 ? "kategorie" : "kategorii"}
          </span>
        </button>

        {/* Individual category tiles */}
        {categories.map((category) => {
          const isActive = activeCategory === category.slug
          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.slug)}
              className={cn(
                "group relative flex flex-col items-center justify-center gap-2 px-4 py-4 rounded-xl border text-center transition-all duration-200",
                isActive
                  ? "bg-primary/10 border-primary text-primary ring-1 ring-primary/20"
                  : "bg-card border-border text-muted-foreground hover:border-primary/40 hover:text-foreground hover:bg-card/80"
              )}
            >
              {category.image_url ? (
                <div className="relative w-6 h-6 rounded overflow-hidden">
                  <Image
                    src={category.image_url}
                    alt={category.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <span className={cn(
                  "transition-colors duration-200",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                )}>
                  {getCategoryIcon(category.slug)}
                </span>
              )}
              <span className="text-sm font-semibold leading-tight line-clamp-2">
                {category.name}
              </span>
              {category.description && (
                <span className={cn(
                  "text-[10px] leading-tight line-clamp-1",
                  isActive ? "text-primary/70" : "text-muted-foreground/60"
                )}>
                  {category.description}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
