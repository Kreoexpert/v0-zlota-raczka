"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PopupClientProps {
  title: string
  description: string
  imageUrl: string | null
}

export function PopupClient({ title, description, imageUrl }: PopupClientProps) {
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
          className="absolute top-4 right-4 p-1.5 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary/80 z-10"
          aria-label="Zamknij"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="px-6 pt-8 pb-6 flex flex-col items-center text-center">
          {/* Image */}
          {imageUrl && (
            <div className="relative w-full h-40 mb-6 -mx-6 -mt-8">
              <Image
                src={imageUrl}
                alt={title}
                fill
                className="object-cover"
              />
            </div>
          )}

          <h2 className="text-xl font-bold text-foreground mb-2 text-balance">
            {title}
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-6">
            {description}
          </p>

          {/* CTA */}
          <Button
            onClick={() => setIsOpen(false)}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            size="lg"
          >
            OK
          </Button>
        </div>
      </div>
    </div>
  )
}
