import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import Script from "next/script"
import { CartProvider } from "@/components/shop/cart-provider"
import { CompareProvider } from "@/components/shop/compare-provider"
import { CompareBar } from "@/components/shop/compare-bar"
import "./globals.css"

const inter = Inter({ subsets: ["latin", "latin-ext"] })

export const metadata: Metadata = {
  title: {
    default: "Złota Rączka Warszawa | Hydraulik, Elektryk, Usługi Techniczne 24h",
    template: "%s | Złota Rączka Warszawa",
  },
  description:
    "Profesjonalny hydraulik i elektryk Warszawa. Złota rączka - naprawy domowe, montaż mebli IKEA, drobne remonty. Szybki dojazd w 24h, uczciwe ceny, gwarancja na prace. Zadzwoń: +48 453 633 382. Działamy w całej Warszawie: Mokotów, Ursynów, Wola, Ochota, Śródmieście, Praga, Bielany i okolice.",
  keywords: [
    // Główne frazy
    "złota rączka Warszawa",
    "hydraulik Warszawa",
    "elektryk Warszawa",
    "usługi techniczne Warszawa",
    "fachowiec Warszawa",
    // Usługi hydrauliczne
    "naprawa kranów Warszawa",
    "wymiana baterii łazienkowej Warszawa",
    "montaż WC Warszawa",
    "udrażnianie rur Warszawa",
    "naprawa przecieków Warszawa",
    "awaria hydrauliczna Warszawa",
    "pogotowie hydrauliczne Warszawa",
    "hydraulik 24h Warszawa",
    // Usługi elektryczne
    "montaż oświetlenia Warszawa",
    "montaż gniazdek Warszawa",
    "naprawa gniazdek Warszawa",
    "wymiana bezpieczników Warszawa",
    "instalacja elektryczna Warszawa",
    "elektryk 24h Warszawa",
    // Złota rączka
    "montaż mebli Warszawa",
    "montaż mebli IKEA Warszawa",
    "składanie mebli Warszawa",
    "wieszanie obrazów Warszawa",
    "montaż karniszy Warszawa",
    "montaż rolet Warszawa",
    "montaż półek Warszawa",
    "regulacja drzwi Warszawa",
    "naprawy domowe Warszawa",
    "drobne naprawy Warszawa",
    // Remonty
    "drobne remonty Warszawa",
    "malowanie ścian Warszawa",
    "szpachlowanie Warszawa",
    "usługi remontowe Warszawa",
    // Dzielnice - lokalne SEO (15 dzielnic)
    // Śródmieście
    "hydraulik Śródmieście",
    "elektryk Śródmieście",
    "złota rączka Śródmieście",
    // Mokotów
    "hydraulik Mokotów",
    "elektryk Mokotów",
    "złota rączka Mokotów",
    "fachowiec Mokotów",
    // Ursynów
    "hydraulik Ursynów",
    "elektryk Ursynów",
    "złota rączka Ursynów",
    "fachowiec Ursynów",
    // Wilanów
    "hydraulik Wilanów",
    "elektryk Wilanów",
    "złota rączka Wilanów",
    // Wola
    "hydraulik Wola",
    "elektryk Wola",
    "złota rączka Wola",
    // Ochota
    "hydraulik Ochota",
    "elektryk Ochota",
    "złota rączka Ochota",
    // Bemowo
    "hydraulik Bemowo",
    "elektryk Bemowo",
    "złota rączka Bemowo",
    // Bielany
    "hydraulik Bielany",
    "elektryk Bielany",
    "złota rączka Bielany",
    // Żoliborz
    "hydraulik Żoliborz",
    "elektryk Żoliborz",
    "złota rączka Żoliborz",
    // Targówek
    "hydraulik Targówek",
    "elektryk Targówek",
    "złota rączka Targówek",
    // Praga-Północ
    "hydraulik Praga-Północ",
    "elektryk Praga-Północ",
    "złota rączka Praga",
    // Praga-Południe
    "hydraulik Praga-Południe",
    "elektryk Praga-Południe",
    // Białołęka
    "hydraulik Białołęka",
    "elektryk Białołęka",
    "złota rączka Białołęka",
    // Ursus
    "hydraulik Ursus",
    "elektryk Ursus",
    "złota rączka Ursus",
    // Włochy
    "hydraulik Włochy",
    "elektryk Włochy",
    "złota rączka Włochy",
    // Long-tail
    "tani hydraulik Warszawa",
    "dobry hydraulik Warszawa",
    "polecany hydraulik Warszawa",
    "hydraulik cena Warszawa",
    "hydraulik tanio Warszawa",
    "szybki hydraulik Warszawa",
    // Dodatkowe long-tail frazy
    "fachowiec do domu Warszawa",
    "naprawa w domu Warszawa",
    "pogotowie techniczne Warszawa",
    "usługi naprawcze Warszawa",
    "montaż mebli tanio Warszawa",
    "wymiana baterii umywalkowej Warszawa",
    "montaż lampy Warszawa",
    "naprawa spłuczki Warszawa",
    "montaż pralki Warszawa",
    "podłączenie zmywarki Warszawa",
    "wymiana zamka w drzwiach Warszawa",
    "regulacja okien Warszawa",
    "układanie paneli Warszawa",
    "ogrzewanie podłogowe na podczerwień Warszawa",
    "remont łazienki bez skuwania Warszawa",
    "okładziny ścienne łazienka Warszawa",
    // Frazy pytające (voice search SEO)
    "ile kosztuje hydraulik w Warszawie",
    "ile kosztuje elektryk w Warszawie",
    "ile kosztuje montaż mebli IKEA",
    "jak znaleźć dobrego hydraulika Warszawa",
    "kto naprawi kran Warszawa",
    "gdzie znaleźć fachowca Warszawa",
    // Frazy dla okolicznych miast
    "złota rączka Piaseczno",
    "hydraulik Pruszków",
    "elektryk Legionowo",
    "złota rączka Marki",
    "fachowiec Ząbki",
    "usługi techniczne okolice Warszawy",
    // Sprzątanie po remoncie
    "sprzątanie po remoncie Warszawa",
    "sprzątanie poremontowe Warszawa",
    "zabezpieczenie mieszkania przed remontem Warszawa",
    "zabezpieczenie podłogi remont Warszawa",
    "mycie po remoncie Warszawa",
  ],
  authors: [{ name: "Złota Rączka Warszawa", url: "https://zlota-raczka.eu" }],
  creator: "Złota Rączka Warszawa",
  publisher: "Złota Rączka Warszawa",
  formatDetection: {
    email: false,
    address: false,
    telephone: true,
  },
  metadataBase: new URL("https://zlota-raczka.eu"),
  alternates: {
    canonical: "https://zlota-raczka.eu",
    languages: {
      "pl-PL": "https://zlota-raczka.eu",
      pl: "https://zlota-raczka.eu",
    },
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "https://zlota-raczka.eu",
    siteName: "Złota Rączka Warszawa",
    title: "Złota Rączka Warszawa | Hydraulik, Elektryk, Usługi Techniczne 24h",
    description:
      "Profesjonalne usługi techniczne w Warszawie. Hydraulik, elektryk, złota rączka, drobne remonty. Szybki dojazd, uczciwe ceny, gwarancja na prace. Zadzwoń: +48 453 633 382",
    images: [
      {
        url: "https://zlota-raczka.eu/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Złota Rączka Warszawa - Profesjonalne Usługi Techniczne: Hydraulik, Elektryk, Naprawy Domowe",
        type: "image/jpeg",
      },
      {
        url: "https://zlota-raczka.eu/og-image-square.jpg",
        width: 600,
        height: 600,
        alt: "Złota Rączka Warszawa - Hydraulik i Elektryk",
        type: "image/jpeg",
      },
    ],
    countryName: "Polska",
  },
  twitter: {
    card: "summary_large_image",
    title: "Złota Rączka Warszawa | Hydraulik, Elektryk 24h",
    description:
      "Profesjonalne usługi techniczne w Warszawie. Hydraulik, elektryk, złota rączka. Szybki dojazd, uczciwe ceny. Zadzwoń: +48 453 633 382",
    images: ["https://zlota-raczka.eu/og-image.jpg"],
    creator: "@zlotaraczka",
    site: "@zlotaraczka",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.png",
  },
  manifest: "/manifest.json",
  verification: {
    google: "G1jWhW3XRQrKFUprLG2r38VrC6XKSlAruaxu6iJ4JFU",
  },
  category: "business",
  classification: "Usługi techniczne, Hydraulik, Elektryk, Złota rączka, Naprawy domowe",
  other: {
    "theme-color": "#f97316",
    "msapplication-TileColor": "#f97316",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "format-detection": "telephone=yes",
    "mobile-web-app-capable": "yes",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: "dark light",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl" dir="ltr">
      <head>
        <meta name="geo.region" content="PL-MZ" />
        <meta name="geo.placename" content="Warszawa, Mazowieckie, Polska" />
        <meta name="geo.position" content="52.2297;21.0122" />
        <meta name="ICBM" content="52.2297, 21.0122" />

        {/* Język */}
        <meta httpEquiv="content-language" content="pl" />
        <meta name="language" content="Polish" />

        <meta name="subject" content="Usługi techniczne, hydraulik, elektryk, złota rączka Warszawa" />
        <meta name="coverage" content="Warszawa, Mazowieckie, Polska" />
        <meta name="distribution" content="local" />
        <meta name="rating" content="general" />
        <meta name="revisit-after" content="3 days" />
        <meta name="target" content="all" />
        <meta name="audience" content="all" />
        <meta name="HandheldFriendly" content="true" />

        <meta name="business:contact_data:street_address" content="Warszawa" />
        <meta name="business:contact_data:locality" content="Warszawa" />
        <meta name="business:contact_data:region" content="Mazowieckie" />
        <meta name="business:contact_data:postal_code" content="00-001" />
        <meta name="business:contact_data:country_name" content="Polska" />
        <meta name="business:contact_data:phone_number" content="+48453633382" />
        <meta name="business:contact_data:email" content="zlotaraczka.zlecenia@gmail.com" />

        <meta name="place:location:latitude" content="52.2297" />
        <meta name="place:location:longitude" content="21.0122" />

        {/* Preconnect dla szybszego ładowania */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      </head>
      <body className={`font-sans antialiased overflow-x-hidden`}>
        <CartProvider>
          <CompareProvider>
            {children}
            <CompareBar />
          </CompareProvider>
        </CartProvider>
        <Analytics />
        
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-BE37XSTHDL"
          strategy="afterInteractive"
        />
        {/* Google Ads (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-10953195902"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-BE37XSTHDL');
            gtag('config', 'AW-10953195902');
          `}
        </Script>
        <Script id="gtag-conversion-click-to-call" strategy="afterInteractive">
          {`
            function gtag_report_conversion(url) {
              var callback = function () {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              };
              gtag('event', 'conversion', {
                'send_to': 'AW-10953195902/hRTwCNGu5v4bEP6C8uYo',
                'value': 1.0,
                'currency': 'PLN',
                'event_callback': callback
              });
              return false;
            }
          `}
        </Script>
      </body>
    </html>
  )
}
