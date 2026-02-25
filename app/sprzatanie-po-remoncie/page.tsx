import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Check,
  Phone,
  ArrowRight,
  SprayCan,
  ShieldCheck,
  Sparkles,
  PackageCheck,
  Clock,
  MapPin,
  Star,
  Percent,
  Layers,
  Home,
  DoorOpen,
  Ruler,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { PhoneLink } from "@/components/phone-link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sprzątanie po remoncie Warszawa | Zabezpieczenie mieszkania",
  description:
    "Profesjonalne sprzątanie po remoncie w Warszawie. Zabezpieczenie mieszkania przed remontem. Sprzęt przemysłowy, dokładność, przejrzyste ceny. Działamy na terenie całej Warszawy. Zadzwoń: +48 453 633 382",
  keywords: [
    "sprzątanie po remoncie Warszawa",
    "sprzątanie poremontowe Warszawa",
    "zabezpieczenie mieszkania przed remontem",
    "zabezpieczenie podłogi przed remontem Warszawa",
    "mycie po remoncie Warszawa",
    "usuwanie pyłu budowlanego",
    "sprzątanie po malowaniu Warszawa",
    "sprzątanie po remoncie łazienki Warszawa",
    "sprzątanie po remoncie cena",
    "zabezpieczenie mebli przed remontem",
    "folia ochronna remont Warszawa",
    "sprzątanie po budowie Warszawa",
  ],
  alternates: {
    canonical: "https://zlota-raczka.eu/sprzatanie-po-remoncie",
  },
  openGraph: {
    title: "Sprzątanie po remoncie Warszawa | Zabezpieczenie mieszkania",
    description:
      "Profesjonalne sprzątanie po remoncie i zabezpieczenie mieszkania. Sprzęt przemysłowy, przejrzyste ceny. Cała Warszawa.",
    url: "https://zlota-raczka.eu/sprzatanie-po-remoncie",
    type: "website",
    images: [
      {
        url: "https://zlota-raczka.eu/images/sprzatanie-po-remoncie-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Sprzątanie po remoncie Warszawa - Złota Rączka",
      },
    ],
  },
}

const cleaningScope = [
  "usuwanie pyłu budowlanego (odkurzacz przemysłowy)",
  "mycie podłóg (gres, panele, winyl, deska)",
  "czyszczenie listew, drzwi, parapetów",
  "mycie okien",
  "usuwanie resztek farby, silikonu, zapraw",
  "doczyszczanie łazienki i kuchni",
  "dezynfekcja pomieszczeń",
]

const cleaningAfter = [
  "malowaniu",
  "układaniu paneli i podłóg",
  "remontach łazienek",
  "generalnych remontach mieszkań",
  "pracach wykończeniowych",
]

const protectionMethods = [
  "gruba folia ochronna",
  "folia stretch",
  "taśmy malarskie",
  "zabezpieczenia narożników",
  "osłony ciągów komunikacyjnych",
]

const cleaningPricing = [
  {
    name: "Sprzątanie podstawowe",
    description: "Po malowaniu, drobnych pracach",
    price: "15-20 zł / m\u00B2",
    icon: SprayCan,
  },
  {
    name: "Sprzątanie rozszerzone",
    description: "Po układaniu podłóg, remoncie łazienki",
    price: "25-35 zł / m\u00B2",
    icon: Sparkles,
  },
  {
    name: "Sprzątanie premium",
    description: "Po generalnym remoncie mieszkania",
    price: "35-50 zł / m\u00B2",
    icon: Star,
  },
  {
    name: "Mycie okien",
    description: "Za skrzydło okienne",
    price: "25-40 zł / skrzydło",
    icon: Home,
  },
  {
    name: "Trudne zabrudzenia budowlane",
    description: "Zaprawa, klej, silikon, fuga",
    price: "wycena indywidualna",
    icon: Layers,
  },
]

const protectionPricing = [
  {
    name: "Zabezpieczenie podłogi",
    price: "8-12 zł / m\u00B2",
    icon: Layers,
  },
  {
    name: "Zabezpieczenie mebli",
    price: "30-80 zł / szt.",
    icon: PackageCheck,
  },
  {
    name: "Zabezpieczenie drzwi i okien",
    price: "25-50 zł / szt.",
    icon: DoorOpen,
  },
  {
    name: "Zabezpieczenie całego mieszkania",
    price: "10-18 zł / m\u00B2",
    icon: Home,
  },
  {
    name: "Zabezpieczenie klatki schodowej",
    price: "od 150 zł",
    icon: Ruler,
  },
]

