"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, X, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export interface InpostPoint {
  name: string
  address: {
    line1: string
    line2: string
  }
}

interface InpostGeowidgetProps {
  selectedPoint: InpostPoint | null
  onSelect: (point: InpostPoint) => void
  onClear: () => void
}

// Lista popularnych paczkomaów InPost w Polsce
const POPULAR_PACZKOMATY: InpostPoint[] = [
  {
    name: "WAW001",
    address: { line1: "Warszawa, Aleje Jerozolimskie 123", line2: "00-001 Warszawa" },
  },
  {
    name: "WAW002",
    address: { line1: "Warszawa, Marszałkowska 45", line2: "00-025 Warszawa" },
  },
  {
    name: "WAW003",
    address: { line1: "Warszawa, ul. Puławska 200", line2: "02-670 Warszawa" },
  },
  {
    name: "WAW004",
    address: { line1: "Warszawa, Piazza Unii Europejskiej 1", line2: "00-844 Warszawa" },
  },
  {
    name: "WAW005",
    address: { line1: "Warszawa, ul. Żwirki i Wigury 99", line2: "02-089 Warszawa" },
  },
  {
    name: "WAW006",
    address: { line1: "Warszawa, Emilii Plater 53", line2: "00-113 Warszawa" },
  },
  {
    name: "WAW007",
    address: { line1: "Warszawa, ul. Prusa 2", line2: "00-493 Warszawa" },
  },
  {
    name: "WAW008",
    address: { line1: "Warszawa, al. Stanów Zjednoczonych 61", line2: "04-028 Warszawa" },
  },
  {
    name: "KRA001",
    address: { line1: "Kraków, Rynek Główny 1", line2: "31-042 Kraków" },
  },
  {
    name: "WRO001",
    address: { line1: "Wrocław, ul. Oławska 5", line2: "50-123 Wrocław" },
  },
  {
    name: "POZ001",
    address: { line1: "Poznań, ul. Święty Marcin 12", line2: "61-808 Poznań" },
  },
  {
    name: "GDN001",
    address: { line1: "Gdańsk, ul. Długa 41", line2: "80-830 Gdańsk" },
  },
]

export function InpostGeowidget({ selectedPoint, onSelect, onClear }: InpostGeowidgetProps) {
  const [searchValue, setSearchValue] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const filteredPaczkomaty = POPULAR_PACZKOMATY.filter(
    (p) =>
      p.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      p.address.line1.toLowerCase().includes(searchValue.toLowerCase())
  )

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div ref={containerRef} className="w-full">
      {selectedPoint ? (
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <p className="font-semibold text-foreground">{selectedPoint.name}</p>
              </div>
              <p className="text-sm text-muted-foreground">{selectedPoint.address.line1}</p>
              <p className="text-sm text-muted-foreground">{selectedPoint.address.line2}</p>
            </div>
            <button
              onClick={onClear}
              className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground flex-shrink-0"
              aria-label="Zmień paczkomat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              type="text"
              placeholder="Wyszukaj paczkomat (np. WAW001, Warszawa)..."
              value={searchValue}
              onChange={(e) => {
                setSearchValue(e.target.value)
                setIsOpen(true)
              }}
              onFocus={() => setIsOpen(true)}
              className="pl-9 bg-input text-foreground"
            />
          </div>

          {isOpen && filteredPaczkomaty.length > 0 && (
            <div className="border border-border rounded-lg bg-card overflow-hidden max-h-64 overflow-y-auto">
              {filteredPaczkomaty.map((point) => (
                <button
                  key={point.name}
                  onClick={() => {
                    onSelect(point)
                    setSearchValue("")
                    setIsOpen(false)
                  }}
                  className="w-full text-left px-4 py-3 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors flex items-start gap-3"
                >
                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground text-sm">{point.name}</p>
                    <p className="text-xs text-muted-foreground">{point.address.line1}</p>
                    <p className="text-xs text-muted-foreground">{point.address.line2}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {isOpen && searchValue && filteredPaczkomaty.length === 0 && (
            <div className="border border-border rounded-lg bg-card p-4 text-center">
              <p className="text-sm text-muted-foreground">Nie znaleziono paczkomaów dla "{searchValue}"</p>
            </div>
          )}

          {!isOpen && !searchValue && (
            <div className="text-xs text-muted-foreground bg-card border border-border rounded-lg p-3">
              <p className="mb-2 font-semibold">Dostępne paczkomaty:</p>
              <p>Wpisz numer paczkomatu (np. WAW001) lub nazwę miasta, aby wyszukać paczkomat InPost.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
