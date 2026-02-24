"use client"

import { useState } from "react"
import { Check, X, Minus, Crown, AlertTriangle, Wrench, Phone, ArrowRight } from "lucide-react"

const comparisonData = [
  {
    category: "Gwarancja na prace",
    zlotaRaczka: { value: true, label: "12 miesięcy gwarancji" },
    olx: { value: "partial", label: "Ustna lub brak" },
    diy: { value: false, label: "Brak" },
  },
  {
    category: "Czas reakcji",
    zlotaRaczka: { value: true, label: "Nawet tego samego dnia" },
    olx: { value: "partial", label: "1-7 dni oczekiwania" },
    diy: { value: "partial", label: "Kiedy znajdziesz czas" },
  },
  {
    category: "Faktura VAT",
    zlotaRaczka: { value: true, label: "Zawsze" },
    olx: { value: false, label: "Rzadko" },
    diy: { value: false, label: "Nie dotyczy" },
  },
  {
    category: "Wycena z góry",
    zlotaRaczka: { value: true, label: "Tak, przed rozpoczęciem" },
    olx: { value: "partial", label: "Często 'wyjdzie w praniu'" },
    diy: { value: false, label: "Trudno oszacować" },
  },
  {
    category: "Ubezpieczenie OC",
    zlotaRaczka: { value: true, label: "Pełne ubezpieczenie" },
    olx: { value: false, label: "Zwykle brak" },
    diy: { value: false, label: "Brak" },
  },
  {
    category: "Czystość po pracy",
    zlotaRaczka: { value: true, label: "Sprzątamy po sobie" },
    olx: { value: "partial", label: "Różnie bywa" },
    diy: { value: "partial", label: "Własny bałagan" },
  },
  {
    category: "Narzędzia i materiały",
    zlotaRaczka: { value: true, label: "Przywozimy ze sobą" },
    olx: { value: "partial", label: "Różnie bywa" },
    diy: { value: false, label: "Trzeba kupić samemu" },
  },
  {
    category: "Program lojalnościowy",
    zlotaRaczka: { value: true, label: "Rabaty dla stałych klientów" },
    olx: { value: false, label: "Brak" },
    diy: { value: false, label: "Nie dotyczy" },
  },
  {
    category: "Dostępność",
    zlotaRaczka: { value: true, label: "Pon-Sob, również wieczory" },
    olx: { value: "partial", label: "Ograniczona" },
    diy: { value: "partial", label: "Twój wolny czas" },
  },
]

function StatusIcon({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
        <Check className="w-4 h-4 text-primary" />
      </div>
    )
  }
  if (value === "partial") {
    return (
      <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center">
        <Minus className="w-4 h-4 text-amber-500" />
      </div>
    )
  }
  return (
    <div className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center">
      <X className="w-4 h-4 text-destructive" />
    </div>
  )
}

