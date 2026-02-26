"use client"

import { useState, useMemo } from "react"
import { Package } from "lucide-react"
import { ProductCard, type Product } from "./product-card"
import { CategoryFilter } from "./category-filter"
import { CategoryImageCards } from "./category-image-cards"
import { CategoryBanner } from "./category-banner"

import { SearchBar } from "./search-bar"
import { SortSelect, type SortOption } from "./sort-select"
import { CompareBar } from "./compare-bar"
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
    toggleItem(product)
    if (isInCompare(product.id)) {
      toast.info(`${product.model || product.name} usunięto z porównania`)
    } else {
      toast.success(`${product.model || product.name} dodano do porównania`)
    }
  }

  return (
    <>
      <Toaster position="bottom-right" richColors />

      {/* Category image cards - full width row */}
      <div className="bg-background py-8 md:py-10 border-b border-border">
        <CategoryImageCards onCategoryChange={setActiveCategory} />
      </div>

      <section id="shop-products" className="container mx-auto px-4 py-8 md:py-12 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:gap-10">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 mb-8 lg:mb-0">
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            {activeCategory && (
              <button
                onClick={() => setActiveCategory(null)}
                className="mt-4 text-sm text-primary hover:text-primary/80 font-medium transition-colors"
              >
                Wyczyść filtr
              </button>
            )}
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Category Banner */}
            <CategoryBanner categorySlug={activeCategory} />

            {/* Search & Sort Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-border">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
              <div className="flex items-center gap-4">
                <p className="text-sm text-muted-foreground whitespace-nowrap">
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
                <SortSelect value={sortBy} onChange={setSortBy} />
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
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
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <Package className="w-16 h-16 text-muted-foreground/30" />
                <h3 className="text-lg font-medium text-foreground">Brak produktów</h3>
                <p className="text-sm text-muted-foreground text-center max-w-md">
                  Nie znaleziono produktów spełniających podane kryteria. Spróbuj zmienić filtry lub wyszukiwane hasło.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <CompareBar />
    </>
  )
}
