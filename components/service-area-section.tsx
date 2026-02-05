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
  "Rembertów",
  "Wawer",
  "Wesoła",
  "Białołęka",
  "Ursus",
  "Włochy",
]

const nearbyAreas = [
  "Piaseczno",
  "Pruszków",
  "Legionowo",
  "Marki",
  "Ząbki",
  "Wołomin",
  "Józefów",
  "Konstancin-Jeziorna",
  "Piastów",
  "Łomianki",
  "Kobyłka",
  "Zielonka",
]

export function ServiceAreaSection() {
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
                src="/images/mapa-20z-c5-82ota-20r-c4-85czka.png"
                alt="Mapa obszaru działania Złota Rączka Warszawa - hydraulik i elektryk obsługujący wszystkie dzielnice: Mokotów, Ursynów, Wilanów, Wola, Ochota, Śródmieście, Praga Północ, Praga Południe, Bielany, Bemowo, Żoliborz, Targówek, Białołęka, Rembertów, Wawer, Wesoła oraz okolice Warszawy"
                className="w-full h-full object-contain"
                loading="lazy"
                width={600}
                height={600}
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Obszar działania</span>
            <h2 id="area-heading" className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6 text-balance">
              Hydraulik i elektryk Warszawa i okolice
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Działamy na terenie całej Warszawy wszystkie dzielnice. Szybki dojazd do każdej lokalizacji. Dojeżdżamy
              również do miejscowości w okolicach Warszawy w promieniu 30 km (warunki do ustalenia telefonicznie).
            </p>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Dzielnice Warszawy:</h3>
              <div className="flex flex-wrap gap-2" role="list" aria-label="Lista obsługiwanych dzielnic Warszawy">
                {districts.map((district) => (
                  <span
                    key={district}
                    role="listitem"
                    className="px-3 py-1.5 rounded-full bg-secondary border border-border text-sm text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors"
                  >
                    {district}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Okolice Warszawy:</h3>
              <div
                className="flex flex-wrap gap-2"
                role="list"
                aria-label="Lista obsługiwanych miejscowości w okolicach Warszawy"
              >
                {nearbyAreas.map((area) => (
                  <span
                    key={area}
                    role="listitem"
                    className="px-3 py-1.5 rounded-full bg-secondary/50 border border-border text-sm text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Dojazd:</strong> W granicach Warszawy dojazd jest wliczony w cenę
              usługi. Do miejscowości poza Warszawą dojazd do ustalenia telefonicznie.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
