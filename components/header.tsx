"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Phone, Menu, X, User } from "lucide-react"
import { Button } from "@/components/ui/button"
// import { CartIcon } from "@/components/shop/cart-icon" // SKLEP WYŁĄCZONY

export function Header({ hasTickerBar = false }: { hasTickerBar?: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { href: "/#uslugi", label: "Uslugi" },
    { href: "/kalkulator", label: "Kalkulator" },
    { href: "/cennik", label: "Cennik" },
    { href: "/zamow-fachowca", label: "Zamow fachowca" },
    { href: "/poradnik", label: "Poradnik" },
    { href: "/opinie", label: "Opinie" },
    // { href: "/sklep", label: "Sklep" }, // SKLEP WYŁĄCZONY
    { href: "/#kontakt", label: "Kontakt" },
  ]

  return (
    <header className={`fixed left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border ${hasTickerBar ? "top-8" : "top-0"}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20 md:h-24">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo-zlota-raczka.png"
              alt="Złota Rączka - Usługi Techniczne Warszawa"
              width={240}
              height={80}
              className="h-16 md:h-20 w-auto"
              style={{ width: "auto" }}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-2 md:gap-4">
            <Link href="/strefa-klienta" className="hidden md:flex">
              <Button variant="outline" className="gap-2 bg-transparent">
                <User className="w-4 h-4" />
                <span>Strefa klienta</span>
              </Button>
            </Link>
            <a href="tel:+48453633382" className="hidden md:flex">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                <Phone className="w-4 h-4" />
                <span>+48 453 633 382</span>
              </Button>
            </a>
            {/* <CartIcon /> SKLEP WYŁĄCZONY */}
            <Link href="/strefa-klienta" className="lg:hidden p-2 text-muted-foreground hover:text-foreground">
              <User className="w-5 h-5" />
            </Link>
            <a href="tel:+48453633382" className="lg:hidden p-2 text-primary">
              <Phone className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors py-2"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/strefa-klienta" onClick={() => setIsMenuOpen(false)} className="mt-2">
                <Button variant="outline" className="w-full gap-2 bg-transparent">
                  <User className="w-4 h-4" />
                  <span>Strefa klienta</span>
                </Button>
              </Link>
              <a href="tel:+48453633382">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+48 453 633 382</span>
                </Button>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
