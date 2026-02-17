"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { useCart } from "./cart-provider"

export function CartIcon() {
  const { totalItems } = useCart()

  return (
    <Link
      href="/sklep/koszyk"
      className="relative p-2 text-muted-foreground hover:text-foreground transition-colors"
      aria-label={`Koszyk (${totalItems} produktow)`}
    >
      <ShoppingCart className="w-5 h-5" />
      {totalItems > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4.5 h-4.5 min-w-[18px] text-[10px] font-bold bg-primary text-primary-foreground rounded-full leading-none">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </Link>
  )
}
