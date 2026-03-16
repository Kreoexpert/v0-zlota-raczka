"use client"

import { useState, useEffect } from "react"
import { Phone, Mail, X, MessageCircle, ShoppingBag } from "lucide-react"
import Link from "next/link"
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
              href="tel:+48531123661"
              className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors group"
              onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}
            >
              <div className="p-1.5 md:p-2 bg-primary rounded-full">
                <Phone className="h-3 w-3 md:h-4 md:w-4 text-primary-foreground" />
              </div>
              <div>
                <p className="text-[10px] md:text-xs text-muted-foreground">Telefon główny</p>
                <p className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm md:text-base">
                  +48 531 123 661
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

            {/* WhatsApp */}
            <a
              href="https://wa.me/48531123661?text=Dzie%C5%84%20dobry%2C%20pisz%C4%99%20ze%20strony%20dambudteam.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-green-500/10 hover:bg-green-500/20 rounded-lg transition-colors group"
            >
              <div className="p-1.5 md:p-2 bg-green-500 rounded-full">
                <svg className="h-3 w-3 md:h-4 md:w-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div>
                <p className="text-[10px] md:text-xs text-muted-foreground">WhatsApp</p>
                <p className="font-semibold text-foreground group-hover:text-green-600 transition-colors text-sm md:text-base">
                  Napisz do nas
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:kontakt@dambudteam.com"
              className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-muted/50 hover:bg-muted rounded-lg transition-colors group"
            >
              <div className="p-1.5 md:p-2 bg-muted-foreground/20 rounded-full">
                <Mail className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] md:text-xs text-muted-foreground">Email</p>
                <p className="font-medium text-foreground group-hover:text-primary transition-colors text-xs md:text-sm break-all">
                  kontakt@dambudteam.com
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
            "flex items-center gap-1 md:gap-2 bg-white hover:bg-gray-100 text-gray-800 border border-gray-200 px-2 md:px-3 py-3 md:py-4 rounded-r-xl shadow-lg transition-all duration-300 hover:shadow-xl",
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

        {/* Zakładka WhatsApp */}
        <a
          href="https://wa.me/48531123661?text=Dzie%C5%84%20dobry%2C%20pisz%C4%99%20ze%20strony%20dambudteam.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center bg-[#25D366] hover:bg-[#1ebe5a] text-white px-2 md:px-3 py-3 md:py-4 rounded-r-xl shadow-lg transition-all duration-300 hover:shadow-xl"
          aria-label="Napisz na WhatsApp"
        >
          <svg className="h-4 w-4 md:hidden" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          <span
            className="font-semibold text-xs md:text-sm whitespace-nowrap hidden md:block"
            style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
          >
            WhatsApp
          </span>
        </a>

        {/* Zakładka sklep */}
        <Link
          href="/sklep"
          className="flex items-center gap-1 md:gap-2 bg-red-600 hover:bg-red-700 text-white px-2 md:px-3 py-3 md:py-4 rounded-r-xl shadow-lg transition-all duration-300 hover:shadow-xl"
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

        {/* Zakładka polecam - Living Home */}
        <a
          href="https://livinghome-plytki.pl/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center bg-[#1E90FF] hover:bg-[#1a7fe6] text-white px-2 md:px-3 py-3 md:py-4 rounded-r-xl shadow-lg transition-all duration-300 hover:shadow-xl"
          aria-label="Polecam Living Home Płytki"
        >
          <img 
            src="/images/logo-infakt.png" 
            alt="Living Home Płytki" 
            className="h-5 w-5 md:hidden object-contain"
          />
          <span
            className="font-semibold text-xs md:text-sm whitespace-nowrap hidden md:block"
            style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
          >
            Polecam
          </span>
        </a>
      </div>
    </div>
  )
}
