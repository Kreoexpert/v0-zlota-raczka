"use client"

import { useState, useEffect } from "react"
import { Phone, Mail, X, MessageCircle, ShoppingBag } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

export function QuickContactButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Listen for mobile menu toggle to hide on mobile
  useEffect(() => {
    const handleMenuToggle = (e: Event) => {
      const customEvent = e as CustomEvent<{ isOpen: boolean }>
      setMenuOpen(customEvent.detail.isOpen)
    }
    window.addEventListener("mobile-menu-toggle", handleMenuToggle)
    return () => window.removeEventListener("mobile-menu-toggle", handleMenuToggle)
  }, [])

  return (
    <div className={cn("fixed -left-2 md:left-0 top-1/2 -translate-y-1/2 z-50 transition-opacity duration-300", menuOpen && "max-lg:opacity-0 max-lg:pointer-events-none")}>
      {/* Panel wysuwany */}
      <div
        className={cn(
          "absolute left-2 md:left-0 top-1/2 -translate-y-1/2 bg-card border border-border rounded-r-xl shadow-2xl transition-all duration-300 ease-in-out overflow-hidden",
          isOpen ? "w-56 md:w-64 opacity-100 translate-x-0" : "w-0 opacity-0 -translate-x-full",
        )}
      >
        <div className="p-4 md:p-5 min-w-56 md:min-w-64">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground text-sm md:text-base">Szybki kontakt</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-muted rounded-full transition-colors"
              aria-label="Zamknij panel kontaktowy"
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>

          <div className="space-y-2 md:space-y-3">
            {/* Telefon główny */}
            <a
              href="tel:+48453633382"
              className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors group"
              onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}
            >
              <div className="p-1.5 md:p-2 bg-primary rounded-full">
                <Phone className="h-3 w-3 md:h-4 md:w-4 text-primary-foreground" />
              </div>
              <div>
                <p className="text-[10px] md:text-xs text-muted-foreground">Telefon główny</p>
                <p className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm md:text-base">
                  +48 453 633 382
                </p>
              </div>
            </a>

            {/* Telefon stacjonarny */}
            <a
              href="tel:+48222270766"
              className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-muted/50 hover:bg-muted rounded-lg transition-colors group"
              onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}
            >
              <div className="p-1.5 md:p-2 bg-muted-foreground/20 rounded-full">
                <Phone className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-[10px] md:text-xs text-muted-foreground">Telefon stacjonarny</p>
                <p className="font-medium text-foreground group-hover:text-primary transition-colors text-sm">
                  22 227 07 66
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:zlotaraczka.zlecenia@gmail.com"
              className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-muted/50 hover:bg-muted rounded-lg transition-colors group"
            >
              <div className="p-1.5 md:p-2 bg-muted-foreground/20 rounded-full">
                <Mail className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] md:text-xs text-muted-foreground">Email</p>
                <p className="font-medium text-foreground group-hover:text-primary transition-colors text-xs md:text-sm break-all">
                  zlotaraczka.zlecenia@gmail.com
                </p>
              </div>
            </a>
          </div>

          <p className="text-[10px] md:text-xs text-muted-foreground mt-3 md:mt-4 text-center">
            Działamy pon-sob 7:00-20:00
          </p>
        </div>
      </div>

      {/* Zakładki boczne - kontakt + sklep */}
      <div className="flex flex-col gap-2">
        {/* Przycisk wysuwający - Szybki kontakt */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex items-center gap-1 md:gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-2 md:px-3 py-3 md:py-4 rounded-r-xl shadow-lg transition-all duration-300 hover:shadow-xl",
            isOpen ? "translate-x-56 md:translate-x-64" : "translate-x-0",
          )}
          aria-label={isOpen ? "Zamknij szybki kontakt" : "Otwórz szybki kontakt"}
          aria-expanded={isOpen}
        >
          <MessageCircle className={cn("h-4 w-4 md:hidden transition-transform", isOpen && "rotate-180")} />
          <span
            className="font-semibold text-xs md:text-sm whitespace-nowrap hidden md:block"
            style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
          >
            Szybki kontakt
          </span>
        </button>

        {/* Zakładka sklep */}
        <Link
          href="/sklep"
          className="flex items-center gap-1 md:gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-2 md:px-3 py-3 md:py-4 rounded-r-xl shadow-lg transition-all duration-300 hover:shadow-xl"
          aria-label="Przejdź do sklepu"
        >
          <ShoppingBag className="h-4 w-4 md:hidden" />
          <span
            className="font-semibold text-xs md:text-sm whitespace-nowrap hidden md:block"
            style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
          >
            Sklep
          </span>
        </Link>

        {/* Zakładka inFakt */}
        <a
          href="https://www.infakt.pl/polecam/damian-fratczak_1773147991"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1 md:gap-2 bg-[#1aabf0] hover:bg-[#0e95d8] text-white px-2 md:px-3 py-3 md:py-4 rounded-r-xl shadow-lg transition-all duration-300 hover:shadow-xl"
          aria-label="inFakt - program polecający"
        >
          <Image
            src="/images/logo-infakt.png"
            alt="inFakt"
            width={16}
            height={16}
            className="h-4 w-4 rounded-sm md:hidden"
          />
          <span
            className="font-semibold text-xs md:text-sm whitespace-nowrap hidden md:flex md:flex-col md:items-center md:gap-1"
            style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
          >
            inFakt
          </span>
        </a>
      </div>
    </div>
  )
}
