"use client"

import { useState, useEffect } from "react"
import { ChevronUp } from "lucide-react"

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    const handleMenuToggle = (e: Event) => {
      const customEvent = e as CustomEvent<{ isOpen: boolean }>
      setMenuOpen(customEvent.detail.isOpen)
    }

    window.addEventListener("scroll", toggleVisibility)
    window.addEventListener("mobile-menu-toggle", handleMenuToggle)
    return () => {
      window.removeEventListener("scroll", toggleVisibility)
      window.removeEventListener("mobile-menu-toggle", handleMenuToggle)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:bg-primary/90 hover:scale-110 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      } ${menuOpen ? "max-lg:!opacity-0 max-lg:!pointer-events-none max-lg:!translate-y-10" : ""}`}
      aria-label="Przewiń do góry"
    >
      <ChevronUp className="h-6 w-6" />
    </button>
  )
}
