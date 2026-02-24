import { Clock, BadgeCheck, Award, Shield } from "lucide-react"

const reasons = [
  {
    icon: Clock,
    title: "Szybki dojazd",
    description:
      "Jesteśmy w Warszawie i szybko dojeżdżamy do każdej dzielnicy. W nagłych przypadkach nawet tego samego dnia.",
  },
  {
    icon: BadgeCheck,
    title: "Uczciwe ceny",
    description:
      "Jasna wycena przed rozpoczęciem pracy. Bez ukrytych kosztów i niespodzianek. Płacisz tylko za to, co zostało ustalone.",
  },
  {
    icon: Award,
    title: "Doświadczenie",
    description: "Ponad 20 lat w branży usług technicznych. Setki zadowolonych klientów i sprawdzone metody pracy.",
  },
  {
    icon: Shield,
    title: "Gwarancja",
    description: "Na wszystkie wykonane prace udzielamy gwarancji. Twoje zadowolenie jest dla nas priorytetem.",
  },
]

interface WhyUsSectionProps {
  title?: string
  subtitle?: string
  description?: string
}

export function WhyUsSection({ title, subtitle, description }: WhyUsSectionProps) {
  return (
    <section id="dlaczego-my" className="py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-primary text-sm font-medium tracking-wider uppercase">{subtitle || "Dlaczego my"}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6 text-balance">
              {title || "Profesjonalizm i jakość w każdym detalu"}
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              {description || "Wyróżnia nas podejście do klienta i dbałość o jakość wykonania. Każde zlecenie traktujemy indywidualnie, a Twoje zadowolenie jest dla nas najważniejsze."}
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason) => (
                <div key={reason.title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <reason.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{reason.title}</h3>
                    <p className="text-sm text-muted-foreground">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-secondary border border-border overflow-hidden">
              <img
                src="/images/profesjonalny-fachowiec.png"
                alt="Profesjonalny fachowiec przy pracy"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">20+</div>
                  <div className="text-sm text-muted-foreground">lat doświadczenia</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
