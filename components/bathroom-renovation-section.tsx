"use client"

import {
  Bath,
  Droplets,
  Zap,
  CheckCircle2,
  Wrench,
  ShieldCheck,
  Clock,
  Sparkles,
  Hammer,
} from "lucide-react"
import { BathroomBeforeAfter } from "@/components/bathroom-before-after"
import { BathroomGallery } from "@/components/bathroom-gallery"
import { Button } from "@/components/ui/button"
import Link from "next/link"

/* ──────────────────────────────────────────────────────────────────────
   1.  Kompleksowy remont łazienki (hydraulika, elektryka, gres)
   ────────────────────────────────────────────────────────────────────── */

const comprehensiveFeatures = [
  "Układanie gresu i płytek ceramicznych na ścianach i podłogach",
  "Instalacje hydrauliczne - wymiana rur, montaż baterii, WC, umywalek, kabin prysznicowych",
  "Instalacje elektryczne - punkty oświetleniowe, gniazdka, wentylatory łazienkowe",
  "Hydroizolacja strefy mokrej (prysznic, wanna, podłoga)",
  "Montaż ogrzewania podłogowego elektrycznego",
  "Fugowanie, impregnacja i silikonowanie",
  "Przygotowanie podłoża - wylewki, wyrównywanie, gruntowanie",
  "Zabudowy z płyt g-k (stelaże podtynkowe, wnęki, półki)",
]

const comprehensiveBenefits = [
  {
    icon: Wrench,
    title: "Kompleksowa realizacja",
    description:
      "Hydraulika, elektryka, płytki i wykończenie - wszystko w jednych rękach, bez potrzeby szukania wielu ekip",
  },
  {
    icon: Droplets,
    title: "Instalacje hydrauliczne",
    description:
      "Wymiana i montaż całej instalacji wodno-kanalizacyjnej, podejścia pod armaturę, odpływy liniowe",
  },
  {
    icon: Zap,
    title: "Instalacje elektryczne",
    description:
      "Nowe punkty oświetleniowe, gniazdka z uziemieniem, podłączenie pralek, suszarek i podgrzewaczy",
  },
]

/* ──────────────────────────────────────────────────────────────────────
   2.  Łazienki bez skuwania płytek
   ────────────────────────────────────────────────────────────────────── */

const noRemovalFeatures = [
  "Montaż okładzin ściennych bezpośrednio na stare płytki",
  "Kamień w rolce, płyty węglowe, panele STONROK, fornir kamienny",
  "Bez kurzu, gruzu i hałasu - czysta i szybka metamorfoza",
  "Materiały wodoodporne i łatwe w czyszczeniu",
  "Estetyczne wykończenie narożników i krawędzi",
  "Możliwość wymiany armatury i oświetlenia w pakiecie",
]

const noRemovalBenefits = [
  {
    icon: Clock,
    title: "Realizacja w 3-5 dni",
    description:
      "Bez długiego remontu - nowoczesna łazienka w kilka dni zamiast tygodni",
  },
  {
    icon: ShieldCheck,
    title: "Bez skuwania",
    description:
      "Montujemy bezpośrednio na istniejące powierzchnie - zero gruzu, zero kurzu",
  },
  {
    icon: Sparkles,
    title: "Efekt WOW",
    description:
      "Nowoczesne okładziny dają efekt kamienia, betonu czy drewna - łazienka wygląda jak nowa",
  },
]

/* ──────────────────────────────────────────────────────────────────────
   Proces realizacji (wspólny)
   ────────────────────────────────────────────────────────────────────── */

const processSteps = [
  { step: "1", text: "Bezpłatna wycena i oględziny na miejscu" },
  { step: "2", text: "Ustalenie zakresu prac, materiałów i harmonogramu" },
  { step: "3", text: "Realizacja prac z dbałością o każdy szczegół" },
  { step: "4", text: "Odbiór, sprzątanie i gwarancja na wykonanie" },
]

/* ──────────────────────────────────────────────────────────────────────
   Komponent
   ────────────────────────────────────────────────────────────────────── */

interface BathroomRenovationSectionProps {
  title?: string
  subtitle?: string
  description?: string
}

