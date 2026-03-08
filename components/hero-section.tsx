"use client"

import Image from "next/image"

interface HeroSectionProps {
  title?: string
  description?: string
}

export function HeroSection({ title, description }: HeroSectionProps) {
  return (
    <section
      id="start"
      className="relative pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden"
      aria-label="Strona główna - Złota Rączka Warszawa"
      itemScope
      itemType="https://schema.org/LocalBusiness"
    >
      <meta itemProp="name" content="Złota Rączka Warszawa" />
      <meta
        itemProp="description"
        content="Profesjonalne usługi techniczne w Warszawie. Hydraulik, elektryk, złota rączka, drobne remonty."
      />
      <meta itemProp="telephone" content="+48453633382" />
      <meta itemProp="email" content="zlotaraczka.zlecenia@gmail.com" />
      <meta itemProp="url" content="https://zlota-raczka.eu" />
      <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress" className="hidden">
        <meta itemProp="addressLocality" content="Warszawa" />
        <meta itemProp="addressRegion" content="Mazowieckie" />
        <meta itemProp="addressCountry" content="PL" />
      </div>

      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          className="object-cover object-top opacity-40 md:object-center"
          priority
          quality={75}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/50 to-background md:from-background/60 md:via-background/70" />
      </div>

      {/* Background pattern */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent z-[1]"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 relative text-center z-10">
        <div className="max-w-4xl mx-auto">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
            <span className="text-sm text-muted-foreground">{"Działamy w Warszawie i okolicach"}</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 text-balance">
            {title || <>{"Usługi Techniczne i Remontowe "}<span className="text-primary">{"Warszawa i okolice"}</span></>}
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            {description || "Profesjonalne remonty łazienek w Warszawie. Kompleksowa wymiana płytek, montaż kabin prysznicowych, instalacja armatury sanitarnej. Od projektu po wykończenie pod klucz - Twoja wymarzona łazienka w rękach doświadczonych fachowców."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://fixly.pl/profil/zlotaraczka"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl border-2 border-border bg-secondary/80 backdrop-blur-sm px-6 py-3 hover:border-primary/50 hover:bg-secondary transition-all duration-300 group"
              aria-label="Zobacz profil na Fixly"
            >
              <img
                alt="Polecaja mnie na Fixly"
                width={140}
                height={40}
                src="https://fixly.pl/profil/zlotaraczka/widget-a01-2x.png"
                className="h-[32px] w-auto brightness-110 group-hover:brightness-125 transition-all duration-300"
                style={{ border: "0 none" }}
              />
            </a>
            <a
              href="https://zlotaraczka2026.oferteo.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl border-2 border-border bg-secondary/80 backdrop-blur-sm px-6 py-3 hover:border-primary/50 hover:bg-secondary transition-all duration-300 group"
              aria-label="Zobacz profil na Oferteo"
            >
              <img
                alt="Zlota Raczka w Oferteo.pl"
                width={114}
                height={30}
                src="https://www.oferteo.pl/images/buttons/em-white-logo-114x30.png?customerId=7357567"
                className="h-[30px] w-auto brightness-110 group-hover:brightness-125 transition-all duration-300"
                style={{ border: "0 none" }}
              />
            </a>
          </div>

          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-border"
            role="list"
            aria-label="Statystyki firmy"
          >
            <div role="listitem">
              <div className="text-3xl md:text-4xl font-bold text-primary">20+</div>
              <div className="text-sm text-muted-foreground mt-1">{"lat doświadczenia"}</div>
            </div>
            <div role="listitem">
              <div className="text-3xl md:text-4xl font-bold text-primary">1000+</div>
              <div className="text-sm text-muted-foreground mt-1">{"zadowolonych klientów"}</div>
            </div>
            <div role="listitem">
              <div className="text-3xl md:text-4xl font-bold text-primary">24h</div>
              <div className="text-sm text-muted-foreground mt-1">{"szybki kontakt"}</div>
            </div>
            <div role="listitem">
              <div className="text-3xl md:text-4xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground mt-1">{"gwarancja jakości"}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
