"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronRight, ShoppingCart, GitCompareArrows, Check, Minus, Plus, ArrowLeft, ImageIcon, ChevronLeft, Truck, Shield, Zap } from "lucide-react"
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
  const [activeTab, setActiveTab] = useState<"description" | "specs">("description")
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
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Powrót do sklepu
        </Link>

        {/* Product main section */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-14">
          {/* Image gallery */}
          <div className="flex flex-col gap-3">
            <div className="relative aspect-square bg-card border border-border rounded-xl flex items-center justify-center overflow-hidden">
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 border border-border text-foreground hover:bg-background transition-colors"
                    aria-label="Poprzednie zdjęcie"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImageIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 border border-border text-foreground hover:bg-background transition-colors"
                    aria-label="Następne zdjęcie"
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
                    className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-colors ${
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
          <div className="flex flex-col">
            {/* Category */}
            {product.category && (
              <Link
                href={`/sklep?kategoria=${product.category.slug}`}
                className="text-xs text-primary uppercase tracking-wider font-semibold hover:text-primary/80 transition-colors w-fit"
              >
                {product.category.name}
              </Link>
            )}

            <h1 className="text-2xl md:text-3xl font-bold text-foreground text-balance mt-2">
              {product.name}
            </h1>

            {/* Model & Brand */}
            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-3">
              <span>Marka: <span className="text-foreground font-medium">{product.brand}</span></span>
              {product.model && (
                <>
                  <span className="text-border">|</span>
                  <span>Model: <span className="text-foreground font-medium">{product.model}</span></span>
                </>
              )}
            </div>

            {/* Divider */}
            <div className="border-t border-border mt-5 pt-5">
              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-foreground">
                  {product.price.toFixed(2)} zł
                </span>
                {hasDiscount && (
                  <span className="text-lg text-muted-foreground line-through">
                    {product.original_price!.toFixed(2)} zł
                  </span>
                )}
                {hasDiscount && (
                  <Badge className="bg-destructive/10 text-destructive border-none">
                    Oszczędzasz {(product.original_price! - product.price).toFixed(2)} zł
                  </Badge>
                )}
              </div>

              {/* Availability */}
              <div className="flex items-center gap-2 mt-3">
                <div
                  className={`w-2.5 h-2.5 rounded-full ${
                    product.is_available ? "bg-green-500" : "bg-destructive"
                  }`}
                />
                <span className={`text-sm font-medium ${product.is_available ? "text-green-500" : "text-destructive"}`}>
                  {product.is_available ? "Dostępny" : "Niedostępny"}
                </span>
              </div>
            </div>

            {/* Short description */}
            <p className="text-sm text-muted-foreground leading-relaxed mt-5 line-clamp-4">
              {product.description}
            </p>

            {/* Divider */}
            <div className="border-t border-border mt-6 pt-6">
              {/* Quantity + Add to cart */}
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2.5 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Zmniejsz ilość"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-medium text-foreground">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2.5 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Zwiększ ilość"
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
                  {product.is_available ? "Dodaj do koszyka" : "Niedostępny"}
                </Button>
              </div>

              {/* Compare */}
              <Button
                variant={inCompare ? "default" : "outline"}
                className={`gap-2 w-fit mt-4 ${inCompare ? "bg-primary text-primary-foreground" : "bg-transparent"}`}
                onClick={() => {
                  toggleItem(product)
                  if (inCompare) {
                    toast.info("Usunięto z porównania")
                  } else {
                    toast.success("Dodano do porównania")
                  }
                }}
              >
                {inCompare ? <Check className="w-4 h-4" /> : <GitCompareArrows className="w-4 h-4" />}
                {inCompare ? "W porównaniu" : "Dodaj do porównania"}
              </Button>
            </div>

            {/* Benefits strip */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Truck className="w-5 h-5 text-primary" />
                <span className="text-xs text-muted-foreground leading-tight">Dostawa od 11,97 zl / gratis od 500 zl</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-xs text-muted-foreground leading-tight">3 lata gwarancji</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Zap className="w-5 h-5 text-primary" />
                <span className="text-xs text-muted-foreground leading-tight">System EXT 18V</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs: Description & Specifications */}
        <div className="mt-16">
          {/* Tab headers */}
          <div className="flex gap-0 border-b border-border">
            <button
              onClick={() => setActiveTab("description")}
              className={`px-6 py-3 text-sm font-semibold transition-colors relative ${
                activeTab === "description"
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Opis produktu
              {activeTab === "description" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
            {Object.keys(specs).length > 0 && (
              <button
                onClick={() => setActiveTab("specs")}
                className={`px-6 py-3 text-sm font-semibold transition-colors relative ${
                  activeTab === "specs"
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Specyfikacja techniczna
                {activeTab === "specs" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            )}
          </div>

          {/* Tab content */}
          <div className="py-8">
            {activeTab === "description" && (
              <div className="max-w-3xl">
                {product.full_description ? (
                  <p className="text-muted-foreground leading-7 whitespace-pre-line">
                    {product.full_description}
                  </p>
                ) : (
                  <p className="text-muted-foreground leading-7">
                    {product.description}
                  </p>
                )}
              </div>
            )}

            {activeTab === "specs" && Object.keys(specs).length > 0 && (
              <div className="max-w-2xl">
                <div className="border border-border rounded-xl overflow-hidden">
                  {Object.entries(specs).map(([key, value], index) => (
                    <div
                      key={key}
                      className={`flex items-start gap-6 px-5 py-3.5 ${
                        index % 2 === 0 ? "bg-card" : "bg-secondary/30"
                      } ${index < Object.entries(specs).length - 1 ? "border-b border-border/50" : ""}`}
                    >
                      <span className="text-sm text-muted-foreground min-w-[160px] shrink-0">
                        {key}
                      </span>
                      <span className="text-sm text-foreground font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 pt-12 border-t border-border">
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
