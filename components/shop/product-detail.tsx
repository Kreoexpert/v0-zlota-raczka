"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronRight, ShoppingCart, GitCompareArrows, Check, Minus, Plus, ArrowLeft, ImageIcon, ChevronLeft } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProductCard, type Product } from "./product-card"
import { useCart } from "./cart-provider"
import { useCompare } from "./compare-provider"
import { Toaster, toast } from "sonner"

interface ProductDetailProps {
  product: Product
  relatedProducts: Product[]
}

export function ProductDetail({ product, relatedProducts }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const { addItem } = useCart()
  const { toggleItem, isInCompare } = useCompare()
  const images = product.images && product.images.length > 0 ? product.images : []

  const hasDiscount = product.original_price && product.original_price > product.price
  const discountPercent = hasDiscount
    ? Math.round(((product.original_price! - product.price) / product.original_price!) * 100)
    : 0

  const specs = product.specifications || {}
  const inCompare = isInCompare(product.id)

  const handleAddToCart = () => {
    addItem(product, quantity)
    toast.success(`${product.name} (x${quantity}) dodano do koszyka`)
  }

  return (
    <>
      <Toaster position="bottom-right" richColors />

      {/* Breadcrumb */}
      <div className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/sklep" className="hover:text-foreground transition-colors">
              Sklep
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            {product.category && (
              <>
                <Link
                  href={`/sklep?kategoria=${product.category.slug}`}
                  className="hover:text-foreground transition-colors"
                >
                  {product.category.name}
                </Link>
                <ChevronRight className="w-3.5 h-3.5" />
              </>
            )}
            <span className="text-foreground truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Back link */}
        <Link
          href="/sklep"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Powrot do sklepu
        </Link>

        {/* Product main section */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image gallery */}
          <div className="flex flex-col gap-3">
            <div className="relative aspect-square bg-card border border-border rounded-lg flex items-center justify-center overflow-hidden">
              {images.length > 0 ? (
                <Image
                  src={images[activeImageIdx]}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-2">
                  <ImageIcon className="w-16 h-16 text-muted-foreground/15" />
                  <span className="text-xl font-bold text-muted-foreground/10 select-none">
                    {product.brand}
                  </span>
                </div>
              )}
              {/* Nav arrows for gallery */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImageIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-background/80 border border-border text-foreground hover:bg-background transition-colors"
                    aria-label="Poprzednie zdjecie"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImageIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-background/80 border border-border text-foreground hover:bg-background transition-colors"
                    aria-label="Nastepne zdjecie"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {hasDiscount && (
                  <Badge className="bg-destructive text-destructive-foreground font-semibold">
                    {`-${discountPercent}%`}
                  </Badge>
                )}
                {product.is_featured && (
                  <Badge className="bg-primary text-primary-foreground">Polecany</Badge>
                )}
              </div>
            </div>
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((url, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-16 h-16 rounded-md overflow-hidden border-2 shrink-0 transition-colors ${
                      idx === activeImageIdx ? "border-primary" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Image src={url} alt={`Miniatura ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-5">
            {/* Category */}
            {product.category && (
              <span className="text-xs text-primary uppercase tracking-wider font-semibold">
                {product.category.name}
              </span>
            )}

            <h1 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
              {product.name}
            </h1>

            {/* Model & Brand */}
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span>Marka: <span className="text-foreground">{product.brand}</span></span>
              {product.model && (
                <>
                  <span className="text-border">|</span>
                  <span>Model: <span className="text-foreground">{product.model}</span></span>
                </>
              )}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 py-2">
              <span className="text-3xl font-bold text-foreground">
                {product.price.toFixed(2)} zl
              </span>
              {hasDiscount && (
                <span className="text-lg text-muted-foreground line-through">
                  {product.original_price!.toFixed(2)} zl
                </span>
              )}
              {hasDiscount && (
                <Badge className="bg-destructive/10 text-destructive border-none">
                  Oszczedzasz {(product.original_price! - product.price).toFixed(2)} zl
                </Badge>
              )}
            </div>

            {/* Availability */}
            <div className="flex items-center gap-2">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  product.is_available ? "bg-green-500" : "bg-destructive"
                }`}
              />
              <span className={`text-sm font-medium ${product.is_available ? "text-green-500" : "text-destructive"}`}>
                {product.is_available ? "Dostepny" : "Niedostepny"}
              </span>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center border border-border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2.5 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Zmniejsz ilosc"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-sm font-medium text-foreground">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2.5 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Zwieksz ilosc"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Button
                size="lg"
                className="flex-1 gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={!product.is_available}
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-5 h-5" />
                {product.is_available ? "Dodaj do koszyka" : "Niedostepny"}
              </Button>
            </div>

            {/* Compare */}
            <Button
              variant={inCompare ? "default" : "outline"}
              className={`gap-2 w-fit ${inCompare ? "bg-primary text-primary-foreground" : "bg-transparent"}`}
              onClick={() => {
                toggleItem(product)
                if (inCompare) {
                  toast.info("Usunieto z porownania")
                } else {
                  toast.success("Dodano do porownania")
                }
              }}
            >
              {inCompare ? <Check className="w-4 h-4" /> : <GitCompareArrows className="w-4 h-4" />}
              {inCompare ? "W porownaniu" : "Dodaj do porownania"}
            </Button>
          </div>
        </div>

        {/* Full description & Specifications */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* Full description */}
          {product.full_description && (
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4">Opis</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {product.full_description}
              </p>
            </div>
          )}

          {/* Specifications table */}
          {Object.keys(specs).length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4">Specyfikacja techniczna</h2>
              <div className="border border-border rounded-lg overflow-hidden">
                {Object.entries(specs).map(([key, value], index) => (
                  <div
                    key={key}
                    className={`flex items-start gap-4 px-4 py-3 ${
                      index % 2 === 0 ? "bg-card" : "bg-secondary/30"
                    }`}
                  >
                    <span className="text-sm text-muted-foreground min-w-[140px] shrink-0">
                      {key}
                    </span>
                    <span className="text-sm text-foreground font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-bold text-foreground mb-6">Podobne produkty</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={(prod) => {
                    addItem(prod)
                    toast.success(`${prod.name} dodano do koszyka`)
                  }}
                  onToggleCompare={(prod) => {
                    toggleItem(prod)
                  }}
                  isInCompare={isInCompare(p.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
