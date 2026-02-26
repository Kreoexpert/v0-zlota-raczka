import Image from "next/image"
import Link from "next/link"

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

export function CategoryImageCards() {
  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categoryImages.map((item) => (
          <Link
            key={item.categorySlug}
            href={`/sklep?kategoria=${item.categorySlug}`}
            className="group relative overflow-hidden rounded-xl aspect-[3/4] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="text-sm md:text-base font-bold text-white leading-tight">
                {item.label}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
