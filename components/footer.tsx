"use client"

import Link from "next/link"
import Image from "next/image"
import { Phone, MapPin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer
      className="bg-card border-t border-border"
      role="contentinfo"
      itemScope
      itemType="https://schema.org/LocalBusiness"
    >
      <meta itemProp="name" content="Złota Rączka Warszawa" />
      <meta
        itemProp="description"
        content="Profesjonalne usługi techniczne w Warszawie i okolicach. Hydraulik, elektryk, złota rączka, drobne remonty."
      />

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4" aria-label="Złota Rączka Warszawa - Strona główna">
              <Image
                src="/images/logo-zlota-raczka.png"
                alt="Złota Rączka - Usługi Techniczne Warszawa"
                width={240}
                height={80}
                className="h-16 md:h-20 w-auto"
                style={{ width: "auto", height: "auto" }}
              />
            </Link>
            <p className="text-muted-foreground text-sm">
              Profesjonalne usługi techniczne dla Twojego domu i firmy. Hydraulik, elektryk, złota rączka wszystko w
              jednym miejscu.
            </p>
          </div>

          <nav aria-label="Usługi">
            <h4 className="text-foreground font-semibold mb-4">Usługi</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/#uslugi" className="hover:text-foreground transition-colors">
                  Hydraulika Warszawa
                </Link>
              </li>
              <li>
                <Link href="/#uslugi" className="hover:text-foreground transition-colors">
                  Elektryka Warszawa
                </Link>
              </li>
              <li>
                <Link href="/#uslugi" className="hover:text-foreground transition-colors">
                  Złota rączka Warszawa
                </Link>
              </li>
              <li>
                <Link href="/#uslugi" className="hover:text-foreground transition-colors">
                  Drobne remonty Warszawa
                </Link>
              </li>
              <li>
                <Link href="/sprzatanie-po-remoncie" className="hover:text-foreground transition-colors">
                  Sprzątanie po remoncie
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Informacje">
            <h4 className="text-foreground font-semibold mb-4">Firma</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/sklep" className="hover:text-foreground transition-colors">
                  Sklep Erbauer
                </Link>
              </li>
              <li>
                <Link href="/#dlaczego-my" className="hover:text-foreground transition-colors">
                  Dlaczego my
                </Link>
              </li>
              <li>
                <Link href="/#jak-dzialamy" className="hover:text-foreground transition-colors">
                  Jak działamy
                </Link>
              </li>
              <li>
                <Link href="/#kontakt" className="hover:text-foreground transition-colors">
                  Kontakt
                </Link>
              </li>
              <li>
                <Link href="/sklep/regulamin" className="hover:text-foreground transition-colors">
                  Regulamin Sklepu
                </Link>
              </li>
              <li>
                <Link href="/polityka-prywatnosci" className="hover:text-foreground transition-colors">
                  Polityka Prywatności
                </Link>
              </li>
              <li>
                <Link href="/polityka-cookies" className="hover:text-foreground transition-colors">
                  Polityka Cookies
                </Link>
              </li>
              <li>
                <Link href="/rodo" className="hover:text-foreground transition-colors">
                  RODO
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h4 className="text-foreground font-semibold mb-4">Kontakt</h4>
            <address className="not-italic">
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                  <a
                    href="tel:+48453633382"
                    className="hover:text-foreground transition-colors"
                    itemProp="telephone"
                    aria-label="Zadzwoń pod numer główny +48 453 633 382"
                    onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}
                  >
                    +48 453 633 382
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                  <a
                    href="tel:+48222270766"
                    className="hover:text-foreground transition-colors"
                    aria-label="Zadzwoń pod numer stacjonarny 22 227 07 66"
                    onClick={() => { if (typeof window !== "undefined" && typeof window.gtag_report_conversion === "function") window.gtag_report_conversion() }}
                  >
                    22 227 07 66
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                  <a
                    href="mailto:zlotaraczka.zlecenia@gmail.com"
                    className="hover:text-foreground transition-colors"
                    itemProp="email"
                    aria-label="Napisz email na zlotaraczka.zlecenia@gmail.com"
                  >
                    zlotaraczka.zlecenia@gmail.com
                  </a>
                </li>
                <li
                  className="flex items-start gap-2"
                  itemProp="address"
                  itemScope
                  itemType="https://schema.org/PostalAddress"
                >
                  <MapPin className="w-4 h-4 text-primary mt-0.5" aria-hidden="true" />
                  <span itemProp="addressLocality">Warszawa i okolice</span>
                  <meta itemProp="addressRegion" content="Mazowieckie" />
                  <meta itemProp="addressCountry" content="PL" />
                </li>
              </ul>
            </address>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Złota Rączka Warszawa. Wszystkie prawa zastrzeżone.
          </p>
          <p className="text-sm text-muted-foreground">
            <span className="sr-only">Słowa kluczowe: </span>
            Usługi techniczne Warszawa · Hydraulik Warszawa · Elektryk Warszawa · Złota Rączka
          </p>
        </div>

        <div className="mt-6 pt-6 border-t border-border/50 flex flex-col sm:flex-row justify-center items-center gap-2 text-sm text-muted-foreground">
          <span>Strona zaprojektowana przez</span>
          <a
            href="https://kreoexpert.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            aria-label="KreoExpert - Twórca strony"
          >
            <Image
              src="/images/logo-kreoexpert-greywhite.png"
              alt="KreoExpert"
              width={100}
              height={24}
              className="h-5 w-auto"
              style={{ width: "auto" }}
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
