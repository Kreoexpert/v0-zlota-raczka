"use client"

import { MapPin } from "lucide-react"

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
  "Białołęka",
  "Ursus",
  "Włochy",
]

export function DistrictsTicker() {
  const tickerContent = districts.map((d) => d).join(" \u00A0\u2022\u00A0 ")

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-primary text-primary-foreground overflow-hidden" role="region" aria-label="Obsługiwane dzielnice Warszawy">
      {/* SEO: statyczny tekst dla crawlerów */}
      <p className="sr-only">
        Złota Rączka - hydraulik i elektryk obsługujący dzielnice Warszawy: Śródmieście, Mokotów, Ursynów, Wilanów, Wola, Ochota, Bemowo, Bielany, Żoliborz, Targówek, Praga-Północ, Praga-Południe, Białołęka, Ursus, Włochy.
      </p>
      <div className="flex items-center h-8">
        <div className="flex animate-ticker whitespace-nowrap">
          {/* Duplicate content twice for seamless loop */}
          {[0, 1].map((i) => (
            <div key={i} className="flex items-center shrink-0">
              {districts.map((district, idx) => (
                <span key={`${i}-${idx}`} className="flex items-center text-xs font-medium">
                  <MapPin className="w-3 h-3 mr-1 opacity-70" />
                  <span>{district}</span>
                  <span className="mx-3 opacity-40">|</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
