"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Phone, Menu, X, User, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const districts = [
  "\u015Ar\u00F3dmie\u015Bcie",
  "Mokot\u00F3w",
  "Ursyn\u00F3w",
  "Wilan\u00F3w",
  "Wola",
  "Ochota",
  "Bemowo",
  "Bielany",
  "\u017Boliborz",
  "Targ\u00F3wek",
  "Praga-P\u00F3\u0142noc",
  "Praga-Po\u0142udnie",
  "Rembertów",
  "Wawer",
  "Weso\u0142a",
  "Bia\u0142o\u0142\u0119ka",
  "Ursus",
  "W\u0142ochy",
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { href: "/#uslugi", label: "Uslugi" },
    { href: "/kalkulator", label: "Kalkulator" },
    { href: "/cennik", label: "Cennik" },
    { href: "/terminy", label: "Terminy" },
    { href: "/poradnik", label: "Poradnik" },
    { href: "/opinie", label: "Opinie" },
    { href: "/#kontakt", label: "Kontakt" },
  ]

  const marqueeContent = districts.map((d) => d).join(" \u00A0\u2022\u00A0 ")

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* District info bar */}
      <div className="bg-primary text-primary-foreground overflow-hidden">
        <div className="flex items-center h-8 md:h-9">
          <div className="flex-shrink-0 flex items-center gap-1.5 px-3 md:px-4 bg-primary-foreground/10 h-full">
            <MapPin className="w-3.5 h-3.5" />
            <span className="text-xs font-semibold tracking-wide uppercase whitespace-nowrap">Obs\u0142ugujemy</span>
          </div>
          <div className="relative flex-1 overflow-hidden">
            <div className="marquee-scroll flex items-center h-full">
              <span className="text-xs md:text-sm whitespace-nowrap px-4">{marqueeContent}</span>
              <span className="text-xs md:text-sm whitespace-nowrap px-4" aria-hidden="true">{marqueeContent}</span>
            </div>
          </div>
        </div>
      </div>
      {/* Main header */}
      <div className="bg-background/95 backdrop-blur-sm border-b border-border">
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
                alt="Z\u0142ota R\u0105czka - Us\u0142ugi Techniczne Warszawa"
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
      </div>
    </header>
  )
}
