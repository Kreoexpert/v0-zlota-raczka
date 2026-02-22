import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Phone, Clock, Truck, Info, Zap, Droplets, Wrench, Hammer, PaintBucket, ArrowRight, Layers, Thermometer, Bath, DoorOpen, Sofa, Calculator } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Cennik usług | Złota Rączka Warszawa",
  description: "Sprawdź cennik usług Złotej Rączki w Warszawie. Hydraulik, elektryk, montaż mebli IKEA, drobne remonty, malowanie, podłogi. Przejrzyste ceny bez ukrytych kosztów. Darmowa wycena.",
  keywords: [
    "cennik hydraulik Warszawa",
    "cennik elektryk Warszawa",
    "cennik złota rączka Warszawa",
    "ile kosztuje hydraulik Warszawa",
    "cena montaż mebli IKEA Warszawa",
    "cennik malowanie ścian Warszawa",
    "cennik usług remontowych Warszawa",
    "ile kosztuje elektryk Warszawa",
  ],
  alternates: {
    canonical: "https://zlota-raczka.eu/cennik",
  },
  openGraph: {
    title: "Cennik usług | Złota Rączka Warszawa",
    description: "Przejrzyste ceny usług technicznych. Hydraulik, elektryk, montaż mebli, remonty. Bez ukrytych kosztów.",
    url: "https://zlota-raczka.eu/cennik",
    type: "website",
  },
}

