"use client"

import Link from "next/link"
import Image from "next/image"
import { ShoppingCart, GitCompareArrows, Check, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export interface Product {
  id: string
  category_id: string | null
  name: string
  slug: string
  description: string | null
  full_description: string | null
  price: number
  original_price: number | null
  images: string[]
  specifications: Record<string, string>
  is_available: boolean
  is_featured: boolean
  brand: string
  model: string | null
  voltage: string | null
  power: string | null
  created_at: string
  updated_at: string
  category?: {
    name: string
    slug: string
  }
}

interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
  onToggleCompare?: (product: Product) => void
  isInCompare?: boolean
}

export function ProductCard({ product, onAddToCart, onToggleCompare, isInCompare }: ProductCardProps) {
  const hasDiscount = product.original_price && product.original_price > product.price
  const discountPercent = hasDiscount
    ? Math.round(((product.original_price! - product.price) / product.original_price!) * 100)
    : 0

  return (
    <div className="group flex flex-col bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300">
      {/* Image area */}
      <Link href={`/sklep/${product.slug}`} className="relative aspect-square bg-secondary/50 flex items-center justify-center overflow-hidden">
        {product.images && product.images.length > 0 ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 w-full h-full p-6">
            <ImageIcon className="w-10 h-10 text-muted-foreground/20" />
            <span className="text-sm font-bold text-muted-foreground/20 select-none text-center">
              {product.brand}
            </span>
          </div>
        )}
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {hasDiscount && (
            <Badge className="bg-destructive text-destructive-foreground text-xs font-semibold">
              {`-${discountPercent}%`}
            </Badge>
          )}
          {product.is_featured && (
            <Badge className="bg-primary text-primary-foreground text-xs">
              Polecany
            </Badge>
          )}
          {!product.is_available && (
            <Badge variant="secondary" className="text-xs">
              Niedostępny
            </Badge>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Category */}
        {product.category && (
          <span className="text-xs text-muted-foreground uppercase tracking-wider">
            {product.category.name}
          </span>
        )}

        {/* Title */}
        <Link href={`/sklep/${product.slug}`}>
          <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Model & Voltage */}
        {(product.model || product.voltage) && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {product.model && <span>Model: {product.model}</span>}
            {product.model && product.voltage && <span>|</span>}
            {product.voltage && <span>{product.voltage}</span>}
          </div>
        )}

        {/* Description */}
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Price */}
        <div className="mt-auto pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-foreground">
              {product.price.toFixed(2)} zl
            </span>
            {hasDiscount && (
              <span className="text-sm text-muted-foreground line-through">
                {product.original_price!.toFixed(2)} zl
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1">
          <Button
            size="sm"
            className="flex-1 gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
            disabled={!product.is_available}
            onClick={(e) => {
              e.preventDefault()
              onAddToCart?.(product)
            }}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{product.is_available ? "Do koszyka" : "Niedostępny"}</span>
          </Button>
          <Button
            size="sm"
            variant={isInCompare ? "default" : "outline"}
            className={`gap-1 ${isInCompare ? "bg-primary text-primary-foreground" : "bg-transparent"}`}
            onClick={(e) => {
              e.preventDefault()
              onToggleCompare?.(product)
            }}
            title="Porównaj"
          >
            {isInCompare ? <Check className="w-4 h-4" /> : <GitCompareArrows className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  )
}
