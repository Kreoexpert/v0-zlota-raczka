"use client"

import { cn } from "@/lib/utils"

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

export function CategoryFilter({ categories, activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5">
      {/* All categories tile */}
      <button
        onClick={() => onCategoryChange(null)}
        className={cn(
          "group relative flex flex-col items-center justify-center gap-1.5 px-4 py-4 rounded-xl border text-center transition-all duration-200",
          activeCategory === null
            ? "bg-primary/10 border-primary text-primary ring-1 ring-primary/20"
            : "bg-card border-border text-muted-foreground hover:border-primary/40 hover:text-foreground hover:bg-card/80"
        )}
      >
        <span className="text-sm font-semibold leading-tight">Wszystkie</span>
        <span className={cn(
          "text-[10px] uppercase tracking-wider font-medium",
          activeCategory === null ? "text-primary/70" : "text-muted-foreground/60"
        )}>
          {categories.length} {categories.length === 1 ? "kategoria" : categories.length < 5 ? "kategorie" : "kategorii"}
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
              "group relative flex flex-col items-center justify-center gap-1.5 px-4 py-4 rounded-xl border text-center transition-all duration-200",
              isActive
                ? "bg-primary/10 border-primary text-primary ring-1 ring-primary/20"
                : "bg-card border-border text-muted-foreground hover:border-primary/40 hover:text-foreground hover:bg-card/80"
            )}
          >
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
  )
}
