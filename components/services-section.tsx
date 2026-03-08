import { Droplets, Zap, Wrench, Paintbrush } from "lucide-react"

const services = [
  {
    icon: Droplets,
    title: "Hydraulika Warszawa",
    description:
      "Profesjonalne usługi hydrauliczne w Warszawie i okolicach. Naprawa przecieków i awarii wodnych, wymiana baterii łazienkowych i kuchennych, montaż WC, umywalek, syfonów i armatury. Pogotowie hydrauliczne - szybka reakcja na każdą usterkę, również w weekendy.",
    features: ["Naprawa przecieków", "Montaż armatury", "Wymiana WC i baterii", "Udrażnianie rur"],
    keywords: "hydraulik Warszawa, pogotowie hydrauliczne, naprawa przecieków Warszawa",
  },
  {
    icon: Zap,
    title: "Elektryka Warszawa",
    description:
      "Kompleksowe usługi elektryczne w Warszawie. Montaż gniazdek i włączników, instalacja oświetlenia LED i tradycyjnego, wymiana bezpieczników, diagnostyka i naprawa usterek elektrycznych. Bezpieczne i profesjonalne wykonanie zgodne z normami.",
    features: ["Montaż gniazdek", "Instalacja oświetlenia", "Wymiana bezpieczników", "Diagnostyka usterek"],
    keywords: "elektryk Warszawa, montaż oświetlenia, naprawa instalacji elektrycznej",
  },
  {
    icon: Wrench,
    title: "Złota Rączka Warszawa",
    description:
      "Profesjonalne usługi złotej rączki w Warszawie. Montaż mebli IKEA i innych producentów, wieszanie półek, karniszy, rolet i obrazów. Regulacja drzwi i okien, drobne naprawy domowe. Wszystko, czego potrzebuje Twój dom lub mieszkanie.",
    features: ["Montaż mebli IKEA", "Wieszanie półek", "Regulacja drzwi", "Drobne naprawy"],
    keywords: "złota rączka Warszawa, montaż mebli IKEA, fachowiec Warszawa",
  },
  {
    icon: Paintbrush,
    title: "Remonty Łazienek Warszawa",
    description:
      "Profesjonalne remonty łazienek w Warszawie. Kompleksowa wymiana płytek podłogowych i ściennych, montaż kabin prysznicowych i wanien, instalacja armatury sanitarnej. Realizujemy projekty od podstaw - od demontażu po wykończenie pod klucz.",
    features: ["Układanie płytek", "Montaż kabin prysznicowych", "Wymiana armatury", "Remonty pod klucz"],
    keywords: "remont łazienki Warszawa, układanie płytek, montaż kabiny prysznicowej",
  },
]

interface ServicesSectionProps {
  title?: string
  subtitle?: string
  description?: string
}

export function ServicesSection({ title, subtitle, description }: ServicesSectionProps) {
  return (
    <section id="uslugi" className="py-16 md:py-24 bg-secondary/30" aria-labelledby="services-heading">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <header className="text-center mb-12 md:mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">{subtitle || "Nasze usługi"}</span>
          <h2 id="services-heading" className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4 text-balance">
            {title || "Kompleksowe usługi techniczne w Warszawie i okolicach"}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {description || "Oferujemy szeroki zakres usług naprawczych i montażowych. Hydraulik, elektryk, złota rączka obsługujemy mieszkania, domy, biura i lokale usługowe na terenie całej Warszawy: Mokotów, Ursynów, Wola, Ochota, Śródmieście, Praga i inne dzielnice."}
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6" role="list">
          {services.map((service) => (
            <article
              key={service.title}
              className="group p-6 md:p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              role="listitem"
              itemScope
              itemType="https://schema.org/Service"
            >
              <meta itemProp="serviceType" content={service.title} />
              <meta itemProp="areaServed" content="Warszawa" />
              <div itemProp="provider" itemScope itemType="https://schema.org/LocalBusiness" className="hidden">
                <meta itemProp="name" content="Złota Rączka Warszawa" />
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors"
                  aria-hidden="true"
                >
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2" itemProp="name">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4" itemProp="description">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-2 gap-2" aria-label={`Zakres usług: ${service.title}`}>
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
