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
    <div className="border-t border-foreground/80">
      {/* Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-5"
      >
        <span className="text-base font-bold text-foreground lowercase">kategorie</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-foreground" />
        ) : (
          <ChevronDown className="w-5 h-5 text-foreground" />
        )}
      </button>

      {/* Category list */}
      {isOpen && (
        <div className="flex flex-col pb-4">
          {categories.map((category) => {
            const isActive = activeCategory === category.slug
            return (
              <button
                key={category.id}
                onClick={() => onCategoryChange(isActive ? null : category.slug)}
                className={cn(
                  "text-left py-3 text-base transition-colors",
                  isActive
                    ? "text-foreground font-bold"
                    : "text-foreground/80 hover:text-foreground font-normal"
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
