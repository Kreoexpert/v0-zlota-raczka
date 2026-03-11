"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, X, Loader2 } from "lucide-react"

export interface InpostPoint {
  name: string
  address: {
    line1: string
    line2: string
  }
  address_details?: {
    city: string
    post_code: string
    street: string
    building_number: string
  }
}

interface InpostGeowidgetProps {
  selectedPoint: InpostPoint | null
  onSelect: (point: InpostPoint) => void
  onClear: () => void
}

// Extend JSX to allow the custom element
declare global {
  namespace JSX {
    interface IntrinsicElements {
      "inpost-geowidget": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          onpoint?: string
          language?: string
          config?: string
        },
        HTMLElement
      >
    }
  }
}

export function InpostGeowidget({ selectedPoint, onSelect, onClear }: InpostGeowidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const callbackId = useRef(`afterPointSelected_${Date.now()}_${Math.random().toString(36).slice(2)}`)

  useEffect(() => {
    const cbName = callbackId.current
    
    // Register the global callback function that InPost widget calls
    ;(window as Record<string, unknown>)[cbName] = (point: InpostPoint) => {
      console.log("[v0] InPost point selected:", point)
      onSelect(point)
    }

    // Load CSS
    if (!document.querySelector('link[href*="inpost-geowidget.css"]')) {
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = "https://geowidget.inpost.pl/inpost-geowidget.css"
      document.head.appendChild(link)
    }

    // Load Script
    if (!document.querySelector('script[src*="inpost-geowidget.js"]')) {
      const script = document.createElement("script")
      script.src = "https://geowidget.inpost.pl/inpost-geowidget.js"
      script.defer = true
      script.onload = () => {
        setIsLoading(false)
      }
      document.head.appendChild(script)
    } else {
      setIsLoading(false)
    }

    return () => {
      delete (window as Record<string, unknown>)[cbName]
    }
  }, [onSelect])

  return (
    <div className="flex flex-col gap-3">
      {/* Selected point display */}
      {selectedPoint ? (
        <div className="flex items-start gap-3 p-3 bg-primary/10 border border-primary/30 rounded-lg">
          <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-foreground">{selectedPoint.name}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{selectedPoint.address.line1}</p>
            <p className="text-xs text-muted-foreground">{selectedPoint.address.line2}</p>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="p-1 text-muted-foreground hover:text-destructive transition-colors rounded"
            aria-label="Zmien paczkomat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
          <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
          <p className="text-sm text-amber-600 dark:text-amber-400">
            Kliknij paczkomat na mapie aby go wybrac
          </p>
        </div>
      )}

      {/* InPost Geowidget */}
      <div
        ref={containerRef}
        className="w-full rounded-lg overflow-hidden border border-border relative"
        style={{ height: 420 }}
      >
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-card z-10">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        )}
        <inpost-geowidget
          onpoint={callbackId.current}
          language="pl"
          config="parcelCollect"
          style={{ width: "100%", height: "100%", display: "block" }}
        />
      </div>
    </div>
  )
}
