"use client"

import Link from "next/link"
import { X, ArrowLeft, GitCompareArrows, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCompare } from "./compare-provider"
import { useCart } from "./cart-provider"
import { toast, Toaster } from "sonner"

export function CompareContent() {
  const { items, removeItem, clearAll } = useCompare()
  const { addItem } = useCart()

  if (items.length < 2) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6">
        <GitCompareArrows className="w-20 h-20 text-muted-foreground/20" />
        <h2 className="text-xl font-semibold text-foreground">
          Wybierz 2 produkty do porownania
        </h2>
        <p className="text-muted-foreground text-center max-w-md">
          {items.length === 0
            ? "Dodaj produkty do porownania klikajac ikone porownania na karcie produktu lub na stronie produktu."
            : "Dodaj jeszcze jeden produkt, aby moc je porownac."}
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

  // Gather all unique specification keys from all products
  const allSpecKeys = new Set<string>()
  items.forEach((product) => {
    if (product.specifications) {
      Object.keys(product.specifications).forEach((key) => allSpecKeys.add(key))
    }
  })

  return (
    <>
      <Toaster position="bottom-right" richColors />

      <div className="flex items-center justify-between mb-6">
        <Link
          href="/sklep"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Powrot do sklepu
        </Link>
        <Button
          variant="outline"
          size="sm"
          onClick={clearAll}
          className="bg-transparent text-xs"
        >
          Wyczysc porownanie
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          {/* Product headers */}
          <thead>
            <tr>
              <th className="text-left p-4 bg-card border border-border min-w-[140px] sticky left-0 z-10">
                <span className="text-sm font-medium text-muted-foreground">Produkt</span>
              </th>
              {items.map((product) => (
                <th key={product.id} className="p-4 bg-card border border-border min-w-[220px]">
                  <div className="flex flex-col items-center gap-3 relative">
                    <button
                      onClick={() => removeItem(product.id)}
                      className="absolute -top-1 -right-1 p-1 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="Usun z porownania"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    {/* Image placeholder */}
                    <div className="w-24 h-24 bg-secondary/50 rounded-lg flex items-center justify-center">
                      <span className="text-sm text-muted-foreground/30 font-bold">
                        {product.brand}
                      </span>
                    </div>
                    <Link
                      href={`/sklep/${product.slug}`}
                      className="text-sm font-semibold text-foreground hover:text-primary transition-colors text-center line-clamp-2"
                    >
                      {product.name}
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Price row */}
            <tr>
              <td className="p-4 bg-card/50 border border-border text-sm text-muted-foreground font-medium sticky left-0 z-10 bg-card">
                Cena
              </td>
              {items.map((product) => {
                const hasDiscount = product.original_price && product.original_price > product.price
                return (
                  <td key={product.id} className="p-4 border border-border text-center">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-lg font-bold text-foreground">
                        {product.price.toFixed(2)} zl
                      </span>
                      {hasDiscount && (
                        <span className="text-xs text-muted-foreground line-through">
                          {product.original_price!.toFixed(2)} zl
                        </span>
                      )}
                    </div>
                  </td>
                )
              })}
            </tr>

            {/* Availability row */}
            <tr>
              <td className="p-4 bg-card/50 border border-border text-sm text-muted-foreground font-medium sticky left-0 z-10 bg-card">
                Dostepnosc
              </td>
              {items.map((product) => (
                <td key={product.id} className="p-4 border border-border text-center">
                  <Badge
                    variant={product.is_available ? "default" : "secondary"}
                    className={
                      product.is_available
                        ? "bg-green-500/10 text-green-500 border-green-500/20"
                        : ""
                    }
                  >
                    {product.is_available ? "Dostepny" : "Niedostepny"}
                  </Badge>
                </td>
              ))}
            </tr>

            {/* Model row */}
            <tr>
              <td className="p-4 bg-card/50 border border-border text-sm text-muted-foreground font-medium sticky left-0 z-10 bg-card">
                Model
              </td>
              {items.map((product) => (
                <td key={product.id} className="p-4 border border-border text-center text-sm text-foreground">
                  {product.model || "-"}
                </td>
              ))}
            </tr>

            {/* Voltage row */}
            <tr>
              <td className="p-4 bg-card/50 border border-border text-sm text-muted-foreground font-medium sticky left-0 z-10 bg-card">
                Napiecie
              </td>
              {items.map((product) => (
                <td key={product.id} className="p-4 border border-border text-center text-sm text-foreground">
                  {product.voltage || "-"}
                </td>
              ))}
            </tr>

            {/* Dynamic specification rows */}
            {Array.from(allSpecKeys).map((key) => (
              <tr key={key}>
                <td className="p-4 bg-card/50 border border-border text-sm text-muted-foreground font-medium sticky left-0 z-10 bg-card">
                  {key}
                </td>
                {items.map((product) => (
                  <td key={product.id} className="p-4 border border-border text-center text-sm text-foreground">
                    {product.specifications?.[key] || "-"}
                  </td>
                ))}
              </tr>
            ))}

            {/* Add to cart row */}
            <tr>
              <td className="p-4 bg-card/50 border border-border sticky left-0 z-10 bg-card" />
              {items.map((product) => (
                <td key={product.id} className="p-4 border border-border text-center">
                  <Button
                    size="sm"
                    className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={!product.is_available}
                    onClick={() => {
                      addItem(product)
                      toast.success(`${product.name} dodano do koszyka`)
                    }}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Do koszyka
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}