const services = [
  {
    icon: Layers,
    title: "1) Podłogi – panele laminowane i winylowe",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    subsections: [
      {
        subtitle: "Panele laminowane",
        items: [
          { name: "Układanie paneli laminowanych (układ prosty)", price: "55 zł / m²" },
          { name: "Układanie paneli laminowanych (dużo docinek, wnęki, skosy)", price: "65 zł / m²" },
        ]
      },
      {
        subtitle: "Panele winylowe SPC/LVT",
        items: [
          { name: "Układanie paneli winylowych na click", price: "65 zł / m²" },
          { name: "Układanie paneli winylowych klejonych", price: "80 zł / m²" },
          { name: "Układanie paneli winylowych w jodełkę", price: "95 zł / m²" },
        ]
      },
      {
        subtitle: "Demontaż i przygotowanie podłoża",
        items: [
          { name: "Demontaż starych paneli / wykładziny", price: "15 zł / m²" },
          { name: "Demontaż parkietu", price: "30 zł / m²" },
          { name: "Gruntowanie podłoża", price: "8 zł / m²" },
          { name: "Ułożenie podkładu", price: "8 zł / m²" },
          { name: "Wyrównanie podłoża (masa samopoziomująca)", price: "35 zł / m²" },
        ]
      },
      {
        subtitle: "Wykończenia",
        items: [
          { name: "Montaż listew przypodłogowych", price: "30 zł / mb" },
          { name: "Montaż listew aluminiowych", price: "35 zł / mb" },
          { name: "Montaż listwy progowej", price: "35 zł / szt." },
          { name: "Docinka pod futryny / trudne miejsca", price: "30 zł / szt." },
        ]
      }
    ]
  },
  {
    icon: Thermometer,
    title: "2) Ogrzewanie podłogowe na podczerwień",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    subsections: [
      {
        subtitle: "Montaż systemu (robocizna)",
        items: [
          { name: "Montaż folii grzewczej (pod panele)", price: "80 zł / m²" },
          { name: "Montaż mat grzewczych (pod płytki/gres)", price: "95 zł / m²" },
        ]
      },
      {
        subtitle: "Przygotowanie warstw",
        items: [
          { name: "Przygotowanie podłoża pod ogrzewanie", price: "15 zł / m²" },
          { name: "Ułożenie izolacji / warstwy pod system", price: "20 zł / m²" },
        ]
      },
      {
        subtitle: "Sterowanie i uruchomienie",
        items: [
          { name: "Montaż termostatu manualnego", price: "150 zł / szt." },
          { name: "Montaż termostatu smart Wi-Fi", price: "250 zł / szt." },
          { name: "Podłączenie do instalacji elektrycznej", price: "200 zł" },
          { name: "Konfiguracja aplikacji + instruktaż", price: "100 zł" },
          { name: "Testy i uruchomienie instalacji", price: "w cenie" },
        ]
      }
    ]
  },
  {
    icon: Bath,
    title: "3) Remonty łazienek – pełny cennik",
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    subsections: [
      {
        subtitle: "Prace demontażowe",
        items: [
          { name: "Skucie płytek ściennych", price: "50–90 zł / m²" },
          { name: "Skucie płytek podłogowych", price: "60–110 zł / m²" },
          { name: "Demontaż wanny", price: "250–400 zł" },
          { name: "Demontaż kabiny", price: "200–350 zł" },
          { name: "Demontaż WC", price: "150–250 zł" },
          { name: "Wyburzenie ścianki cegła", price: "180–250 zł / m²" },
          { name: "Wyburzenie ścianki GK", price: "120–180 zł / m²" },
        ]
      },
      {
        subtitle: "Instalacje hydrauliczne",
        items: [
          { name: "Nowy punkt wod-kan", price: "600–900 zł" },
          { name: "Przeniesienie punktu", price: "500–800 zł" },
          { name: "Montaż stelaża WC", price: "600–900 zł" },
          { name: "Montaż wanny", price: "600–1 000 zł" },
          { name: "Montaż kabiny", price: "500–900 zł" },
          { name: "Montaż odpływu liniowego", price: "400–700 zł" },
          { name: "Montaż baterii podtynkowej", price: "400–700 zł" },
          { name: "Montaż umywalki z szafką", price: "400–800 zł" },
        ]
      },
      {
        subtitle: "Instalacje elektryczne",
        items: [
          { name: "Nowy punkt elektryczny", price: "180–300 zł" },
          { name: "Nowy punkt oświetleniowy", price: "200–350 zł" },
          { name: "Montaż LED", price: "150–300 zł" },
          { name: "Wentylator", price: "250–400 zł" },
        ]
      },
      {
        subtitle: "Przygotowanie podłoża",
        items: [
          { name: "Gruntowanie", price: "15–25 zł / m²" },
          { name: "Hydroizolacja", price: "35–55 zł / m²" },
          { name: "Wyrównanie ścian", price: "40–90 zł / m²" },
          { name: "Wylewka", price: "50–90 zł / m²" },
        ]
      },
      {
        subtitle: "Układanie płytek",
        items: [
          { name: "Płytki do 60×60", price: "120–160 zł / m²" },
          { name: "Płytki 30×60", price: "130–170 zł / m²" },
          { name: "Płytki 60×60", price: "150–190 zł / m²" },
          { name: "Płytki 120×60", price: "190–260 zł / m²" },
          { name: "Mozaika", price: "220–350 zł / m²" },
          { name: "Cokoły", price: "40–70 zł / mb" },
          { name: "Docinki 45°", price: "80–120 zł / mb" },
          { name: "Fugowanie", price: "25–45 zł / m²" },
          { name: "Silikonowanie", price: "25–40 zł / mb" },
        ]
      },
      {
        subtitle: "Zabudowy",
        items: [
          { name: "Sufit GK", price: "150–220 zł / m²" },
          { name: "Zabudowa stelaża", price: "400–800 zł" },
          { name: "Zabudowa wanny", price: "400–900 zł" },
          { name: "Nisza", price: "500–900 zł" },
        ]
      }
    ]
  },
  {
    icon: PaintBucket,
    title: "4) Malowanie i gładzie",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    items: [
      { name: "Malowanie ścian (2 warstwy)", price: "28 zł / m²" },
      { name: "Malowanie sufitów (2 warstwy)", price: "32 zł / m²" },
      { name: "Gruntowanie przed malowaniem", price: "6 zł / m²" },
      { name: "Szpachlowanie drobnych ubytków", price: "25 zł / m²" },
      { name: "Gładź gipsowa (kompleksowo)", price: "45 zł / m²" },
      { name: "Zabezpieczenie folią/papą (standard)", price: "6 zł / m²" },
    ]
  },
  {
    icon: Zap,
    title: "5) Elektryka – drobne prace",
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    items: [
      { name: "Wymiana gniazdka / włącznika", price: "90 zł / szt." },
      { name: "Wymiana gniazdka podwójnego/potrójnego", price: "120 zł / szt." },
      { name: "Montaż lampy sufitowej / plafonu", price: "140 zł / szt." },
      { name: "Montaż kinkietu", price: "120 zł / szt." },
      { name: "Montaż żyrandola (cięższy, regulowany)", price: "220 zł / szt." },
      { name: "Montaż gniazda RTV/USB", price: "140 zł / szt." },
      { name: "Montaż taśmy LED", price: "45 zł / mb" },
      { name: "Montaż zasilacza/sterownika LED", price: "120 zł / szt." },
      { name: "Diagnostyka drobnej usterki", price: "180 zł" },
      { name: "Wymiana bezpiecznika/automatu w rozdzielni", price: "120 zł / szt." },
    ]
  },
  {
    icon: Droplets,
    title: "6) Hydraulika – drobne prace",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    items: [
      { name: "Wymiana baterii kuchennej/łazienkowej", price: "150 zł / szt." },
      { name: "Wymiana syfonu", price: "100 zł / szt." },
      { name: "Podłączenie pralki lub zmywarki", price: "160 zł / szt." },
      { name: "Naprawa spłuczki WC (mechanizm/przycisk)", price: "170 zł / szt." },
      { name: "Wymiana zaworu / wężyka / uszczelki", price: "110 zł / szt." },
      { name: "Udrożnienie odpływu (zlew/umywalka)", price: "150 zł" },
      { name: "Udrożnienie WC", price: "250 zł" },
      { name: "Silikonowanie (wanna/kabina/umywalka)", price: "40 zł / mb" },
    ]
  },
  {
    icon: Sofa,
    title: "7) Montaż mebli i wyposażenia",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    subsections: [
      {
        subtitle: "Składanie mebli",
        items: [
          { name: "Krzesło / taboret", price: "50 zł / szt." },
          { name: "Szafka nocna / mała szafka", price: "120 zł / szt." },
          { name: "Komoda / szafka RTV (standard)", price: "160 zł / szt." },
          { name: "Biurko / toaletka", price: "180 zł / szt." },
          { name: "Regał / witryna", price: "220 zł / szt." },
          { name: "Łóżko (standard)", price: "240 zł / szt." },
          { name: "Szafa 2-drzwiowa", price: "280 zł / szt." },
          { name: "Szafa 3-drzwiowa i większa", price: "350 zł / szt." },
        ]
      },
      {
        subtitle: "Montaż i mocowanie",
        items: [
          { name: "Montaż szafki wiszącej", price: "160 zł / szt." },
          { name: "Montaż półki", price: "100 zł / szt." },
          { name: "Montaż karnisza", price: "160 zł / szt." },
          { name: "Montaż rolet / żaluzji", price: "160 zł / szt." },
          { name: "Montaż uchwytu TV", price: "200 zł / szt." },
          { name: "Zawieszenie lustra", price: "140 zł / szt." },
        ]
      },
      {
        subtitle: "Kuchnia – elementy",
        items: [
          { name: "Montaż szafki kuchennej stojącej", price: "120 zł / szt." },
          { name: "Montaż szafki kuchennej wiszącej", price: "130 zł / szt." },
          { name: "Montaż blatu", price: "160 zł / mb" },
          { name: "Wycięcie otworu w blacie (zlew/płyta)", price: "180 zł / szt." },
        ]
      }
    ]
  },
  {
    icon: Hammer,
    title: "8) Wiercenie i mocowania",
    color: "text-slate-500",
    bgColor: "bg-slate-500/10",
    items: [
      { name: "Wiercenie w betonie/cegle", price: "50 zł / punkt" },
      { name: "Wiercenie w płytkach (bez pęknięć)", price: "80 zł / punkt" },
      { name: "Montaż wieszaków/akcesoriów łazienkowych", price: "120 zł / zestaw" },
      { name: "Montaż suszarki łazienkowej / uchwytów", price: "160 zł / szt." },
    ]
  },
  {
    icon: DoorOpen,
    title: "9) Drzwi, okna, zamki",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    items: [
      { name: "Regulacja drzwi", price: "150 zł / szt." },
      { name: "Regulacja okna", price: "160 zł / szt." },
      { name: "Wymiana klamki", price: "100 zł / szt." },
      { name: "Wymiana zamka", price: "220 zł / szt." },
      { name: "Wymiana/uszczelnienie uszczelek okiennych", price: "70 zł / szt." },
    ]
  },
  {
    icon: Wrench,
    title: "10) Drobne naprawy i serwis domowy",
    color: "text-teal-500",
    bgColor: "bg-teal-500/10",
    items: [
      { name: "Naprawa mebli (zawiasy, prowadnice, regulacje)", price: "150 zł / element" },
      { name: "Wymiana silikonów punktowo / poprawki", price: "150 zł / zlecenie" },
      { name: "Naprawa listew, progów, drobnych elementów", price: "150 zł / zlecenie" },
      { name: "Montaż akcesoriów (wieszaki, haczyki, uchwyty)", price: "120 zł / zlecenie" },
    ]
  },
]

