"use client"

import React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Building2, 
  CheckCircle, 
  Clock, 
  FileText, 
  Handshake, 
  HeadphonesIcon, 
  Phone, 
  Shield, 
  Users, 
  Wallet,
  ArrowRight,
  Mail,
  CalendarCheck,
  Wrench,
  ArrowLeft
} from "lucide-react"
import Link from "next/link"

const WEB3FORMS_ACCESS_KEY = "688dae4c-1fdd-43b7-8bd1-2c824d52529e"

const benefits = [
  {
    icon: FileText,
    title: "Faktura VAT",
    description: "Pełna dokumentacja księgowa dla Twojej firmy"
  },
  {
    icon: Clock,
    title: "Priorytetowa obsługa",
    description: "Szybszy czas reakcji dla stałych klientów biznesowych"
  },
  {
    icon: Wallet,
    title: "Stałe stawki",
    description: "Negocjowane ceny przy regularnej współpracy"
  },
  {
    icon: CalendarCheck,
    title: "Elastyczne terminy",
    description: "Prace poza godzinami pracy biura - wieczory, weekendy"
  },
  {
    icon: Users,
    title: "Dedykowany opiekun",
    description: "Jeden kontakt do wszystkich spraw technicznych"
  },
  {
    icon: Shield,
    title: "Gwarancja jakości",
    description: "Ubezpieczenie OC i gwarancja na wykonane prace"
  },
]

const clientTypes = [
  {
    icon: Building2,
    title: "Biura i firmy",
    description: "Kompleksowa obsługa techniczna przestrzeni biurowych. Od wymiany żarówek po naprawy instalacji.",
    services: ["Naprawy elektryczne", "Montaż wyposażenia", "Drobne remonty", "Konserwacja"]
  },
  {
    icon: Users,
    title: "Wspólnoty mieszkaniowe",
    description: "Stała obsługa techniczna budynków wielorodzinnych. Części wspólne i interwencje u mieszkańców.",
    services: ["Naprawy w częściach wspólnych", "Przeglądy instalacji", "Usługi dla mieszkańców", "Awarie 24h"]
  },
  {
    icon: Handshake,
    title: "Zarządcy nieruchomości",
    description: "Współpraca z firmami zarządzającymi nieruchomościami. Obsługa wielu lokalizacji.",
    services: ["Obsługa portfela nieruchomości", "Raportowanie", "Priorytetowe interwencje", "Rozliczenia zbiorcze"]
  },
]

const packages = [
  {
    name: "Start",
    description: "Dla małych firm",
    features: [
      "Faktura VAT",
      "Priorytetowa obsługa",
      "Czas reakcji: 24h",
      "Rabat 5% na usługi",
    ],
    highlight: false
  },
  {
    name: "Business",
    description: "Najpopularniejszy",
    features: [
      "Wszystko z pakietu Start",
      "Dedykowany opiekun",
      "Czas reakcji: 12h",
      "Rabat 10% na usługi",
      "Elastyczne płatności",
      "Prace poza godzinami",
    ],
    highlight: true
  },
  {
    name: "Enterprise",
    description: "Dla dużych firm",
    features: [
      "Wszystko z pakietu Business",
      "Czas reakcji: 4h",
      "Rabat 15% na usługi",
      "Abonament miesięczny",
      "Obsługa wielu lokalizacji",
      "Raportowanie miesięczne",
    ],
    highlight: false
  },
]

