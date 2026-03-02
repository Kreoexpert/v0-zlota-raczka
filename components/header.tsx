"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { Phone, User, ShoppingBag, Calculator, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CartIcon } from "@/components/shop/cart-icon"

const navLinks = [
  { href: "/#uslugi", label: "Uslugi", number: "01" },
  { href: "/zamow-fachowca", label: "Zamow fachowca", number: "02" },
  { href: "/kalkulator", label: "Kalkulator", number: "03" },
  { href: "/cennik", label: "Cennik", number: "04" },
  { href: "/sprzatanie-po-remoncie", label: "Sprzatanie", number: "05" },
  { href: "/sklep", label: "Sklep", number: "06" },
  { href: "/poradnik", label: "Poradnik", number: "07" },
  { href: "/opinie", label: "Opinie", number: "08" },
  { href: "/#kontakt", label: "Kontakt", number: "09" },
]

const quickLinks = [
  { href: "/strefa-klienta", label: "Strefa klienta", icon: User },
  { href: "/program-lojalnosciowy", label: "Program lojalnosciowy", icon: ShoppingBag },
  { href: "/dla-firm", label: "Dla firm", icon: Wrench },
]

function HamburgerButton({ isOpen, onClick }: { isOpen: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="relative z-[60] flex flex-col items-center justify-center w-10 h-10 gap-[5px] group"
      aria-label={isOpen ? "Zamknij menu" : "Otworz menu"}
      aria-expanded={isOpen}
    >
      <span
        className={`block h-[2px] w-6 bg-foreground rounded-full transition-all duration-300 ease-in-out origin-center ${
          isOpen ? "rotate-45 translate-y-[7px]" : "group-hover:w-7 group-hover:bg-primary"
        }`}
      />
      <span
        className={`block h-[2px] w-6 bg-foreground rounded-full transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-0 scale-x-0" : "group-hover:w-4 group-hover:bg-primary"
        }`}
      />
      <span
        className={`block h-[2px] w-6 bg-foreground rounded-full transition-all duration-300 ease-in-out origin-center ${
          isOpen ? "-rotate-45 -translate-y-[7px]" : "group-hover:w-5 group-hover:bg-primary"
        }`}
      />
    </button>
  )
}

function DrawLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 2"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line
        x1="0"
        y1="1"
        x2="200"
        y2="1"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="200"
        strokeDashoffset="200"
        className="animate-draw-line"
        style={{ animationDelay: `${delay}ms` }}
      />
    </svg>
  )
}

function FullscreenMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-500 ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
      }`}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-background/98 backdrop-blur-md" />

      {/* Decorative SVG lines */}
      {isOpen && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {/* Top-right corner decoration */}
          <svg
            className="absolute top-20 right-8 w-32 h-32 text-primary/20"
            viewBox="0 0 120 120"
            fill="none"
          >
            <path
              d="M10 110 L10 10 L110 10"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="200"
              strokeDashoffset="200"
              className="animate-draw-line"
              style={{ animationDelay: "200ms" }}
            />
          </svg>
          {/* Bottom-left corner decoration */}
          <svg
            className="absolute bottom-20 left-8 w-32 h-32 text-primary/20"
            viewBox="0 0 120 120"
            fill="none"
          >
            <path
              d="M110 10 L110 110 L10 110"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="220"
              strokeDashoffset="220"
              className="animate-draw-line"
              style={{ animationDelay: "400ms" }}
            />
          </svg>
          {/* Vertical dashed line */}
          <svg
            className="absolute top-28 left-1/2 -translate-x-1/2 h-[calc(100%-8rem)] w-[1px] text-border/50 hidden lg:block"
            viewBox="0 0 1 500"
            preserveAspectRatio="none"
            fill="none"
          >
            <line
              x1="0.5"
              y1="0"
              x2="0.5"
              y2="500"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 6"
              strokeDashoffset="500"
              className="animate-draw-line-slow"
            />
          </svg>
        </div>
      )}

      {/* Menu content */}
      <div className="fixed inset-0 h-full flex flex-col pt-28 md:pt-28 pb-6 px-4 md:px-12 lg:px-20 overflow-y-auto">
        <div className="flex flex-col lg:flex-row lg:gap-20 flex-1">
          {/* Main navigation */}
          <nav className="flex-1 flex flex-col lg:justify-center" aria-label="Menu glowne">
            <ul className="flex flex-col gap-0">
              {navLinks.map((link, index) => (
                <li
                  key={link.href}
                  className={`transform transition-all duration-500 ease-out ${
                    isOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }`}
                  style={{
                    transitionDelay: isOpen ? `${150 + index * 60}ms` : "0ms",
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className="group flex items-baseline gap-3 md:gap-4 py-1.5 md:py-3"
                  >
                    <span className="text-[10px] md:text-sm font-mono text-primary/60 group-hover:text-primary transition-colors duration-300 w-5 md:w-6">
                      {link.number}
                    </span>
                    <span
                      className={`text-lg md:text-4xl lg:text-3xl font-light tracking-tight transition-all duration-300 ${
                        hoveredIndex === null || hoveredIndex === index
                          ? "text-foreground"
                          : "text-muted-foreground/40"
                      } group-hover:text-primary group-hover:translate-x-2`}
                    >
                      {link.label}
                    </span>
                    {/* Animated underline on hover */}
                    <svg
                      className={`hidden md:block h-[2px] flex-1 max-w-40 text-primary transition-opacity duration-300 ${
                        hoveredIndex === index ? "opacity-100" : "opacity-0"
                      }`}
                      viewBox="0 0 200 2"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <line
                        x1="0"
                        y1="1"
                        x2="200"
                        y2="1"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </Link>
                  {/* Separator line */}
                  {isOpen && index < navLinks.length - 1 && (
                    <DrawLine
                      className="w-full h-[1px] text-border/30"
                      delay={300 + index * 60}
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Side panel */}
          <div
            className={`lg:w-72 flex flex-col justify-center gap-4 md:gap-8 mt-2 lg:mt-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-border/20 transition-all duration-500 ${
              isOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: isOpen ? "700ms" : "0ms" }}
          >
            {/* Quick links - horizontal on mobile */}
            <div>
              <h3 className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2 md:mb-4">
                Szybkie linki
              </h3>
              <div className="flex flex-row flex-wrap gap-x-4 gap-y-2 lg:flex-col lg:gap-3">
                {quickLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-center gap-2 md:gap-3 text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    <link.icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary/60 group-hover:text-primary transition-colors" />
                    <span className="text-xs md:text-sm">{link.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact info */}
            <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-1">
              <a
                href="tel:+48453633382"
                className="group flex items-center gap-2 md:gap-3 text-foreground hover:text-primary transition-colors duration-300"
                onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}
              >
                <Phone className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                <span className="text-sm md:text-lg font-medium">+48 453 633 382</span>
              </a>
              <p className="text-[10px] md:text-xs text-muted-foreground">
                {"Pon-Sob: 7:00 - 20:00"}
              </p>
            </div>

            {/* Fixly badge */}
            <a
              href="https://fixly.pl/profil/2ukmygp6"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center lg:justify-start rounded-md border border-primary/20 bg-secondary/50 px-3 py-2 hover:border-primary/40 hover:bg-secondary transition-all duration-300 w-fit"
            >
              <img
                alt="Polecaja mnie na Fixly"
                width={140}
                height={40}
                src="https://fixly.pl/profil/2ukmygp6/widget-a01-2x.png"
                className="h-[32px] w-auto brightness-110"
                style={{ border: "0 none" }}
              />
            </a>

            {/* CTA */}
            <a href="tel:+48453633382" className="lg:block hidden" onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2 h-12 text-base">
                <Phone className="w-4 h-4" />
                Zadzwon teraz
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Header({ hasTickerBar = false }: { hasTickerBar?: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  // Dispatch custom event when menu opens/closes so other components can react
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("mobile-menu-toggle", { detail: { isOpen: isMenuOpen } }))
  }, [isMenuOpen])

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) {
        closeMenu()
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isMenuOpen, closeMenu])

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-[55] bg-background/95 backdrop-blur-sm border-b border-border transition-colors duration-300 ${
          hasTickerBar ? "top-8" : "top-0"
        } ${isMenuOpen ? "bg-background/98" : ""}`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <Link href="/" className="flex items-center relative z-[60]" onClick={closeMenu}>
              <Image
                src="/images/logo-zlota-raczka.png"
                alt="Zlota Raczka - Uslugi Techniczne Warszawa"
                width={240}
                height={80}
                className="h-14 md:h-18 w-auto"
                style={{ width: "auto" }}
                priority
              />
            </Link>

            {/* Desktop: minimal nav hints */}
            <div className="hidden lg:flex items-center gap-6">
              <Link
                href="/zamow-fachowca"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                <Wrench className="w-4 h-4" />
                <span>Zamow fachowca</span>
              </Link>
              <Link
                href="/kalkulator"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                <Calculator className="w-4 h-4" />
                <span>Kalkulator</span>
              </Link>
              <div className="w-px h-5 bg-border" aria-hidden="true" />
              <a
                href="https://fixly.pl/profil/2ukmygp6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center rounded-md border border-primary/20 bg-secondary/50 px-2.5 py-1.5 hover:border-primary/40 hover:bg-secondary transition-all duration-300"
              >
                <img
                  alt="Polecaja mnie na Fixly"
                  width={120}
                  height={34}
                  src="https://fixly.pl/profil/2ukmygp6/widget-a01-2x.png"
                  className="h-[28px] w-auto brightness-110"
                  style={{ border: "0 none" }}
                />
              </a>
              <div className="w-px h-5 bg-border" aria-hidden="true" />
              <a href="tel:+48453633382" onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}>
                <Button
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>+48 453 633 382</span>
                </Button>
              </a>
            </div>

            {/* Right side actions */}
            <div className="flex items-center gap-1 md:gap-2">
              <CartIcon />
              <a
                href="tel:+48453633382"
                className="lg:hidden p-2 text-primary hover:text-primary/80 transition-colors"
                aria-label="Zadzwon"
                onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}
              >
                <Phone className="w-5 h-5" />
              </a>
              <HamburgerButton
                isOpen={isMenuOpen}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              />
            </div>
          </div>
        </div>
      </header>

      <FullscreenMenu isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  )
}