const additionalInfo = [
  { icon: Truck, title: "Dojazd", description: "Warszawa: 50 zł, okolice: 70–120 zł (w zależności od odległości)" },
  { icon: Clock, title: "Minimalna usługa", description: "Minimalna wartość zlecenia wynosi 300 zł (bez dojazdu)" },
  { icon: Info, title: "W cenach", description: "Ceny dotyczą robocizny. Materiały po stronie klienta lub możemy je zapewnić po uzgodnieniu. Możliwość wystawienia faktury." },
]

export default function CennikPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <div className="container px-4 md:px-6 max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
              Przejrzyste ceny
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Cennik usług</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Uczciwe i przejrzyste ceny. Bez ukrytych kosztów. Dokładną wycenę otrzymasz przed rozpoczęciem pracy.
            </p>
          </div>

          {/* Additional info cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {additionalInfo.map((info, index) => (
              <Card key={index} className="bg-zinc-900/50 border-zinc-800">
                <CardContent className="p-4 flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <info.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{info.title}</h3>
                    <p className="text-sm text-muted-foreground">{info.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Services pricing */}
          <div className="space-y-8">
            {services.map((service, index) => (
              <Card key={index} className="bg-zinc-900/50 border-zinc-800 overflow-hidden">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3">
                    <div className={`w-12 h-12 ${service.bgColor} rounded-xl flex items-center justify-center`}>
                      <service.icon className={`h-6 w-6 ${service.color}`} />
                    </div>
                    <span className="text-xl md:text-2xl">{service.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {service.subsections ? (
                    <div className="space-y-6">
                      {service.subsections.map((subsection, subIndex) => (
                        <div key={subIndex}>
                          <h4 className="text-lg font-semibold mb-3 text-muted-foreground">{subsection.subtitle}</h4>
                          <div className="grid md:grid-cols-2 gap-3">
                            {subsection.items.map((item, itemIndex) => (
                              <div 
                                key={itemIndex}
                                className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors"
                              >
                                <div className="flex items-center gap-2">
                                  <Check className={`h-4 w-4 ${service.color} shrink-0`} />
                                  <span className="text-sm">{item.name}</span>
                                </div>
                                <div className="text-right shrink-0 ml-2">
                                  <p className="font-semibold text-sm">{item.price}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid md:grid-cols-2 gap-3">
                      {service.items?.map((item, itemIndex) => (
                        <div 
                          key={itemIndex}
                          className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <Check className={`h-4 w-4 ${service.color} shrink-0`} />
                            <span className="text-sm">{item.name}</span>
                          </div>
                          <div className="text-right shrink-0 ml-2">
                            <p className="font-semibold text-sm">{item.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {/* Calculator button */}
                  <div className="mt-6 pt-4 border-t border-zinc-800">
                    <Link href="/kalkulator">
                      <Button variant="outline" className={`w-full sm:w-auto bg-transparent border-zinc-700 hover:border-primary/50 hover:bg-primary/10`}>
                        <Calculator className={`mr-2 h-4 w-4 ${service.color}`} />
                        Oblicz usługę
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Emergency pricing */}
          <Card className="mt-8 bg-red-500/10 border-red-500/30">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-red-500/20 rounded-xl flex items-center justify-center">
                    <Phone className="h-7 w-7 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-red-500">Awarie 24h/7</h3>
                    <p className="text-muted-foreground">Pilne interwencje poza godzinami pracy</p>
                  </div>
                </div>
                <div className="text-center md:text-right">
                  <p className="text-2xl font-bold">+50% do ceny usługi</p>
                  <p className="text-sm text-muted-foreground">Czas reakcji: do 60 minut</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6">
              Potrzebujesz dokładnej wyceny? Skontaktuj się z nami!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/kalkulator">
                <Button size="lg" className="w-full sm:w-auto">
                  <Calculator className="mr-2 h-4 w-4" />
                  Oblicz koszt usługi
                </Button>
              </Link>
              <Link href="/zamow-fachowca">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  <ArrowRight className="mr-2 h-4 w-4" />
                  Zamów fachowca
                </Button>
              </Link>
              <a href="tel:+48453633382">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  <Phone className="mr-2 h-4 w-4" />
                  +48 453 633 382
                </Button>
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
