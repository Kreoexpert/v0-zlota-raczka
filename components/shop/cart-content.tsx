"use client"

import Link from "next/link"
import Image from "next/image"
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "./cart-provider"
import { SHIPPING_OPTIONS, FREE_SHIPPING_THRESHOLD } from "@/lib/shipping-options"

export function CartContent() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart()

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6">
        <ShoppingBag className="w-20 h-20 text-muted-foreground/20" />
        <h2 className="text-xl font-semibold text-foreground">Twoj koszyk jest pusty</h2>
        <p className="text-muted-foreground text-center max-w-md">
          Dodaj produkty do koszyka, aby kontynuowac zakupy.
        </p>
        <Link href="/sklep">
          <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <ArrowLeft className="w-4 h-4" />
            Przejdz do sklepu
          </Button>
        </Link>
      </div>
    )
  }

  const isFreeShipping = totalPrice >= FREE_SHIPPING_THRESHOLD
  const cheapestPrice = Math.min(...SHIPPING_OPTIONS.map((o) => o.price))
  const shippingCost = isFreeShipping ? 0 : cheapestPrice
  const grandTotal = totalPrice + shippingCost

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Cart Items */}
      <div className="lg:col-span-2 flex flex-col gap-4">
        {items.map((item) => (
          <div
            key={item.product.id}
            className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg"
          >
            {/* Product image */}
            <Link href={`/sklep/${item.product.slug}`} className="w-20 h-20 shrink-0 relative rounded-lg overflow-hidden bg-secondary/50 flex items-center justify-center">
              {item.product.images && item.product.images.length > 0 ? (
                <Image
                  src={item.product.images[0]}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-1 w-full h-full">
                  <ImageIcon className="w-5 h-5 text-muted-foreground/20" />
                  <span className="text-[10px] text-muted-foreground/40 font-bold">
                    {item.product.brand}
                  </span>
                </div>
              )}
            </Link>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <Link
                href={`/sklep/${item.product.slug}`}
                className="text-sm font-semibold text-foreground hover:text-primary transition-colors line-clamp-2"
              >
                {item.product.name}
              </Link>
              {item.product.model && (
                <p className="text-xs text-muted-foreground mt-1">
                  Model: {item.product.model}
                </p>
              )}

              <div className="flex items-center justify-between mt-3">
                {/* Quantity */}
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Zmniejsz ilosc"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-medium text-foreground">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Zwieksz ilosc"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Price */}
                <span className="text-sm font-bold text-foreground">
                  {(item.product.price * item.quantity).toFixed(2)} zl
                </span>
              </div>
            </div>

            {/* Remove */}
            <button
              onClick={() => removeItem(item.product.id)}
              className="p-2 text-muted-foreground hover:text-destructive transition-colors"
              aria-label="Usun z koszyka"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}

        <Link
          href="/sklep"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mt-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Kontynuuj zakupy
        </Link>
      </div>

      {/* Summary */}
      <div className="lg:col-span-1">
        <div className="bg-card border border-border rounded-lg p-6 sticky top-28">
          <h2 className="text-lg font-bold text-foreground mb-4">Podsumowanie</h2>

          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Produkty ({totalItems})</span>
              <span className="text-foreground">{totalPrice.toFixed(2)} zl</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-muted-foreground">Dostawa InPost</span>
                {!isFreeShipping && (
                  <span className="text-[10px] text-muted-foreground">od {cheapestPrice.toFixed(2)} zl</span>
                )}
              </div>
              <span className="text-foreground">
                {isFreeShipping ? (
                  <span className="text-green-500 font-medium">Gratis</span>
                ) : (
                  `od ${shippingCost.toFixed(2)} zl`
                )}
              </span>
            </div>
            {!isFreeShipping && (
              <p className="text-xs text-muted-foreground">
                Darmowa dostawa od {FREE_SHIPPING_THRESHOLD} zl (brakuje {(FREE_SHIPPING_THRESHOLD - totalPrice).toFixed(2)} zl). Wybierz kuriera przy zamowieniu.
              </p>
            )}
            <div className="border-t border-border pt-3 mt-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-foreground">Razem</span>
                <span className="text-xl font-bold text-foreground">{grandTotal.toFixed(2)} zl</span>
              </div>
            </div>
          </div>

          <Link href="/sklep/zamowienie">
            <Button className="w-full mt-6 gap-2 bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
              Przejdz do zamowienia
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
