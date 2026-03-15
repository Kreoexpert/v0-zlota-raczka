"use client"

import type React from "react"

import { useState } from "react"
import { Phone, Clock, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import { submitContactForm } from "@/app/actions/contact"

const WEB3FORMS_ACCESS_KEY = "688dae4c-1fdd-43b7-8bd1-2c824d52529e"

const services = [
  { value: "hydraulika", label: "Usługi hydrauliczne" },
  { value: "elektryka", label: "Usługi elektryczne" },
  { value: "zlota-raczka", label: "Złota rączka / Drobne naprawy" },
  { value: "remonty", label: "Drobne remonty" },
  { value: "montaz", label: "Montaż mebli i sprzętów" },
  { value: "awarie", label: "Awarie / Pilne naprawy" },
  { value: "inne", label: "Inne" },
]

interface ContactSectionProps {
  title?: string
  subtitle?: string
  description?: string
}

export function ContactSection({ title, subtitle, description }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  })
  const [consent, setConsent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!consent) {
      setSubmitStatus({
        type: "error",
        message: "Musisz wyrazić zgodę na przetwarzanie danych osobowych.",
      })
      return
    }

    setIsSubmitting(true)
    setSubmitStatus(null)

    const serviceLabel = services.find((s) => s.value === formData.service)?.label || formData.service

    try {
      const web3formsResponse = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nowe zgłoszenie: ${serviceLabel} - ${formData.name}`,
          from_name: "Złota Rączka - Formularz",
          name: formData.name,
          phone: formData.phone,
          email: formData.email || "Nie podano",
          service: serviceLabel,
          message: formData.message,
        }),
      })

      const web3formsResult = await web3formsResponse.json()

      const supabaseResult = await submitContactForm(formData)

      if (web3formsResult.success) {
        // Google Ads conversion tracking
        if (typeof window !== "undefined" && typeof window.gtag === "function") {
          window.gtag("event", "conversion", {
            send_to: "AW-10953195902/2fD4COvx5_wbEP6C8uYo",
          })
        }
        setSubmitStatus({
          type: "success",
          message: "Dziękujemy za wiadomość! Odezwiemy się wkrótce.",
        })
        setFormData({ name: "", phone: "", email: "", service: "", message: "" })
        setConsent(false)
      } else {
        console.error("Web3Forms error:", web3formsResult)
      setSubmitStatus({
        type: "error",
        message: "Nie udało się wysłać wiadomości. Spróbuj ponownie lub zadzwoń pod numer +48 531 123 661.",
      })
      }
    } catch (error) {
      console.error("Form submission error:", error)
      setSubmitStatus({
        type: "error",
        message: "Wystąpił błąd. Spróbuj ponownie lub zadzwoń pod numer +48 531 123 661.",
      })
    }

    setIsSubmitting(false)
  }

  return (
    <section id="kontakt" className="py-16 md:py-24 bg-secondary/30" aria-labelledby="contact-heading">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div>
            <span className="text-primary text-sm font-medium tracking-wider uppercase">{subtitle || "Kontakt"}</span>
            <h2 id="contact-heading" className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6 text-balance">
              {title || "Potrzebujesz pomocy? Skontaktuj się z nami"}
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              {description || "Zadzwoń lub napisz – odpowiemy na wszystkie pytania i umówimy usługę w dogodnym dla Ciebie terminie. Działamy na terenie Warszawy i okolic."}
            </p>

            <div className="space-y-4 mb-8" itemScope itemType="https://schema.org/LocalBusiness">
              <meta itemProp="name" content="Złota Rączka Warszawa" />
              <meta itemProp="email" content="zlotaraczka.zlecenia@gmail.com" />
              <a
                href="tel:+48531123661"
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors group"
                aria-label="Zadzwoń pod numer główny +48 531 123 661"
                itemProp="telephone"
                onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}
              >
                <div className="w-14 h-14 rounded-lg bg-primary flex items-center justify-center" aria-hidden="true">
                  <Phone className="w-7 h-7 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Numer główny</div>
                  <div className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    +48 531 123 661
                  </div>
                </div>
              </a>
              <a
                href="tel:+48453633382"
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors group"
                aria-label="Zadzwoń na infolinię +48 453 633 382"
                itemProp="telephone"
                onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center" aria-hidden="true">
                  <Phone className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Infolinia</div>
                  <div className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    +48 453 633 382
                  </div>
                </div>
              </a>
              <a
                href="tel:+48222270766"
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors group"
                aria-label="Zadzwoń pod numer stacjonarny 22 227 07 66"
                onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center" aria-hidden="true">
                  <Phone className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Numer stacjonarny</div>
                  <div className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    22 227 07 66
                  </div>
                </div>
              </a>
            </div>

            <div
              className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border"
              itemScope
              itemType="https://schema.org/LocalBusiness"
            >
              <div
                className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Godziny pracy</h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>
                    <span className="text-foreground">Poniedziałek - Piątek:</span>{" "}
                    <time itemProp="openingHours" dateTime="Mo-Fr 08:00-18:00">
                      8:00 - 18:00
                    </time>
                  </p>
                  <p>
                    <span className="text-foreground">Sobota:</span>{" "}
                    <time itemProp="openingHours" dateTime="Sa 09:00-14:00">
                      9:00 - 14:00
                    </time>
                  </p>
                  <p>
                    <span className="text-foreground">Niedziela:</span> Zamknięte
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6">Wyślij wiadomość</h3>

            {/* Status messages */}
            {submitStatus && (
              <div
                className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
                  submitStatus.type === "success"
                    ? "bg-green-500/10 border border-green-500/30 text-green-400"
                    : "bg-destructive/10 border border-destructive/30 text-destructive"
                }`}
                role="alert"
              >
                {submitStatus.type === "success" ? (
                  <CheckCircle className="w-5 h-5 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0" />
                )}
                <p>{submitStatus.message}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" aria-label="Formularz kontaktowy" suppressHydrationWarning>
              <div>
                <Label htmlFor="name" className="text-foreground">
                  Imię i nazwisko{" "}
                  <span className="text-destructive" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only">(wymagane)</span>
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Jan Kowalski"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1.5 bg-secondary border-border focus:border-primary"
                  required
                  autoComplete="name"
                  aria-required="true"
                  disabled={isSubmitting}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="phone" className="text-foreground">
                    Telefon{" "}
                    <span className="text-destructive" aria-hidden="true">
                      *
                    </span>
                    <span className="sr-only">(wymagane)</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+48 123 456 789"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="mt-1.5 bg-secondary border-border focus:border-primary"
                    required
                    autoComplete="tel"
                    aria-required="true"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-foreground">
                    Email (opcjonalnie)
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="jan@przyklad.pl"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1.5 bg-secondary border-border focus:border-primary"
                    autoComplete="email"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="service" className="text-foreground">
                  Wybierz usługę{" "}
                  <span className="text-destructive" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only">(wymagane)</span>
                </Label>
                <Select
                  value={formData.service}
                  onValueChange={(value) => setFormData({ ...formData, service: value })}
                  required
                  disabled={isSubmitting}
                >
                  <SelectTrigger
                    id="service"
                    className="mt-1.5 bg-secondary border-border focus:border-primary"
                    aria-required="true"
                  >
                    <SelectValue placeholder="Wybierz rodzaj usługi..." />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    {services.map((service) => (
                      <SelectItem
                        key={service.value}
                        value={service.value}
                        className="focus:bg-primary focus:text-primary-foreground cursor-pointer"
                      >
                        {service.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="message" className="text-foreground">
                  Opisz problem lub usługę{" "}
                  <span className="text-destructive" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only">(wymagane)</span>
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Opisz krótko, z czym potrzebujesz pomocy..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="mt-1.5 bg-secondary border-border focus:border-primary min-h-[120px]"
                  required
                  aria-required="true"
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-3 p-4 bg-secondary/50 rounded-lg border border-border">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="consent"
                    checked={consent}
                    onCheckedChange={(checked) => setConsent(checked === true)}
                    disabled={isSubmitting}
                    className="mt-0.5 shrink-0 border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    aria-required="true"
                  />
                  <Label htmlFor="consent" className="text-sm text-foreground cursor-pointer leading-relaxed">
                    Wyrażam zgodę na przetwarzanie moich danych osobowych w celu realizacji zgłoszenia i kontaktu
                    zwrotnego.
                    <span className="text-destructive ml-1" aria-hidden="true">
                      *
                    </span>
                  </Label>
                </div>
                <div className="flex items-center gap-3 pl-7 text-sm">
                  <Link href="/polityka-prywatnosci" className="text-primary hover:underline" target="_blank">
                    Polityka Prywatności
                  </Link>
                  <span className="text-muted-foreground">•</span>
                  <Link href="/rodo" className="text-primary hover:underline" target="_blank">
                    RODO
                  </Link>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                disabled={isSubmitting || !consent}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Wysyłanie...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Wyślij wiadomość
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
