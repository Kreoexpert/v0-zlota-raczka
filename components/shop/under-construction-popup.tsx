"use client"

import { useState, useEffect } from "react"
import { X, Wrench, HardHat } from "lucide-react"
import { Button } from "@/components/ui/button"

export function UnderConstructionPopup() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 400)
    return () => clearTimeout(timer)
  }, [])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={() => setIsOpen(false)}
      />

      {/* Popup */}
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full animate-in zoom-in-95 fade-in duration-300 overflow-hidden">
        {/* Top decorative bar */}
        <div className="h-1.5 bg-primary" />

        {/* Close button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 p-1.5 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary/80"
          aria-label="Zamknij"

        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="px-6 pt-8 pb-6 flex flex-col items-center text-center">
          {/* Icon */}
          <div className="relative mb-6">
            <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <HardHat className="w-10 h-10 text-primary" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-lg bg-secondary border border-border flex items-center justify-center">
              <Wrench className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>

          <h2 className="text-xl font-bold text-foreground mb-2 text-balance">
            Sklep w budowie
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-6">
            Pracujemy nad sklepem, aby dostarczyć Ci najlepsze elektronarzędzia Erbauer. Możesz już przeglądać produkty!
          </p>

          {/* Progress section */}
          <div className="w-full mb-6">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
              <span>Postęp prac</span>
              <span className="font-semibold text-primary">75%</span>
            </div>
            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                style={{ width: "75%" }}
              />
            </div>
          </div>

          {/* CTA */}
          <Button
            onClick={() => setIsOpen(false)}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            size="lg"
          >
            Przeglądaj produkty
          </Button>
        </div>
      </div>
    </div>
  )
}