function CompareCard({
  title,
  subtitle,
  icon: Icon,
  recommended,
  items,
  type,
}: {
  title: string
  subtitle: string
  icon: React.ElementType
  recommended?: boolean
  items: { value: boolean | string; label: string }[]
  type: "zlota" | "olx" | "diy"
}) {
  const borderClass = recommended
    ? "border-primary ring-1 ring-primary/30"
    : "border-border"

  return (
    <div
      className={`relative rounded-2xl border ${borderClass} bg-card overflow-hidden flex flex-col transition-all duration-300 hover:translate-y-[-4px] hover:shadow-lg hover:shadow-primary/5`}
    >
      {recommended && (
        <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-semibold tracking-wide flex items-center justify-center gap-2">
          <Crown className="w-4 h-4" />
          Rekomendowane
        </div>
      )}

      <div className={`p-6 ${recommended ? "pt-4" : "pt-6"}`}>
        <div className="flex items-center gap-3 mb-2">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              recommended
                ? "bg-primary/15"
                : type === "olx"
                  ? "bg-amber-500/10"
                  : "bg-muted"
            }`}
          >
            <Icon
              className={`w-5 h-5 ${
                recommended
                  ? "text-primary"
                  : type === "olx"
                    ? "text-amber-500"
                    : "text-muted-foreground"
              }`}
            />
          </div>
          <div>
            <h3 className="font-bold text-foreground text-lg">{title}</h3>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{subtitle}</p>

        <div className="flex flex-col gap-3">
          {items.map((item, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="mt-0.5 shrink-0">
                <StatusIcon value={item.value} />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-muted-foreground/70 uppercase tracking-wider font-medium">
                  {comparisonData[index].category}
                </span>
                <span
                  className={`text-sm ${
                    item.value === true
                      ? "text-foreground font-medium"
                      : item.value === "partial"
                        ? "text-muted-foreground"
                        : "text-muted-foreground/60"
                  }`}
                >
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {recommended && (
        <div className="p-6 pt-2 mt-auto">
          <a
            href="tel:+48531890827"
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            <Phone className="w-4 h-4" />
            Zadzwoń teraz
          </a>
        </div>
      )}
    </div>
  )
}

function CompareTable() {
  return (
    <div className="overflow-x-auto overflow-y-hidden rounded-2xl border border-border">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left p-4 text-sm font-medium text-muted-foreground w-[200px]">
              Kryterium
            </th>
            <th className="p-4 text-center">
              <div className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
                  <Crown className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm font-bold text-primary">Złota Rączka</span>
              </div>
            </th>
            <th className="p-4 text-center">
              <div className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                </div>
                <span className="text-sm font-semibold text-muted-foreground">Fachowiec z OLX</span>
              </div>
            </th>
            <th className="p-4 text-center">
              <div className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                  <Wrench className="w-4 h-4 text-muted-foreground" />
                </div>
                <span className="text-sm font-semibold text-muted-foreground">Samodzielnie</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {comparisonData.map((row, index) => (
            <tr
              key={row.category}
              className={`border-b border-border/50 last:border-b-0 ${
                index % 2 === 0 ? "bg-card" : "bg-secondary/30"
              }`}
            >
              <td className="p-4 text-sm font-medium text-foreground">{row.category}</td>
              <td className="p-4">
                <div className="flex flex-col items-center gap-1">
                  <StatusIcon value={row.zlotaRaczka.value} />
                  <span className="text-xs text-center text-foreground font-medium">
                    {row.zlotaRaczka.label}
                  </span>
                </div>
              </td>
              <td className="p-4">
                <div className="flex flex-col items-center gap-1">
                  <StatusIcon value={row.olx.value} />
                  <span className="text-xs text-center text-muted-foreground">
                    {row.olx.label}
                  </span>
                </div>
              </td>
              <td className="p-4">
                <div className="flex flex-col items-center gap-1">
                  <StatusIcon value={row.diy.value} />
                  <span className="text-xs text-center text-muted-foreground/60">
                    {row.diy.label}
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface CompareSectionProps {
  title?: string
  subtitle?: string
  description?: string
}

export function CompareSection({ title, subtitle, description }: CompareSectionProps) {
  const [view, setView] = useState<"cards" | "table">("cards")

  const zlotaItems = comparisonData.map((d) => d.zlotaRaczka)
  const olxItems = comparisonData.map((d) => d.olx)
  const diyItems = comparisonData.map((d) => d.diy)

  return (
    <section id="porownanie" className="py-16 md:py-24 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/[0.03] blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            {subtitle || "Porównanie"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4 text-balance">
            {title || "Dlaczego warto wybrać profesjonalistę?"}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {description || "Zobacz jak wypadamy na tle alternatyw. Porównaj i przekonaj się, że profesjonalna usługa to najlepsza inwestycja."}
          </p>
        </div>

        {/* View toggle */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-xl bg-secondary/50 border border-border p-1 gap-1">
            <button
              onClick={() => setView("cards")}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                view === "cards"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Karty
            </button>
            <button
              onClick={() => setView("table")}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                view === "table"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Tabela
            </button>
          </div>
        </div>

        {/* Cards view */}
        {view === "cards" && (
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            <CompareCard
              title="Złota Rączka"
              subtitle="Profesjonalny serwis z gwarancją, ubezpieczeniem i pełną obsługą."
              icon={Crown}
              recommended
              items={zlotaItems}
              type="zlota"
            />
            <CompareCard
              title="Fachowiec z OLX"
              subtitle="Przypadkowy wykonawca bez gwarancji i weryfikacji."
              icon={AlertTriangle}
              items={olxItems}
              type="olx"
            />
            <CompareCard
              title="Samodzielna naprawa"
              subtitle="Naprawa na własną rękę z ryzykiem błędów i kosztów."
              icon={Wrench}
              items={diyItems}
              type="diy"
            />
          </div>
        )}

        {/* Table view */}
        {view === "table" && (
          <div className="max-w-5xl mx-auto">
            <CompareTable />
          </div>
        )}

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6 text-sm">
            Nie ryzykuj. Wybierz sprawdzonego fachowca z gwarancją na wykonane prace.
          </p>
          <a
            href="tel:+48531890827"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity text-base"
          >
            <Phone className="w-5 h-5" />
            Zamów fachowca
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
