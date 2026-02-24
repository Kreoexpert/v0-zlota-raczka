"use client"

import { Thermometer, Zap, CheckCircle2, Timer, Gauge, Smartphone, Info, FileText, Settings, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import Link from "next/link"
import Image from "next/image"

const pricingData = {
  heatingSystems: [
    { name: "Montaż folii grzewczych pod panele laminowane i podłogi pływające", price: "80 zł / m²" },
    { name: "Montaż mat grzewczych pod płytki i gres", price: "90 zł / m²" },
  ],
  installation: [
    { name: "Montaż termostatu manualnego", price: "150 zł / szt." },
    { name: "Montaż termostatu smart Wi-Fi", price: "250 zł / szt." },
    { name: "Podłączenie systemu do instalacji elektrycznej", price: "200 zł" },
    { name: "Konfiguracja sterowania i aplikacji mobilnej", price: "100 zł" },
  ],
  additionalWorks: [
    { name: "Przygotowanie podłoża pod ogrzewanie", price: "15 zł / m²" },
    { name: "Ułożenie warstwy izolacyjnej", price: "20 zł / m²" },
    { name: "Pomiary instalacji i testy bezpieczeństwa", price: "w cenie montażu" },
    { name: "Uruchomienie systemu i instruktaż użytkownika", price: "w cenie montażu" },
  ],
}

const serviceScope = [
  "Montaż folii grzewczych na podczerwień pod panele i podłogi pływające",
  "Montaż mat grzewczych pod płytki i gres",
  "Instalacja termostatów (manualnych i smart Wi-Fi)",
  "Podłączenie do instalacji elektrycznej",
  "Konfiguracja sterowania i aplikacji mobilnej",
  "Testy, uruchomienie i instruktaż użytkowania",
]

const benefits = [
  {
    icon: Timer,
    title: "Szybki montaż",
    description: "Bez kucia i dużych remontów - realizacja w krótkim czasie",
  },
  {
    icon: Gauge,
    title: "Równomierne ciepło",
    description: "Wysoki komfort termiczny i przyjemne uczucie ciepła",
  },
  {
    icon: Zap,
    title: "Niskie koszty",
    description: "Energooszczędne rozwiązanie z niskimi kosztami eksploatacji",
  },
  {
    icon: Smartphone,
    title: "Smart sterowanie",
    description: "Nowoczesne termostaty Wi-Fi z aplikacją mobilną",
  },
]

interface InfraredHeatingSectionProps {
  title?: string
  subtitle?: string
  description?: string
}

export function InfraredHeatingSection({ title, subtitle, description }: InfraredHeatingSectionProps) {
  return (
    <section id="ogrzewanie" className="py-16 md:py-24 bg-secondary/30" aria-labelledby="heating-heading">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <header className="text-center mb-12 md:mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">{subtitle || "Nowość w ofercie"}</span>
          <h2 id="heating-heading" className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4 text-balance">
            {title || "Montaż ogrzewania podłogowego na podczerwień"}
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            {description || "Oferujemy profesjonalny montaż nowoczesnego ogrzewania elektrycznego na podczerwień – folii oraz mat grzewczych. To energooszczędne i bezemisyjne rozwiązanie, idealne do mieszkań, domów, biur oraz lokali usługowych."}
          </p>
        </header>

        {/* Benefits Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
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

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Heating Foil Card */}
          <article className="p-6 md:p-8 rounded-xl bg-card border border-border">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Thermometer className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Folie grzewcze na podczerwień</h3>
            </div>
            
            {/* Image */}
            <div className="relative w-full h-48 mb-6 rounded-lg overflow-hidden bg-muted">
              <Image
                src="/images/folia-grzewcza.webp"
                alt="Folia grzewcza na podczerwień - nowoczesne ogrzewanie podłogowe"
                fill
                className="object-contain p-4"
              />
            </div>
            
            <p className="text-muted-foreground mb-6">
              Folie grzewcze na podczerwień to idealne rozwiązanie pod panele laminowane i podłogi pływające. 
              Cienka konstrukcja nie podnosi poziomu podłogi, a montaż jest szybki i czysty.
            </p>
            <ul className="space-y-2 mb-4">
              {["Montaż pod panele i podłogi pływające", "Grubość zaledwie 0,3mm", "Równomierne rozprowadzanie ciepła", "Brak efektu suchego powietrza"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-foreground text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Heating Mat Card */}
          <article className="p-6 md:p-8 rounded-xl bg-card border border-border">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Maty grzewcze pod płytki</h3>
            </div>
            
            {/* Image */}
            <div className="relative w-full h-48 mb-6 rounded-lg overflow-hidden bg-muted">
              <Image
                src="/images/mata-grzewcza.webp"
                alt="Mata grzewcza pod płytki - ogrzewanie podłogowe do łazienki"
                fill
                className="object-contain p-4"
              />
            </div>
            
            <p className="text-muted-foreground mb-6">
              Maty grzewcze są idealnym rozwiązaniem pod płytki ceramiczne i gres. 
              Zapewniają komfortowe ciepło w łazienkach, kuchniach i przedpokojach.
            </p>
            <ul className="space-y-2 mb-4">
              {["Montaż pod płytki i gres", "Idealne do łazienek i kuchni", "Trwałość ponad 50 lat", "Przyjemne ciepło pod stopami"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-foreground text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Service Scope */}
        <div className="mt-12 p-6 md:p-8 rounded-xl bg-card border border-border">
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center">Zakres usługi</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {serviceScope.map((item, index) => (
              <div key={item} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-xs font-semibold text-primary">{index + 1}</span>
                </div>
                <span className="text-sm text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Why Worth It */}
        <div className="mt-8 p-6 md:p-8 rounded-xl bg-secondary/50 border border-border">
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center">Dlaczego warto?</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              "Szybki montaż bez kucia i dużych remontów",
              "Równomierne ciepło i wysoki komfort",
              "Niskie koszty eksploatacji",
              "Nowoczesne sterowanie temperaturą",
              "Idealne do nowych i remontowanych wnętrz",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Note */}
        <div className="mt-8 p-4 rounded-lg bg-primary/5 border border-primary/20 flex items-start gap-3">
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Działamy solidnie, czysto i zgodnie ze sztuką.</strong> Doradzamy najlepsze rozwiązanie pod konkretne pomieszczenie, 
            uwzględniając rodzaj podłoża, izolację termiczną i preferencje użytkownika.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Zainteresowany ogrzewaniem podłogowym na podczerwień? Skontaktuj się z nami po bezpłatną wycenę!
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
                    Cennik – Montaż ogrzewania podłogowego na podczerwień
                  </DialogTitle>
                </DialogHeader>
                <div className="mt-6 space-y-8">
                  {/* Heating Systems */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Thermometer className="w-5 h-5 text-primary" />
                      Systemy grzewcze – montaż
                    </h3>
                    <div className="space-y-2">
                      {pricingData.heatingSystems.map((item) => (
                        <div key={item.name} className="flex justify-between items-center py-2 border-b border-border">
                          <span className="text-foreground">{item.name}</span>
                          <span className="font-semibold text-primary whitespace-nowrap ml-4">{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Installation and Control */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Settings className="w-5 h-5 text-primary" />
                      Instalacja i sterowanie
                    </h3>
                    <div className="space-y-2">
                      {pricingData.installation.map((item) => (
                        <div key={item.name} className="flex justify-between items-center py-2 border-b border-border">
                          <span className="text-foreground">{item.name}</span>
                          <span className="font-semibold text-primary whitespace-nowrap ml-4">{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Additional Works */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Wrench className="w-5 h-5 text-primary" />
                      Prace dodatkowe
                    </h3>
                    <div className="space-y-2">
                      {pricingData.additionalWorks.map((item) => (
                        <div key={item.name} className="flex justify-between items-center py-2 border-b border-border">
                          <span className="text-foreground">{item.name}</span>
                          <span className="font-semibold text-primary whitespace-nowrap ml-4">{item.price}</span>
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