const whyUs = [
  {
    icon: Clock,
    title: "20 lat doświadczenia",
    description: "Wieloletnia praktyka w pracach remontowych i porządkowych",
  },
  {
    icon: ShieldCheck,
    title: "Sprzęt przemysłowy",
    description: "Profesjonalne odkurzacze, mopy i środki czyszczące",
  },
  {
    icon: Sparkles,
    title: "Dokładność i detale",
    description: "Nie zostawiamy śladów remontu - czyścimy każdy zakamarek",
  },
  {
    icon: Star,
    title: "Przejrzysta wycena",
    description: "Znasz koszt przed rozpoczęciem prac, bez ukrytych opłat",
  },
]

const districts = [
  "Mokotów",
  "Ursynów",
  "Wilanów",
  "Ochota",
  "Włochy",
  "Bemowo",
  "Praga",
  "Bielany",
  "Wola",
  "Śródmieście",
  "Żoliborz",
  "Targówek",
  "Białołęka",
]

export default function SprzataniePoRemonciePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        {/* Hero section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/sprzatanie-po-remoncie-hero.jpg"
              alt="Sprzątanie po remoncie w Warszawie"
              fill
              className="object-cover opacity-20"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          </div>
          <div className="relative container px-4 md:px-6 max-w-5xl mx-auto py-16 md:py-24">
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                Nowa usługa
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                Sprzątanie po remoncie
                <span className="block text-primary mt-2">Warszawa i okolice</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-4 max-w-2xl mx-auto">
                Remont to kurz, pył i zabrudzenia, które potrafią dostać się wszędzie. Oferujemy profesjonalne sprzątanie
                po remoncie oraz kompleksowe zabezpieczenie mieszkania przed pracami budowlanymi.
              </p>
              <p className="text-muted-foreground mb-8">
                Działamy szybko, dokładnie i bez prowizorki.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="#cennik-sprzatanie">
                  <Button size="lg">
                    Zobacz cennik
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <PhoneLink href="tel:+48453633382">
                  <Button size="lg" variant="outline" className="bg-transparent">
                    <Phone className="mr-2 h-4 w-4" />
                    +48 453 633 382
                  </Button>
                </PhoneLink>
              </div>
            </div>
          </div>
        </section>

        {/* Sprzątanie po remoncie - opis */}
        <section className="container px-4 md:px-6 max-w-5xl mx-auto py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold mb-6">Sprzątanie po remoncie</h2>
              <p className="text-muted-foreground mb-6">
                Wykonujemy gruntowne sprzątanie mieszkań, domów, biur oraz lokali usługowych po pracach remontowych i
                budowlanych. Używamy profesjonalnego sprzętu przemysłowego do osiągnięcia najlepszych efektów.
              </p>
              <h3 className="text-lg font-semibold mb-3">Sprzątamy po:</h3>
              <ul className="space-y-2 mb-8">
                {cleaningAfter.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground">
                    <Check className="h-4 w-4 text-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <SprayCan className="h-5 w-5 text-primary" />
                  </div>
                  Co obejmuje sprzątanie poremontowe?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {cleaningScope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                    >
                      <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Cennik sprzątanie */}
        <section id="cennik-sprzatanie" className="bg-secondary/30 py-16">
          <div className="container px-4 md:px-6 max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                Cennik
              </Badge>
              <h2 className="text-3xl font-bold mb-4">Sprzątanie po remoncie - cennik</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Przejrzyste ceny za sprzątanie poremontowe w Warszawie. Minimalna wartość zlecenia: 300 zł.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {cleaningPricing.map((item) => (
                <Card
                  key={item.name}
                  className="bg-card border-border hover:border-primary/40 transition-colors"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-primary">{item.price}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Zabezpieczenie mieszkania - opis */}
        <section className="container px-4 md:px-6 max-w-5xl mx-auto py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <Card className="bg-card border-border order-2 lg:order-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                  </div>
                  Co stosujemy?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {protectionMethods.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                    >
                      <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold mb-6">Zabezpieczenie mieszkania przed remontem</h2>
              <p className="text-muted-foreground mb-6">
                Zanim zaczniemy prace, warto profesjonalnie zabezpieczyć wnętrze. Chronimy podłogi, meble, drzwi oraz
                sprzęty przed kurzem, farbą i uszkodzeniami mechanicznymi.
              </p>
              <p className="text-muted-foreground">
                Nasze zabezpieczenia to gwarancja, że po zakończeniu remontu Twoje meble, podłogi i inne elementy
                wyposażenia będą w takim samym stanie jak przed pracami.
              </p>
            </div>
          </div>
        </section>

        {/* Cennik zabezpieczenie */}
        <section className="bg-secondary/30 py-16">
          <div className="container px-4 md:px-6 max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                Cennik
              </Badge>
              <h2 className="text-3xl font-bold mb-4">Zabezpieczenie powierzchni - cennik</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Profesjonalne zabezpieczenie przed remontem w przystępnych cenach.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {protectionPricing.map((item) => (
                <Card
                  key={item.name}
                  className="bg-card border-border hover:border-primary/40 transition-colors"
                >
                  <CardContent className="p-6 flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-sm">{item.name}</h3>
                    </div>
                    <p className="text-lg font-bold text-primary">{item.price}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pakiet remontowy */}
        <section className="container px-4 md:px-6 max-w-5xl mx-auto py-16">
          <Card className="bg-primary/5 border-primary/30 overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Percent className="h-10 w-10 text-primary" />
                </div>
                <div className="text-center md:text-left flex-1">
                  <Badge variant="outline" className="mb-3 border-primary/30 text-primary">
                    Pakiet remontowy
                  </Badge>
                  <h2 className="text-2xl md:text-3xl font-bold mb-3">Zabezpieczenie + sprzątanie = rabat 10%</h2>
                  <p className="text-muted-foreground mb-6 max-w-xl">
                    Wybierz pakiet: zabezpieczenie mieszkania przed remontem i sprzątanie po zakończeniu prac. Przy
                    wyborze pakietu udzielamy rabatu 10% na obie usługi.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <PhoneLink href="tel:+48453633382">
                      <Button size="lg">
                        <Phone className="mr-2 h-4 w-4" />
                        Zapytaj o pakiet
                      </Button>
                    </PhoneLink>
                    <Link href="/#kontakt">
                      <Button size="lg" variant="outline" className="bg-transparent">
                        Wyślij zapytanie
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Dlaczego my */}
        <section className="bg-secondary/30 py-16">
          <div className="container px-4 md:px-6 max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Dlaczego warto wybrać nas?</h2>
              <p className="text-muted-foreground">
                Działamy na terenie całej Warszawy i okolic.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {whyUs.map((item) => (
                <Card key={item.title} className="bg-card border-border text-center">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <item.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Obsługiwane dzielnice */}
        <section className="container px-4 md:px-6 max-w-5xl mx-auto py-16">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-primary" />
              <h2 className="text-2xl font-bold">Obsługiwane dzielnice</h2>
            </div>
            <p className="text-muted-foreground">
              Sprzątanie po remoncie i zabezpieczenie mieszkań na terenie całej Warszawy
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {districts.map((district) => (
              <Badge
                key={district}
                variant="outline"
                className="border-border text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors px-4 py-2 text-sm"
              >
                {district}
              </Badge>
            ))}
            <Badge
              variant="outline"
              className="border-primary/30 text-primary px-4 py-2 text-sm"
            >
              + okolice
            </Badge>
          </div>
        </section>

        {/* CTA */}
        <section className="container px-4 md:px-6 max-w-5xl mx-auto pb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Potrzebujesz wyceny?</h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Skontaktuj się z nami - przygotujemy indywidualną wycenę na podstawie metrażu i zakresu prac.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <PhoneLink href="tel:+48453633382">
                  <Button size="lg">
                    <Phone className="mr-2 h-4 w-4" />
                    +48 453 633 382
                  </Button>
                </PhoneLink>
                <Link href="/#kontakt">
                  <Button size="lg" variant="outline" className="bg-transparent">
                    Wyślij zapytanie
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/cennik">
                  <Button size="lg" variant="outline" className="bg-transparent">
                    Pełny cennik usług
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
      <Footer />
    </>
  )
}
