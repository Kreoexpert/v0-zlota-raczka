"use client"

import { useState, useEffect, useMemo, useRef } from "react"
import { MapPin, X, Loader2, Search, MapIcon, List, Navigation } from "lucide-react"
import dynamic from "next/dynamic"

// Types
export interface InpostLocker {
  name: string
  address: {
    line1: string
    line2: string
  }
  location: {
    latitude: number
    longitude: number
  }
  location_description?: string
  opening_hours?: string
  type?: string[]
}

interface InpostMapProps {
  selectedPoint: InpostLocker | null
  onSelect: (point: InpostLocker) => void
  onClear: () => void
}

// Dynamically import map component to avoid SSR issues with Leaflet
const MapComponent = dynamic(() => import("./inpost-map-leaflet"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-muted/30">
      <Loader2 className="w-8 h-8 text-primary animate-spin" />
    </div>
  ),
})

export function InpostMap({ selectedPoint, onSelect, onClear }: InpostMapProps) {
  const [lockers, setLockers] = useState<InpostLocker[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"map" | "list">("map")
  const [mapCenter, setMapCenter] = useState<[number, number]>([52.2297, 21.0122]) // Warsaw default
  const [mapZoom, setMapZoom] = useState(6)
  const searchInputRef = useRef<HTMLInputElement>(null)

  // Fetch lockers from InPost public API
  useEffect(() => {
    async function fetchLockers() {
      try {
        setLoading(true)
        setError(null)
        
        // InPost public API endpoint (no token required)
        const response = await fetch("/api/inpost-lockers")
        
        if (!response.ok) {
          throw new Error("Nie udalo sie pobrac listy paczkomatow")
        }
        
        const data = await response.json()
        setLockers(data.lockers || [])
      } catch (err) {
        console.error("[v0] Error fetching lockers:", err)
        setError("Nie udalo sie zaladowac paczkomatow. Sprobuj ponownie.")
      } finally {
        setLoading(false)
      }
    }
    
    fetchLockers()
  }, [])

  // Filter lockers based on search query
  const filteredLockers = useMemo(() => {
    if (!searchQuery.trim()) return lockers
    
    const query = searchQuery.toLowerCase().trim()
    return lockers.filter((locker) => {
      const name = locker.name.toLowerCase()
      const address = locker.address.line1.toLowerCase()
      const city = locker.address.line2.toLowerCase()
      return name.includes(query) || address.includes(query) || city.includes(query)
    })
  }, [lockers, searchQuery])

  // Handle search and center map on results
  const handleSearch = () => {
    if (filteredLockers.length > 0) {
      const first = filteredLockers[0]
      setMapCenter([first.location.latitude, first.location.longitude])
      setMapZoom(14)
    }
  }

  // Get user location
  const handleGetLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMapCenter([position.coords.latitude, position.coords.longitude])
          setMapZoom(14)
        },
        (err) => {
          console.error("[v0] Geolocation error:", err)
        }
      )
    }
  }

  const handleSelectLocker = (locker: InpostLocker) => {
    onSelect(locker)
    setMapCenter([locker.location.latitude, locker.location.longitude])
    setMapZoom(16)
  }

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
            {selectedPoint.location_description && (
              <p className="text-xs text-muted-foreground/70 mt-1 italic">{selectedPoint.location_description}</p>
            )}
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
            Wyszukaj lub kliknij paczkomat na mapie aby go wybrac
          </p>
        </div>
      )}

      {/* Search and controls */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Szukaj po nazwie, adresie lub miescie..."
            className="w-full pl-10 pr-4 py-2.5 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleSearch}
            className="px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Szukaj
          </button>
          <button
            type="button"
            onClick={handleGetLocation}
            className="p-2.5 bg-muted border border-border rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
            title="Moja lokalizacja"
          >
            <Navigation className="w-4 h-4" />
          </button>
          <div className="flex border border-border rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => setViewMode("map")}
              className={`p-2.5 transition-colors ${viewMode === "map" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
              title="Widok mapy"
            >
              <MapIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`p-2.5 transition-colors ${viewMode === "list" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
              title="Widok listy"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="w-full h-[420px] flex items-center justify-center bg-muted/30 rounded-lg border border-border">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <p className="text-sm text-muted-foreground">Ladowanie paczkomatow...</p>
          </div>
        </div>
      )}

      {/* Map or List view */}
      {!loading && !error && (
        <>
          {viewMode === "map" ? (
            <div className="w-full rounded-lg overflow-hidden border border-border" style={{ height: 420 }}>
              <MapComponent
                lockers={filteredLockers}
                selectedPoint={selectedPoint}
                onSelect={handleSelectLocker}
                center={mapCenter}
                zoom={mapZoom}
                onCenterChange={setMapCenter}
                onZoomChange={setMapZoom}
              />
            </div>
          ) : (
            <div className="w-full h-[420px] overflow-y-auto border border-border rounded-lg bg-card">
              {filteredLockers.length === 0 ? (
                <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                  Nie znaleziono paczkomatow dla podanego zapytania
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {filteredLockers.slice(0, 100).map((locker) => {
                    const isSelected = selectedPoint?.name === locker.name
                    return (
                      <button
                        key={locker.name}
                        type="button"
                        onClick={() => handleSelectLocker(locker)}
                        className={`w-full p-3 text-left hover:bg-muted/50 transition-colors ${isSelected ? "bg-primary/10" : ""}`}
                      >
                        <p className={`text-sm font-semibold ${isSelected ? "text-primary" : "text-foreground"}`}>
                          {locker.name}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">{locker.address.line1}</p>
                        <p className="text-xs text-muted-foreground">{locker.address.line2}</p>
                        {locker.location_description && (
                          <p className="text-xs text-muted-foreground/70 mt-1 italic">{locker.location_description}</p>
                        )}
                      </button>
                    )
                  })}
                  {filteredLockers.length > 100 && (
                    <div className="p-3 text-center text-xs text-muted-foreground">
                      Pokazano 100 z {filteredLockers.length} wynikow. Zawez wyszukiwanie aby zobaczyc wiecej.
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Results count */}
          <p className="text-xs text-muted-foreground">
            Znaleziono {filteredLockers.length} paczkomatow
            {searchQuery && ` dla "${searchQuery}"`}
          </p>
        </>
      )}
    </div>
  )
}
