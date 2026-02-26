"use client"

import { useState } from "react"
import { ChevronUp, ChevronDown } from "lucide-react"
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
  const [isOpen, setIsOpen] = useState(true)

  return (
    <div className="border-t border-border">
      {/* Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-4 text-left"
      >
        <span className="text-base font-bold text-foreground">kategorie</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-foreground" />
        ) : (
          <ChevronDown className="h-5 w-5 text-foreground" />
        )}
      </button>

      {/* Category list */}
      {isOpen && (
        <div className="flex flex-col gap-1 pb-4">
          <button
            onClick={() => onCategoryChange(null)}
            className={cn(
              "text-left py-2.5 text-base transition-colors",
              activeCategory === null
                ? "text-primary font-semibold"
                : "text-foreground hover:text-primary"
            )}
          >
            wszystkie
          </button>
          {categories.map((category) => {
            const isActive = activeCategory === category.slug
            return (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.slug)}
                className={cn(
                  "text-left py-2.5 text-base transition-colors",
                  isActive
                    ? "text-primary font-semibold"
                    : "text-foreground hover:text-primary"
                )}
              >
                {category.name.toLowerCase()}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
