"use client"

import { Bath, Layers, CheckCircle2, Sparkles, Clock, ShieldCheck, FileText } from "lucide-react"
import { BathroomBeforeAfter } from "@/components/bathroom-before-after"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import Link from "next/link"

const pricingData = {
  wallCoveringsInstall: [
    { name: "Kamień w Rolce", price: "180 zł / m²" },
    { name: "Płyta Węglowa", price: "220 zł / m²" },
    { name: "Panel Ścienny STONROK", price: "190 zł / m²" },
    { name: "Płyta Ścienna ROKDEKOR", price: "200 zł / m²" },
    { name: "Fornir Kamienny BEIGE", price: "210 zł / m²" },
  ],
  surfacePreparation: [
    { name: "Przygotowanie i odtłuszczenie podłoża", price: "15 zł / m²" },
    { name: "Gruntowanie pod montaż okładzin", price: "8 zł / m²" },
    { name: "Wyrównanie nierówności (lokalne)", price: "25 zł / m²" },
    { name: "Wyrównanie podłoża masą samopoziomującą", price: "35 zł / m²" },
  ],
  finishingWorks: [
    { name: "Obróbka narożników i krawędzi", price: "40 zł / mb" },
    { name: "Montaż listew wykończeniowych", price: "25 zł / mb" },
    { name: "Wykończenie stref mokrych (strefa prysznica / umywalki)", price: "od 150 zł" },
    { name: "Docinki, wnęki, nietypowe zabudowy", price: "wycena indywidualna" },
  ],
}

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

const benefits = [
  {
    icon: Clock,
    title: "Szybka realizacja",
    description: "Bez długiego bałaganu i kurzu - remont w kilka dni zamiast tygodni",
  },
  {
    icon: ShieldCheck,
    title: "Bez skuwania płytek",
    description: "Montaż bezpośrednio na stare powierzchnie - oszczędzasz czas i pieniądze",
  },
  {
    icon: Sparkles,
    title: "Nowoczesny wygląd",
    description: "Efektowne wykończenie które całkowicie odmieni Twoje wnętrze",
  },
]

interface BathroomRenovationSectionProps {
  title?: string
  subtitle?: string
  description?: string
}

export function BathroomRenovationSection({ title, subtitle, description }: BathroomRenovationSectionProps) {
  return (
    <section id="lazienki" className="py-16 md:py-24 bg-background" aria-labelledby="bathroom-heading">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <header className="text-center mb-12 md:mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">{subtitle || "Nowość w ofercie"}</span>
          <h2 id="bathroom-heading" className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4 text-balance">
            {title || "Remonty łazienek i układanie płytek"}
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            {description || "Specjalizujemy się w remontach łazienek bez skuwania płytek oraz profesjonalnym układaniu płytek ceramicznych i gresowych. Pracujemy precyzyjnie, estetycznie i zgodnie ze sztuką budowlaną. Czas realizacji od 5 do 14 dni w zależności od powierzchni."}
          </p>
        </header>

        {/* Benefits Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="p-6 rounded-xl bg-primary/5 border border-primary/20 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Before & After Section */}
        <BathroomBeforeAfter />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mt-12">
          {/* Bathroom Renovation Card */}
          <article className="p-6 md:p-8 rounded-xl bg-card border border-border">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Bath className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Okładziny ścienne do łazienek</h3>
            </div>
            <p className="text-muted-foreground mb-6">
              Montujemy nowoczesne okładziny ścienne idealne do łazienek i kuchni. Materiały wodoodporne, 
              łatwe w czyszczeniu i niezwykle eleganckie. Możliwość montażu bez skuwania starych płytek.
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
              Zapewniamy dokładne przygotowanie podłoża, estetyczne wykończenia narożników i czysty montaż.
            </p>
          </article>

          {/* Floor Panels Card */}
          <article className="p-6 md:p-8 rounded-xl bg-card border border-border">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Layers className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Panele podłogowe i ścienne</h3>
            </div>
            <p className="text-muted-foreground mb-6">
              Układamy panele podłogowe laminowane oraz nowoczesne panele winylowe SPC, które są trwałe, 
              wodoodporne i idealne do kuchni oraz łazienek. Montaż na click lub klejony.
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
              Doradzamy w wyborze materiału i technologii montażu, aby efekt był trwały i wizualnie spójny z wnętrzem.
            </p>
          </article>
        </div>

        {/* Why Trust Us */}
        <div className="mt-12 p-6 md:p-8 rounded-xl bg-secondary/50 border border-border">
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center">Dlaczego warto nam zaufać?</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              "Doświadczenie w pracy z nowoczesnymi materiałami",
              "Równe, estetyczne i solidne wykonanie",
              "Szybka realizacja i jasne warunki współpracy",
              "Montaż bez skuwania starych powierzchni",
              "Usługi dla mieszkań, domów i biur",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Chcesz odmienić swoją łazienkę, położyć nowe płytki lub panele? Skontaktuj się z nami!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 bg-transparent">
                  <FileText className="w-5 h-5 mr-2" />
                  Cennik
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-foreground">
                    Cennik – Remonty łazienek bez skuwania płytek
                  </DialogTitle>
                </DialogHeader>
                <div className="mt-6 space-y-8">
                  {/* Wall Coverings Installation */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Bath className="w-5 h-5 text-primary" />
                      Okładziny ścienne do łazienek – montaż
                    </h3>
                    <div className="space-y-2">
                      {pricingData.wallCoveringsInstall.map((item) => (
                        <div key={item.name} className="flex justify-between items-center py-2 border-b border-border">
                          <span className="text-foreground">{item.name}</span>
                          <span className="font-semibold text-primary">{item.price}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-3">
                      Montaż bezpośrednio na istniejące płytki lub inne stabilne podłoże – bez skuwania.
                    </p>
                  </div>

                  {/* Surface Preparation */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Layers className="w-5 h-5 text-primary" />
                      Przygotowanie powierzchni
                    </h3>
                    <div className="space-y-2">
                      {pricingData.surfacePreparation.map((item) => (
                        <div key={item.name} className="flex justify-between items-center py-2 border-b border-border">
                          <span className="text-foreground">{item.name}</span>
                          <span className="font-semibold text-primary">{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Finishing Works */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-primary" />
                      Prace wykończeniowe
                    </h3>
                    <div className="space-y-2">
                      {pricingData.finishingWorks.map((item) => (
                        <div key={item.name} className="flex justify-between items-center py-2 border-b border-border">
                          <span className="text-foreground">{item.name}</span>
                          <span className="font-semibold text-primary">{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA in popup */}
                  <div className="pt-4 border-t border-border text-center">
                    <p className="text-muted-foreground mb-4">
                      Masz pytania dotyczące cen? Skontaktuj się z nami!
                    </p>
                    <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Link href="#kontakt">Zapytaj o szczegóły</Link>
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="#kontakt">Zapytaj o wycenę</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
