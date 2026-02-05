"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { X, Cookie } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

interface CookiePreferences {
  necessary: boolean
  functional: boolean
  analytics: boolean
  marketing: boolean
}

const defaultPreferences: CookiePreferences = {
  necessary: true,
  functional: false,
  analytics: false,
  marketing: false,
}

export function CookieConsent() {
  const [isOpen, setIsOpen] = useState(false)
  const [showBanner, setShowBanner] = useState(false)
  const [preferences, setPreferences] = useState<CookiePreferences>(defaultPreferences)

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent")
    if (!consent) {
      setShowBanner(true)
    } else {
      try {
        setPreferences(JSON.parse(consent))
      } catch {
        setShowBanner(true)
      }
    }
  }, [])

  const savePreferences = (prefs: CookiePreferences) => {
    localStorage.setItem("cookie-consent", JSON.stringify(prefs))
    setPreferences(prefs)
    setShowBanner(false)
    setIsOpen(false)
  }

  const acceptAll = () => {
    savePreferences({
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
    })
  }

  const acceptNecessary = () => {
    savePreferences({
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
    })
  }

  const saveCurrentPreferences = () => {
    savePreferences(preferences)
  }

  const cookieCategories = [
    {
      key: "necessary" as const,
      name: "Niezbędne pliki cookie",
      description:
        "Te pliki cookie są niezbędne do prawidłowego działania strony i nie mogą być wyłączone. Obejmują podstawowe funkcje bezpieczeństwa i dostępności.",
      color: "bg-primary",
      required: true,
    },
    {
      key: "functional" as const,
      name: "Funkcjonalne ciasteczka",
      description:
        "Umożliwiają zapamiętywanie wyborów użytkownika (np. język, region) i oferowanie ulepszonych, bardziej spersonalizowanych funkcji.",
      color: "bg-blue-500",
      required: false,
    },
    {
      key: "analytics" as const,
      name: "Ciasteczka analityczne",
      description:
        "Pomagają nam zrozumieć, jak użytkownicy korzystają ze strony, aby mogła być ulepszana i dostosowywana do ich potrzeb.",
      color: "bg-green-500",
      required: false,
    },
    {
      key: "marketing" as const,
      name: "Ciasteczka marketingowe",
      description:
        "Służą do śledzenia odwiedzających w witrynach internetowych w celu wyświetlania reklam istotnych i angażujących dla użytkownika.",
      color: "bg-purple-500",
      required: false,
    },
  ]

  return (
    <>
      {/* Cookie banner (first visit) */}
      {showBanner && !isOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border p-4 md:p-6 shadow-lg">
          <div className="container mx-auto max-w-4xl">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Cookie className="w-6 h-6 text-primary" />
                  <h3 className="font-semibold text-foreground">Ta strona używa plików cookie</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Używamy plików cookie, aby zapewnić najlepsze wrażenia z korzystania z naszej strony. Możesz zarządzać
                  swoimi preferencjami lub zaakceptować wszystkie.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={acceptAll} className="bg-primary hover:bg-primary/90">
                  Akceptuj wszystkie
                </Button>
                <Button onClick={() => setIsOpen(true)} variant="outline">
                  Ustawienia
                </Button>
                <Button onClick={acceptNecessary} variant="ghost">
                  Tylko niezbędne
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cookie preferences modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="flex items-start justify-between p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-background border border-border rounded-xl flex items-center justify-center">
                  <Cookie className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">Centrum Preferencji Cookies</h2>
                  <p className="text-sm text-muted-foreground">
                    Zarządzaj swoimi preferencjami dotyczącymi plików cookie
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Zamknij"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
              <div className="bg-muted/50 rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground">
                  Używamy plików cookie, aby zapewnić najlepsze wrażenia z korzystania z naszej strony. Możesz zarządzać
                  swoimi preferencjami poniżej. Pliki cookie niezbędne są wymagane do prawidłowego działania witryny.
                </p>
              </div>

              <div className="space-y-4">
                {cookieCategories.map((category) => (
                  <div key={category.key} className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`w-2 h-2 rounded-full ${category.color}`} />
                          <h3 className="font-semibold text-foreground">{category.name}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">{category.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {category.required ? (
                          <span className="text-xs text-muted-foreground whitespace-nowrap">Zawsze aktywne</span>
                        ) : null}
                        <Switch
                          checked={preferences[category.key]}
                          onCheckedChange={(checked) =>
                            setPreferences((prev) => ({ ...prev, [category.key]: checked }))
                          }
                          disabled={category.required}
                          className="data-[state=checked]:bg-primary"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 mt-6 pt-4 border-t border-border">
                <Link href="/polityka-prywatnosci" className="text-sm text-primary hover:underline">
                  Polityka Prywatności
                </Link>
                <Link href="/polityka-cookies" className="text-sm text-primary hover:underline">
                  Polityka Cookies
                </Link>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap gap-2 p-6 border-t border-border bg-muted/30">
              <Button onClick={acceptAll} className="bg-primary hover:bg-primary/90">
                Akceptuj wszystkie
              </Button>
              <Button onClick={saveCurrentPreferences} variant="outline">
                Zapisz preferencje
              </Button>
              <Button onClick={acceptNecessary} variant="ghost">
                Tylko niezbędne
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
