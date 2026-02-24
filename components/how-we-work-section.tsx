import { Phone, Calculator, CheckCircle } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Phone,
    title: "Kontakt",
    description: "Zadzwoń lub wyślij wiadomość przez formularz. Opisz problem, a my szybko odpowiemy.",
  },
  {
    number: "02",
    icon: Calculator,
    title: "Wycena",
    description: "Przedstawiamy jasną wycenę i ustalamy dogodny termin realizacji. Bez zobowiązań.",
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "Realizacja",
    description: "Przyjeżdżamy na miejsce i sprawnie wykonujemy usługę. Porządek po sobie gwarantowany.",
  },
]

interface HowWeWorkSectionProps {
  title?: string
  subtitle?: string
  description?: string
}

export function HowWeWorkSection({ title, subtitle, description }: HowWeWorkSectionProps) {
  return (
    <section id="jak-dzialamy" className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">{subtitle || "Jak działamy"}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4 text-balance">
            {title || "Prosta współpraca w 3 krokach"}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {description || "Proces zlecenia jest prosty i przejrzysty. Od kontaktu do realizacji wszystko szybko i bez zbędnych formalności."}
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-px bg-border" />
              )}

              <div className="relative bg-card border border-border rounded-xl p-6 md:p-8 text-center">
                {/* Step number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-sm font-bold px-3 py-1 rounded-full">
                  {step.number}
                </div>

                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 mt-2">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
