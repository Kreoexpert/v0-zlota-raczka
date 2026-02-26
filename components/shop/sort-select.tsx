"use client"

import { ArrowUpDown } from "lucide-react"

export type SortOption = "newest" | "price-asc" | "price-desc" | "name-asc"

interface SortSelectProps {
  value: SortOption
  onChange: (value: SortOption) => void
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="relative flex items-center gap-2">
      <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="bg-input border border-border rounded-lg text-sm text-foreground py-2.5 px-3 pr-8 focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
      >
        <option value="newest">Najnowsze</option>
        <option value="price-asc">Cena: od najniższej</option>
        <option value="price-desc">Cena: od najwyższej</option>
        <option value="name-asc">Nazwa: A-Z</option>
      </select>
    </div>
  )
}
