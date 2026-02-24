"use client"

import Link from "next/link"
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "./cart-provider"

export function CartContent() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart()

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6">
        <ShoppingBag className="w-20 h-20 text-muted-foreground/20" />
        <h2 className="text-xl font-semibold text-foreground">Twój koszyk jest pusty</h2>
        <p className="text-muted-foreground text-center max-w-md">
          Dodaj produkty do koszyka, aby kontynuować zakupy.
        </p>
        <Link href="/sklep">
          <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <ArrowLeft className="w-4 h-4" />
            Przejdź do sklepu
          </Button>
        </Link>
      </div>
    )
  }

  const shippingCost = totalPrice >= 500 ? 0 : 25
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
            {/* Image placeholder */}
            <div className="w-20 h-20 shrink-0 bg-secondary/50 rounded-lg flex items-center justify-center">
              <span className="text-xs text-muted-foreground/40 font-bold">
                {item.product.brand}
              </span>
            </div>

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
                    aria-label="Zmniejsz ilość"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-medium text-foreground">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Zwiększ ilość"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Price */}
                <span className="text-sm font-bold text-foreground">
                  {(item.product.price * item.quantity).toFixed(2)} zł
                </span>
              </div>
            </div>

            {/* Remove */}
            <button
              onClick={() => removeItem(item.product.id)}
              className="p-2 text-muted-foreground hover:text-destructive transition-colors"
              aria-label="Usuń z koszyka"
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
              <span className="text-foreground">{totalPrice.toFixed(2)} zł</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Dostawa</span>
              <span className="text-foreground">
                {shippingCost === 0 ? (
                  <span className="text-green-500 font-medium">Gratis</span>
                ) : (
                  `${shippingCost.toFixed(2)} zł`
                )}
              </span>
            </div>
            {shippingCost > 0 && (
              <p className="text-xs text-muted-foreground">
                Darmowa dostawa od 500 zł (brakuje {(500 - totalPrice).toFixed(2)} zł)
              </p>
            )}
            <div className="border-t border-border pt-3 mt-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-foreground">Razem</span>
                <span className="text-xl font-bold text-foreground">{grandTotal.toFixed(2)} zł</span>
              </div>
            </div>
          </div>

          <Link href="/sklep/zamowienie">
            <Button className="w-full mt-6 gap-2 bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
              Przejdź do zamówienia
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
