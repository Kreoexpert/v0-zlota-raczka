"use client"

import Image from "next/image"

const categoryImages = [
  {
    src: "/images/category-szlifierka.png",
    label: "szlifierki",
    categorySlug: "szlifierki",
    alt: "Erbauer szlifierka oscylacyjna w użyciu",
  },
  {
    src: "/images/category-pilarka.png",
    label: "pilarki i ukośnice",
    categorySlug: "pilarki-i-ukosnice",
    alt: "Erbauer pilarka tarczowa EXT 18V",
  },
  {
    src: "/images/category-gwodziarka.png",
    label: "gwoździarki i narzędzia wielofunkcyjne",
    categorySlug: "gwodziarki-i-narzedzia-wielofunkcyjne",
    alt: "Erbauer gwoździarka EXT Brushless 18V",
  },
  {
    src: "/images/category-wiertarka.png",
    label: "wiertarki",
    categorySlug: "wiertarki",
    alt: "Erbauer wiertarka akumulatorowa EXT 18V w użyciu",
  },
]

interface CategoryImageCardsProps {
  onCategoryChange: (slug: string) => void
}

export function CategoryImageCards({ onCategoryChange }: CategoryImageCardsProps) {
  const handleClick = (slug: string) => {
    onCategoryChange(slug)

    // Smooth scroll to the products section
    const productsSection = document.getElementById("shop-products")
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-4">
        {categoryImages.map((item) => (
          <button
            key={item.categorySlug}
            onClick={() => handleClick(item.categorySlug)}
            className="group relative overflow-hidden rounded-lg md:rounded-xl aspect-[4/5] md:aspect-[3/4] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            {/* Label */}
            <div className="absolute inset-x-0 bottom-0 p-2 md:p-4">
              <p className="text-[10px] sm:text-xs md:text-base font-bold text-white leading-tight break-words">
                {item.label}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
