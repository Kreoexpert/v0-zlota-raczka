const districts = [
  "Śródmieście",
  "Mokotów",
  "Ursynów",
  "Wilanów",
  "Wola",
  "Ochota",
  "Bemowo",
  "Bielany",
  "Żoliborz",
  "Targówek",
  "Praga-Północ",
  "Praga-Południe",
  "Białołęka",
  "Ursus",
  "Włochy",
]

interface ServiceAreaSectionProps {
  title?: string
  subtitle?: string
  description?: string
}

export function ServiceAreaSection({ title, subtitle, description }: ServiceAreaSectionProps) {
  return (
    <section
      id="obszar"
      className="py-16 md:py-24"
      aria-labelledby="area-heading"
      itemScope
      itemType="https://schema.org/LocalBusiness"
    >
      <meta itemProp="name" content="Złota Rączka Warszawa" />
      <div itemProp="areaServed" itemScope itemType="https://schema.org/City" className="hidden">
        <meta itemProp="name" content="Warszawa" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Map Visual */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-square rounded-2xl bg-secondary/50 border border-border overflow-hidden p-4 md:p-8">
              <img
                src="/images/mapa-zlota-raczka.png"
                alt="Mapa obszaru działania Złota Rączka Warszawa - hydraulik i elektryk obsługujący dzielnice: Mokotów, Ursynów, Wilanów, Wola, Ochota, Śródmieście, Praga Północ, Praga Południe, Bielany, Bemowo, Żoliborz, Targówek, Białołęka, Ursus, Włochy"
                className="w-full h-full object-contain"
                loading="lazy"
                width={600}
                height={600}
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">{subtitle || "Obszar działania"}</span>
            <h2 id="area-heading" className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6 text-balance">
              {title || "Hydraulik i elektryk Warszawa"}
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              {description || "Działamy na terenie całej Warszawy we wszystkich dzielnicach. Szybki dojazd do każdej lokalizacji."}
            </p>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Dzielnice Warszawy:</h3>
              <div className="flex flex-wrap gap-2" role="list" aria-label="Lista obsługiwanych dzielnic Warszawy">
                {districts.map((district) => (
                  <span
                    key={district}
                    role="listitem"
                    itemScope
                    itemType="https://schema.org/AdministrativeArea"
                    className="px-3 py-1.5 rounded-full bg-secondary border border-border text-sm text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors"
                  >
                    <span itemProp="name">{district}</span>
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* SEO-friendly lokalne opisy per dzielnica */}
        <div className="mt-12 pt-8 border-t border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Usługi techniczne w dzielnicach Warszawy
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Hydraulik i elektryk na Mokotowie, Ursynowie i Wilanowie - szybki dojazd i profesjonalna obsługa.
            Złota rączka na Woli, Ochocie i Bemowie - montaż mebli, naprawy domowe, drobne remonty.
            Usługi techniczne na Bielanach, Żoliborzu i w Śródmieściu - od wymiany kranu po montaż oświetlenia.
            Fachowiec na Targówku, Pradze-Północ i Pradze-Południe - hydraulika, elektryka, prace wykończeniowe.
            Naprawy domowe na Białołęce, w Ursusie i we Włochach - szybko, tanio i solidnie.
            Obsługujemy wszystkie 15 dzielnic Warszawy. Zadzwoń i umów wizytę: +48 453 633 382.
          </p>
        </div>
      </div>
    </section>
  )
}
