"use client"

import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"

interface Category {
  name: string
  slug: string
}

interface CategoryFilterProps {
  categories: Category[]
  selectedCategory: string
}

export function CategoryFilter({ categories, selectedCategory }: CategoryFilterProps) {
  const router = useRouter()

  const handleCategoryClick = (slug: string) => {
    if (slug === "all") {
      router.push("/poradnik")
    } else {
      router.push(`/poradnik?kategoria=${slug}`)
    }
  }

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {categories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => handleCategoryClick(cat.slug)}
          className="focus:outline-none"
          type="button"
        >
          <Badge
            variant={cat.slug === selectedCategory ? "default" : "outline"}
            className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2 text-sm"
          >
            {cat.name}
          </Badge>
        </button>
      ))}
    </div>
  )
}
