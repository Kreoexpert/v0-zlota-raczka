"use client"

import { Layers, CheckCircle2, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import Link from "next/link"

/* ── Dane ── */

const wallCoverings = [
  "Kamień w Rolce",
  "Płyta Węglowa",
  "Panel Ścienny STONROK",
  "Płyta Ścienna ROKDEKOR",
  "Fornir Kamienny BEIGE",
]

const floorTypes = [
  "Panele laminowane",
  "Panele winylowe SPC",
  "Panele winylowe na click",
  "Panele winylowe klejone",
  "Panele ścienne dekoracyjne",
]

const pricingData = {
  wallCoveringsInstall: [
    { name: "Kamień w Rolce", price: "180 zł / m\u00B2" },
    { name: "Płyta Węglowa", price: "220 zł / m\u00B2" },
    { name: "Panel Ścienny STONROK", price: "190 zł / m\u00B2" },
    { name: "Płyta Ścienna ROKDEKOR", price: "200 zł / m\u00B2" },
    { name: "Fornir Kamienny BEIGE", price: "210 zł / m\u00B2" },
  ],
  surfacePreparation: [
    { name: "Przygotowanie i odtłuszczenie podłoża", price: "15 zł / m\u00B2" },
    { name: "Gruntowanie pod montaż okładzin", price: "8 zł / m\u00B2" },
    { name: "Wyrównanie nierówności (lokalne)", price: "25 zł / m\u00B2" },
    { name: "Wyrównanie podłoża masą samopoziomującą", price: "35 zł / m\u00B2" },
  ],
  finishingWorks: [
    { name: "Obróbka narożników i krawędzi", price: "40 zł / mb" },
    { name: "Montaż listew wykończeniowych", price: "25 zł / mb" },
    { name: "Wykończenie stref mokrych (strefa prysznica / umywalki)", price: "od 150 zł" },
    { name: "Docinki, wnęki, nietypowe zabudowy", price: "wycena indywidualna" },
  ],
}

/* ── Komponent ── */

interface PanelsSectionProps {
  title?: string
  subtitle?: string
  description?: string
}

export function PanelsSection({ title, subtitle, description }: PanelsSectionProps) {
  return (
    <section
      id="panele"
      className="py-16 md:py-24 bg-secondary/30"
      aria-labelledby="panels-heading"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <header className="text-center mb-12 md:mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            {subtitle || "Podłogi i ściany"}
          </span>
          <h2
            id="panels-heading"
            className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4 text-balance"
          >
            {title || "Panele podłogowe, ścienne i okładziny"}
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            {description ||
              "Układamy panele podłogowe i ścienne oraz montujemy nowoczesne okładziny ścienne do łazienek, kuchni i pomieszczeń mieszkalnych. Doradzamy w wyborze materiału i technologii montażu."}
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Wall Coverings Card */}
          <article className="p-6 md:p-8 rounded-xl bg-card border border-border">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary"
                >
                  <rect x="2" y="2" width="8" height="8" rx="1" />
                  <rect x="14" y="2" width="8" height="8" rx="1" />
                  <rect x="2" y="14" width="8" height="8" rx="1" />
                  <rect x="14" y="14" width="8" height="8" rx="1" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Okładziny ścienne
              </h3>
            </div>
            <p className="text-muted-foreground mb-6">
              Montujemy nowoczesne okładziny ścienne idealne do łazienek i
              kuchni. Materiały wodoodporne, łatwe w czyszczeniu i niezwykle
              eleganckie. Możliwość montażu na istniejące powierzchnie bez
              skuwania.
            </p>
            <ul className="space-y-3 mb-6">
              {wallCoverings.map((item) => (
                <li key={item} className="flex items-center gap-3 text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">
              Zapewniamy dokładne przygotowanie podłoża, estetyczne wykończenia
              narożników i czysty montaż.
            </p>
          </article>

          {/* Floor Panels Card */}
          <article className="p-6 md:p-8 rounded-xl bg-card border border-border">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Layers className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Panele podłogowe i ścienne
              </h3>
            </div>
            <p className="text-muted-foreground mb-6">
              Układamy panele podłogowe laminowane oraz nowoczesne panele
              winylowe SPC, które są trwałe, wodoodporne i idealne do kuchni
              oraz łazienek. Montaż na click lub klejony.
            </p>
            <ul className="space-y-3 mb-6">
              {floorTypes.map((item) => (
                <li key={item} className="flex items-center gap-3 text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">
              Doradzamy w wyborze materiału i technologii montażu, aby efekt był
              trwały i wizualnie spójny z wnętrzem.
            </p>
          </article>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Szukasz fachowca do położenia paneli lub okładzin ściennych? Napisz
            do nas!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10 bg-transparent"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  Cennik okładzin
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-foreground">
                    Cennik - Okładziny ścienne i przygotowanie powierzchni
                  </DialogTitle>
                </DialogHeader>
                <div className="mt-6 space-y-8">
                  {/* Wall Coverings Installation */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Layers className="w-5 h-5 text-primary" />
                      Okładziny ścienne - montaż
                    </h3>
                    <div className="space-y-2">
                      {pricingData.wallCoveringsInstall.map((item) => (
                        <div
                          key={item.name}
                          className="flex justify-between items-center py-2 border-b border-border"
                        >
                          <span className="text-foreground">{item.name}</span>
                          <span className="font-semibold text-primary">
                            {item.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Surface Preparation */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Layers className="w-5 h-5 text-primary" />
                      Przygotowanie powierzchni
                    </h3>
                    <div className="space-y-2">
                      {pricingData.surfacePreparation.map((item) => (
                        <div
                          key={item.name}
                          className="flex justify-between items-center py-2 border-b border-border"
                        >
                          <span className="text-foreground">{item.name}</span>
                          <span className="font-semibold text-primary">
                            {item.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Finishing Works */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Layers className="w-5 h-5 text-primary" />
                      Prace wykończeniowe
                    </h3>
                    <div className="space-y-2">
                      {pricingData.finishingWorks.map((item) => (
                        <div
                          key={item.name}
                          className="flex justify-between items-center py-2 border-b border-border"
                        >
                          <span className="text-foreground">{item.name}</span>
                          <span className="font-semibold text-primary">
                            {item.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA in popup */}
                  <div className="pt-4 border-t border-border text-center">
                    <p className="text-muted-foreground mb-4">
                      Masz pytania dotyczące cen? Skontaktuj się z nami!
                    </p>
                    <Button
                      asChild
                      size="lg"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      <Link href="#kontakt">Zapytaj o szczegóły</Link>
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Link href="#kontakt">Zapytaj o wycenę</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
