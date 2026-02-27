"use client"

import { Phone, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface HeroSectionProps {
  title?: string
  description?: string
}

export function HeroSection({ title, description }: HeroSectionProps) {
  return (
    <section
      id="start"
      className="relative overflow-hidden"
      aria-label="Strona glowna - Zlota Raczka Warszawa"
      itemScope
      itemType="https://schema.org/LocalBusiness"
    >
      <meta itemProp="name" content="Zlota Raczka Warszawa" />
      <meta
        itemProp="description"
        content="Profesjonalne uslugi techniczne w Warszawie. Hydraulik, elektryk, zlota raczka, drobne remonty."
      />
      <meta itemProp="telephone" content="+48453633382" />
      <meta itemProp="email" content="zlotaraczka.zlecenia@gmail.com" />
      <meta itemProp="url" content="https://zlota-raczka.eu" />
      <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress" className="hidden">
        <meta itemProp="addressLocality" content="Warszawa" />
        <meta itemProp="addressRegion" content="Mazowieckie" />
        <meta itemProp="addressCountry" content="PL" />
      </div>

      {/* Banner image - full width, responsive */}
      <div className="relative w-full pt-[72px] md:pt-[88px] bg-[#0a1628]">
        {/* Mobile: show full image without cropping */}
        <div className="block md:hidden">
          <Image
            src="/images/hero-bg.png"
            alt="Erbauer EXT 18V - Jedna bateria, nieograniczone mozliwosci. Zbuduj swoj zestaw, tak jak chcesz!"
            width={1920}
            height={800}
            className="w-full h-auto"
            priority
            quality={85}
          />
        </div>
        {/* Desktop: fixed aspect ratio */}
        <div className="hidden md:block relative w-full aspect-[16/5] lg:aspect-[16/4.5]">
          <Image
            src="/images/hero-bg.png"
            alt="Erbauer EXT 18V - Jedna bateria, nieograniczone mozliwosci. Zbuduj swoj zestaw, tak jak chcesz!"
            fill
            className="object-cover object-center"
            priority
            quality={85}
          />
        </div>
      </div>

      {/* Content section below banner */}
      <div className="bg-background">
        <div className="container mx-auto px-4 py-10 md:py-16 text-center">
          <div className="max-w-4xl mx-auto">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
              <span className="text-sm text-muted-foreground">{"Dzialamy w Warszawie i okolicach"}</span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 text-balance">
              {title || <>{"Uslugi Techniczne i Remontowe "}<span className="text-primary">{"Warszawa i okolice"}</span></>}
            </h1>

            <p className="text-base md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              {description || "Profesjonalna pomoc techniczna w domu i firmie. Hydraulika, elektryka, montaz mebli, ukladanie paneli oraz instalacja mat i folii grzewczych. Uczciwe ceny i gwarancja na wykonane prace."}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+48453633382" aria-label="Zadzwon teraz pod numer +48 453 633 382" onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}>
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 gap-2 text-base px-8"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  {"Zadzwon teraz"}
                </Button>
              </a>
              <a href="#kontakt" aria-label="Przejdz do formularza kontaktowego i umow usluge">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto gap-2 text-base px-8 border-border text-foreground hover:bg-secondary bg-transparent"
                >
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                  {"Umow usluge"}
                </Button>
              </a>
            </div>

            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-10 md:mt-12 pt-10 md:pt-12 border-t border-border"
              role="list"
              aria-label="Statystyki firmy"
            >
              <div role="listitem">
                <div className="text-2xl md:text-4xl font-bold text-primary">20+</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{"lat doswiadczenia"}</div>
              </div>
              <div role="listitem">
                <div className="text-2xl md:text-4xl font-bold text-primary">1000+</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{"zadowolonych klientow"}</div>
              </div>
              <div role="listitem">
                <div className="text-2xl md:text-4xl font-bold text-primary">24h</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{"szybki kontakt"}</div>
              </div>
              <div role="listitem">
                <div className="text-2xl md:text-4xl font-bold text-primary">100%</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{"gwarancja jakosci"}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