export default function DlaFirmPage() {
  const [formData, setFormData] = useState({
    companyName: "",
    nip: "",
    name: "",
    phone: "",
    email: "",
    message: ""
  })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Zapytanie B2B od: ${formData.companyName}`,
          from_name: formData.name,
          nazwa_firmy: formData.companyName,
          nip: formData.nip || "Nie podano",
          imie_nazwisko: formData.name,
          telefon: formData.phone,
          email: formData.email,
          wiadomosc: formData.message || "Brak dodatkowych informacji",
        }),
      })

      const result = await response.json()

      if (result.success) {
        setSuccess(true)
        setFormData({ companyName: "", nip: "", name: "", phone: "", email: "", message: "" })
      } else {
        setError("Wystąpił błąd podczas wysyłania. Spróbuj ponownie.")
      }
    } catch (err) {
      setError("Wystąpił błąd połączenia. Spróbuj ponownie.")
    }

    setSubmitting(false)
  }

  if (success) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background pt-24 pb-16 flex items-center justify-center px-4">
          <Card className="max-w-lg w-full text-center border-green-500/30 bg-green-500/5">
            <CardContent className="pt-10 pb-10">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-in zoom-in duration-300">
                <CheckCircle className="h-10 w-10 text-green-500" />
              </div>
              <h2 className="text-3xl font-bold mb-3 text-green-500">Zapytanie wysłane!</h2>
              <p className="text-lg text-foreground mb-2">
                Dziękujemy za zainteresowanie współpracą B2B.
              </p>
              <p className="text-muted-foreground mb-8">
                Skontaktujemy się z Tobą w ciągu 24 godzin w dni robocze, aby omówić szczegóły współpracy.
              </p>
              <div className="bg-zinc-800/50 rounded-lg p-4 mb-8 text-left">
                <h3 className="font-semibold mb-2 text-sm text-muted-foreground uppercase tracking-wide">Co dalej?</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">1.</span>
                    <span>Przeanalizujemy Twoje potrzeby</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">2.</span>
                    <span>Skontaktujemy się telefonicznie</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">3.</span>
                    <span>Przygotujemy indywidualną ofertę</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-3">
                <Button onClick={() => setSuccess(false)} className="w-full" size="lg">
                  Wyślij kolejne zapytanie
                </Button>
                <Link href="/">
                  <Button variant="outline" className="w-full bg-transparent" size="lg">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Wróć na stronę główną
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        {/* Hero */}
        <section className="container px-4 md:px-6 max-w-5xl mx-auto mb-16">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
              Oferta B2B
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Kompleksowa obsługa techniczna dla Twojej firmy
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Jeden telefon - wszystkie problemy techniczne rozwiązane. 
              Skup się na biznesie, my zajmiemy się resztą.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#kontakt-b2b">
                <Button size="lg">
                  Umów spotkanie
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
 <a href="tel:+48531123661" onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}>
  <Button size="lg" variant="outline" className="bg-transparent">
  <Phone className="mr-2 h-4 w-4" />
  +48 531 123 661
  </Button>
  </a>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="container px-4 md:px-6 max-w-5xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Korzyści współpracy</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <Card key={index} className="bg-zinc-900/50 border-zinc-800">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Client types */}
        <section className="container px-4 md:px-6 max-w-5xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Dla kogo pracujemy</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {clientTypes.map((client, index) => (
              <Card key={index} className="bg-zinc-900/50 border-zinc-800">
                <CardContent className="p-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <client.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{client.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{client.description}</p>
                  <ul className="space-y-2">
                    {client.services.map((service, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                        {service}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Packages */}
        <section className="container px-4 md:px-6 max-w-5xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Pakiety współpracy</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg, index) => (
              <Card 
                key={index} 
                className={`relative overflow-hidden flex flex-col ${
                  pkg.highlight 
                    ? "bg-primary/10 border-primary/50" 
                    : "bg-zinc-900/50 border-zinc-800"
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
                    POLECAMY
                  </div>
                )}
                <CardContent className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold mb-1">{pkg.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{pkg.description}</p>
                  <ul className="space-y-3 mb-6 flex-1">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className={`h-4 w-4 shrink-0 ${pkg.highlight ? "text-primary" : "text-muted-foreground"}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="#kontakt-b2b" className="mt-auto">
                    <Button 
                      className="w-full" 
                      variant={pkg.highlight ? "default" : "outline"}
                    >
                      Zapytaj o szczegóły
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact form */}
        <section id="kontakt-b2b" className="container px-4 md:px-6 max-w-5xl mx-auto">
          <Card className="bg-zinc-900/50 border-zinc-800 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HeadphonesIcon className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Porozmawiajmy o współpracy</h2>
                <p className="text-muted-foreground">
                  Zostaw kontakt, oddzwonimy i omówimy szczegóły współpracy
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Nazwa firmy *</label>
                    <input
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Nazwa Twojej firmy"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">NIP</label>
                    <input
                      type="text"
                      value={formData.nip}
                      onChange={(e) => setFormData({ ...formData, nip: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="000-000-00-00"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Imię i nazwisko *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Jan Kowalski"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Telefon *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="+48 000 000 000"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="email@firma.pl"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Czego potrzebujesz?</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    placeholder="Opisz pokrótce zakres usług, których potrzebujesz..."
                  />
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-sm">
                    {error}
                  </div>
                )}

                <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                  <Mail className="mr-2 h-4 w-4" />
                  {submitting ? "Wysyłanie..." : "Wyślij zapytanie"}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Odpowiadamy w ciągu 24 godzin w dni robocze
                </p>
              </form>
            </CardContent>
          </Card>
        </section>
      </main>
      <Footer />
    </>
  )
}
