"use client"

import { useState, useMemo, useRef } from "react"
import { Package, SlidersHorizontal } from "lucide-react"
import { ProductCard, type Product } from "./product-card"
import { CategoryFilter } from "./category-filter"
import { CategoryImageCards } from "./category-image-cards"
import { CategoryBanner } from "./category-banner"

import { SearchBar } from "./search-bar"
import { SortSelect, type SortOption } from "./sort-select"

import { useCart } from "./cart-provider"
import { useCompare } from "./compare-provider"
import { Toaster, toast } from "sonner"

interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  image_url?: string | null
}

interface ShopContentProps {
  categories: Category[]
  products: Product[]
}

export function ShopContent({ categories, products }: ShopContentProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<SortOption>("newest")
  const { addItem } = useCart()
  const { toggleItem, isInCompare } = useCompare()

  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Filter by category
    if (activeCategory) {
      result = result.filter(
        (p) => p.category && p.category.slug === activeCategory
      )
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          (p.description && p.description.toLowerCase().includes(query)) ||
          (p.model && p.model.toLowerCase().includes(query)) ||
          (p.brand && p.brand.toLowerCase().includes(query))
      )
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name, "pl"))
        break
      case "newest":
      default:
        result.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        )
        break
    }

    return result
  }, [products, activeCategory, searchQuery, sortBy])

  const handleAddToCart = (product: Product) => {
    addItem(product)
    toast.success(`${product.name} dodano do koszyka`)
  }

  const handleToggleCompare = (product: Product) => {
    const wasInCompare = isInCompare(product.id)
    toggleItem(product)
    if (wasInCompare) {
      toast.info(`${product.model || product.name} usunięto z porównania`)
    } else {
      toast.success(`${product.model || product.name} dodano do porównania`)
    }
  }

  return (
    <>
      <Toaster position="bottom-right" richColors />

      {/* Category image cards - full width row */}
      <div className="bg-background py-6 md:py-10 border-b border-border">
        <CategoryImageCards onCategoryChange={setActiveCategory} />
      </div>

      <section id="shop-products" className="container mx-auto px-4 py-6 md:py-12 scroll-mt-24">
        {/* Search & Sort Bar - always at top, full width */}
        <div className="flex flex-col gap-3 mb-6 pb-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>
            <SortSelect value={sortBy} onChange={setSortBy} />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {filteredProducts.length === 0
                ? "Brak produktów"
                : `${filteredProducts.length} ${
                    filteredProducts.length === 1
                      ? "produkt"
                      : filteredProducts.length < 5
                      ? "produkty"
                      : "produktów"
                  }`}
            </p>
            {activeCategory && (
              <button
                onClick={() => setActiveCategory(null)}
                className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
              >
                Wyczysc filtr
              </button>
            )}
          </div>
        </div>

        {/* Mobile category chips - horizontal scroll */}
        <div className="flex lg:hidden gap-2 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-thin snap-x snap-mandatory">
          <button
            onClick={() => setActiveCategory(null)}
            className={`shrink-0 snap-start px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              !activeCategory
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-transparent text-foreground/80 border-border hover:border-foreground/40"
            }`}
          >
            Wszystkie
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(activeCategory === cat.slug ? null : cat.slug)}
              className={`shrink-0 snap-start px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                activeCategory === cat.slug
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-foreground/80 border-border hover:border-foreground/40"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row lg:gap-10">
          {/* Sidebar - hidden on mobile, visible on desktop */}
          <aside className="hidden lg:block w-64 shrink-0">
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Category Banner */}
            <CategoryBanner categorySlug={activeCategory} />

            {/* Product Grid - 2 columns on mobile */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onToggleCompare={handleToggleCompare}
                    isInCompare={isInCompare(product.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <Package className="w-12 h-12 text-muted-foreground/30" />
                <h3 className="text-base font-medium text-foreground">Brak produktów</h3>
                <p className="text-sm text-muted-foreground text-center max-w-md">
                  Nie znaleziono produktów spełniających podane kryteria. Spróbuj zmienić filtry lub wyszukiwane hasło.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

    </>
  )
}
