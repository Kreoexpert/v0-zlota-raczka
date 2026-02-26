"use client"

import Image from "next/image"

const categoryImages = [
  {
    src: "/images/category-szlifierka.png",
    label: "szlifierki",
    categorySlug: "szlifierki",
    alt: "Erbauer szlifierka oscylacyjna w uzyciu",
  },
  {
    src: "/images/category-pilarka.png",
    label: "pilarki i ukosnice",
    categorySlug: "pilarki-i-ukosnice",
    alt: "Erbauer pilarka tarczowa EXT 18V",
  },
  {
    src: "/images/category-gwodziarka.png",
    label: "gwodziarki i zszywacze",
    categorySlug: "gwodziarki-i-zszywacze",
    alt: "Erbauer gwodziarka EXT Brushless 18V",
  },
  {
    src: "/images/category-wiertarka.png",
    label: "wiertarki",
    categorySlug: "wiertarki",
    alt: "Erbauer wiertarka akumulatorowa EXT 18V w uzyciu",
  },
]

interface CategoryImageCardsProps {
  onCategoryChange: (slug: string) => void
}

export function CategoryImageCards({ onCategoryChange }: CategoryImageCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {categoryImages.map((item) => (
        <button
          key={item.categorySlug}
          onClick={() => onCategoryChange(item.categorySlug)}
          className="group relative overflow-hidden rounded-lg aspect-[3/4] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            sizes="(max-width: 1024px) 50vw, 130px"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 group-hover:from-black/80" />
          {/* Label */}
          <div className="absolute inset-x-0 bottom-0 p-2.5">
            <p className="text-xs font-bold text-white leading-tight">
              {item.label}
            </p>
          </div>
        </button>
      ))}
    </div>
  )
}