export function BathroomRenovationSection({
  title,
  subtitle,
  description,
}: BathroomRenovationSectionProps) {
  return (
    <section
      id="lazienki"
      className="py-16 md:py-24 bg-background"
      aria-labelledby="bathroom-heading"
    >
      <div className="container mx-auto px-4">
        {/* ── Section Header ── */}
        <header className="text-center mb-12 md:mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            {subtitle || "Kompleksowe remonty"}
          </span>
          <h2
            id="bathroom-heading"
            className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4 text-balance"
          >
            {title || "Remonty łazienek"}
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            {description ||
              "Wykonujemy kompleksowe remonty łazienek - od prac instalacyjnych hydraulicznych i elektrycznych, przez układanie gresu i płytek, aż po pełne wykończenie. Oferujemy również szybkie metamorfozy łazienek bez skuwania płytek."}
          </p>
        </header>

        {/* ═══════════════════════════════════════════════════════════
           OPCJA 1 - Kompleksowy remont łazienki
           ═══════════════════════════════════════════════════════════ */}
        <div className="mb-16 md:mb-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Hammer className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                Kompleksowy remont łazienki
              </h3>
              <p className="text-muted-foreground text-sm mt-1">
                Prace instalacyjne, hydrauliczne, elektryczne i wykończeniowe - robimy łazienki od A do Z
              </p>
            </div>
          </div>

          {/* Benefits trio */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {comprehensiveBenefits.map((benefit) => (
              <div
                key={benefit.title}
                className="p-6 rounded-xl bg-primary/5 border border-primary/20 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {benefit.title}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* Feature list + description card */}
          <div className="grid lg:grid-cols-2 gap-8">
            <article className="p-6 md:p-8 rounded-xl bg-card border border-border">
              <div className="flex items-center gap-3 mb-6">
                <Bath className="w-6 h-6 text-primary" />
                <h4 className="text-xl font-semibold text-foreground">
                  Zakres prac
                </h4>
              </div>
              <p className="text-muted-foreground mb-6">
                Łazienki robimy kompleksowo. Zajmujemy się pełnym zakresem prac -
                od skucia starych płytek, przez instalacje hydrauliczne i
                elektryczne, układanie gresu na ścianach i podłogach, aż po
                montaż armatury i końcowe wykończenie. Nie musisz szukać
                osobnych ekip - wszystko realizujemy sami.
              </p>
              <ul className="space-y-3">
                {comprehensiveFeatures.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-foreground"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Process card */}
            <div className="flex flex-col gap-6">
              <article className="p-6 md:p-8 rounded-xl bg-card border border-border flex-1">
                <div className="flex items-center gap-3 mb-6">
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
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" x2="8" y1="13" y2="13" />
                    <line x1="16" x2="8" y1="17" y2="17" />
                    <line x1="10" x2="8" y1="9" y2="9" />
                  </svg>
                  <h4 className="text-xl font-semibold text-foreground">
                    Jak realizujemy projekt
                  </h4>
                </div>
                <div className="space-y-4">
                  {processSteps.map((item) => (
                    <div key={item.step} className="flex items-center gap-4">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="text-sm font-bold text-primary">
                          {item.step}
                        </span>
                      </div>
                      <span className="text-foreground">{item.text}</span>
                    </div>
                  ))}
                </div>
              </article>

              <div className="p-6 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-foreground font-medium mb-2">
                  Czas realizacji kompleksowego remontu:
                </p>
                <p className="text-muted-foreground text-sm">
                  Od 7 do 21 dni w zależności od wielkości łazienki i zakresu
                  prac. Każdy projekt wyceniamy indywidualnie po bezpłatnych
                  oględzinach.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Before & After ── */}
        <BathroomBeforeAfter />

        {/* ── Gallery ── */}
        <BathroomGallery />

        {/* ═══════════════════════════════════════════════════════════
           OPCJA 2 - Łazienki bez skuwania płytek
           ═══════════════════════════════════════════════════════════ */}
        <div className="mt-16 md:mt-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                Łazienki bez skuwania płytek
              </h3>
              <p className="text-muted-foreground text-sm mt-1">
                Szybka metamorfoza bez kurzu, gruzu i hałasu
              </p>
            </div>
          </div>

          {/* Benefits trio */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {noRemovalBenefits.map((benefit) => (
              <div
                key={benefit.title}
                className="p-6 rounded-xl bg-secondary/50 border border-border text-center"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {benefit.title}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* Description + features */}
          <article className="p-6 md:p-8 rounded-xl bg-card border border-border">
            <p className="text-muted-foreground mb-6">
              Nie zawsze trzeba skuwać stare płytki, żeby łazienka wyglądała jak
              nowa. Montujemy nowoczesne okładziny ścienne - kamień w rolce,
              płyty węglowe, panele STONROK i inne materiały wodoodporne -
              bezpośrednio na istniejące powierzchnie. To idealne rozwiązanie,
              gdy chcesz szybko odmienić łazienkę bez generowania gruzu, kurzu i
              wielodniowego remontu. Cała realizacja trwa zaledwie 3-5 dni.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <ul className="space-y-3">
                {noRemovalFeatures
                  .slice(0, Math.ceil(noRemovalFeatures.length / 2))
                  .map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-foreground"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
              </ul>
              <ul className="space-y-3">
                {noRemovalFeatures
                  .slice(Math.ceil(noRemovalFeatures.length / 2))
                  .map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-foreground"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </article>
        </div>

        {/* ── Why trust us ── */}
        <div className="mt-12 p-6 md:p-8 rounded-xl bg-secondary/50 border border-border">
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
            Dlaczego warto nam zaufać?
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              "Kompleksowa obsługa: hydraulika, elektryka, płytki i wykończenie",
              "Równe, estetyczne i solidne wykonanie",
              "Szybka realizacja i jasne warunki współpracy",
              "Również remonty bez skuwania starych powierzchni",
              "Usługi dla mieszkań, domów i lokali usługowych",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Planujesz remont łazienki? Skontaktuj się z nami po bezpłatną wycenę!
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Link href="#kontakt">Zapytaj o wycenę</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
