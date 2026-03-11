"use client"

import { useEffect, useRef, useCallback } from "react"
import { MapPin, X } from "lucide-react"

export interface InpostPoint {
  name: string
  address: {
    line1: string
    line2: string
  }
  address_details: {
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

declare global {
  interface Window {
    easyPackAsyncInit?: () => void
    easyPack?: {
      init: (config: object) => void
      mapWidget: (id: string, callback: (point: InpostPoint) => void) => void
    }
  }
}

export function InpostGeowidget({ selectedPoint, onSelect, onClear }: InpostGeowidgetProps) {
  const widgetRef = useRef<HTMLDivElement>(null)
  const scriptLoaded = useRef(false)
  const widgetInitialized = useRef(false)

  const initWidget = useCallback(() => {
    if (widgetInitialized.current) return
    if (!window.easyPack || !widgetRef.current) return

    widgetInitialized.current = true

    window.easyPack.init({
      defaultLocale: "pl",
      mapType: "osm",
      searchType: "osm",
      points: {
        types: ["parcel_locker"],
      },
      map: {
        initialTypes: ["parcel_locker"],
      },
    })

    window.easyPack.mapWidget("inpost-map-widget", (point: InpostPoint) => {
      onSelect(point)
    })
  }, [onSelect])

  useEffect(() => {
    if (scriptLoaded.current) {
      initWidget()
      return
    }

    // Load CSS
    const link = document.createElement("link")
    link.rel = "stylesheet"
    link.href = "https://geowidget.inpost.pl/inpost-geowidget.css"
    document.head.appendChild(link)

    // Load JS
    const script = document.createElement("script")
    script.src = "https://geowidget.inpost.pl/inpost-geowidget.js"
    script.defer = true
    script.dataset.token = process.env.NEXT_PUBLIC_INPOST_GEOWIDGET_TOKEN || ""

    script.onload = () => {
      scriptLoaded.current = true
      initWidget()
    }

    document.head.appendChild(script)

    return () => {
      // cleanup
    }
  }, [initWidget])

  return (
    <div className="flex flex-col gap-3">
      {/* Selected point display */}
      {selectedPoint ? (
        <div className="flex items-start gap-3 p-3 bg-primary/10 border border-primary/30 rounded-lg">
          <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-foreground">{selectedPoint.name}</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {selectedPoint.address.line1}
            </p>
            <p className="text-xs text-muted-foreground">
              {selectedPoint.address.line2}
            </p>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="p-1 text-muted-foreground hover:text-destructive transition-colors"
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

      {/* Map widget */}
      <div
        id="inpost-map-widget"
        ref={widgetRef}
        className="w-full rounded-lg overflow-hidden border border-border"
        style={{ height: "400px" }}
      />
    </div>
  )
}
