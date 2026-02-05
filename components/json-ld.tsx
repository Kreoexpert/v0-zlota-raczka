// JSON-LD Structured Data for SEO - Rozbudowana wersja
export function JsonLd() {
  const currentYear = new Date().getFullYear()

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "Plumber", "Electrician"],
    "@id": "https://zlota-raczka.eu/#organization",
    name: "Złota Rączka Warszawa",
    alternateName: [
      "Złota Rączka",
      "Usługi Techniczne Warszawa",
      "Hydraulik Warszawa",
      "Elektryk Warszawa",
      "Fachowiec Warszawa",
    ],
    description:
      "Profesjonalne usługi techniczne w Warszawie i okolicach. Hydraulik, elektryk, złota rączka, drobne remonty, montaż mebli IKEA. Szybki dojazd w 24h, uczciwe ceny, gwarancja na wykonane prace. Ponad 20 lat doświadczenia.",
    url: "https://zlota-raczka.eu",
    telephone: ["+48453633382", "+48222270766"],
    email: "zlotaraczka.zlecenia@gmail.com",
    image: ["https://zlota-raczka.eu/og-image.jpg", "https://zlota-raczka.eu/logo.png"],
    logo: {
      "@type": "ImageObject",
      url: "https://zlota-raczka.eu/logo.png",
      width: 240,
      height: 80,
    },
    priceRange: "$$",
    currenciesAccepted: "PLN",
    paymentAccepted: ["Gotówka", "Przelew bankowy", "BLIK", "Karta płatnicza"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Warszawa",
      addressLocality: "Warszawa",
      addressRegion: "Mazowieckie",
      postalCode: "00-001",
      addressCountry: {
        "@type": "Country",
        name: "Polska",
      },
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 52.2297,
      longitude: 21.0122,
    },
    areaServed: [
      { "@type": "City", name: "Warszawa", "@id": "https://www.wikidata.org/wiki/Q270" },
      { "@type": "AdministrativeArea", name: "Mokotów" },
      { "@type": "AdministrativeArea", name: "Ursynów" },
      { "@type": "AdministrativeArea", name: "Wilanów" },
      { "@type": "AdministrativeArea", name: "Wola" },
      { "@type": "AdministrativeArea", name: "Ochota" },
      { "@type": "AdministrativeArea", name: "Śródmieście" },
      { "@type": "AdministrativeArea", name: "Praga-Północ" },
      { "@type": "AdministrativeArea", name: "Praga-Południe" },
      { "@type": "AdministrativeArea", name: "Bielany" },
      { "@type": "AdministrativeArea", name: "Bemowo" },
      { "@type": "AdministrativeArea", name: "Żoliborz" },
      { "@type": "AdministrativeArea", name: "Targówek" },
      { "@type": "AdministrativeArea", name: "Białołęka" },
      { "@type": "AdministrativeArea", name: "Rembertów" },
      { "@type": "AdministrativeArea", name: "Wawer" },
      { "@type": "AdministrativeArea", name: "Wesoła" },
      { "@type": "AdministrativeArea", name: "Ursus" },
      { "@type": "AdministrativeArea", name: "Włochy" },
      { "@type": "City", name: "Piaseczno" },
      { "@type": "City", name: "Pruszków" },
      { "@type": "City", name: "Legionowo" },
      { "@type": "City", name: "Marki" },
      { "@type": "City", name: "Ząbki" },
    ],
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 52.2297,
        longitude: 21.0122,
      },
      geoRadius: "30000",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "09:00",
        closes: "14:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "127",
      bestRating: "5",
      worstRating: "1",
    },
    review: [
      {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        author: {
          "@type": "Person",
          name: "Jan Kowalski",
        },
        reviewBody:
          "Szybka i profesjonalna obsługa. Hydraulik przyjechał tego samego dnia i naprawił przeciek. Polecam!",
      },
      {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        author: {
          "@type": "Person",
          name: "Anna Nowak",
        },
        reviewBody:
          "Montaż mebli IKEA wykonany perfekcyjnie. Uczciwa cena i terminowość. Na pewno skorzystam ponownie.",
      },
    ],
    sameAs: [
      "https://www.facebook.com/zlotaraczkawarszawa",
      "https://www.instagram.com/zlotaraczkawarszawa",
      "https://g.page/zlotaraczkawarszawa",
    ],
    foundingDate: `${currentYear - 20}`,
    slogan: "Szybka pomoc techniczna w Twoim domu",
    knowsAbout: ["Hydraulika", "Elektryka", "Montaż mebli", "Naprawy domowe", "Drobne remonty"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Usługi techniczne Złota Rączka Warszawa",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Usługi hydrauliczne Warszawa",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Naprawa przecieków",
                description: "Szybka naprawa przecieków wody w Warszawie",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Montaż armatury łazienkowej",
                description: "Profesjonalny montaż baterii, umywalek, WC",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Wymiana WC i baterii",
                description: "Wymiana toalet i baterii łazienkowych",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Udrażnianie rur i odpływów",
                description: "Udrażnianie zatkanych rur kanalizacyjnych",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Pogotowie hydrauliczne 24h",
                description: "Awaryjne usługi hydrauliczne całą dobę",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Usługi elektryczne Warszawa",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Montaż gniazdek elektrycznych",
                description: "Instalacja i wymiana gniazdek",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Instalacja oświetlenia LED",
                description: "Montaż lamp, żyrandoli i oświetlenia LED",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Wymiana bezpieczników",
                description: "Wymiana i naprawa bezpieczników",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Diagnostyka usterek elektrycznych",
                description: "Wykrywanie i naprawa usterek instalacji",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Złota rączka Warszawa",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Montaż mebli IKEA",
                description: "Składanie i montaż mebli IKEA i innych",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Montaż półek i karniszy",
                description: "Wieszanie półek, karniszy, rolet",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Regulacja drzwi i okien",
                description: "Regulacja i naprawa drzwi, okien",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Drobne naprawy domowe",
                description: "Wszelkie drobne naprawy w domu i mieszkaniu",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Drobne remonty Warszawa",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Malowanie ścian",
                description: "Profesjonalne malowanie mieszkań i domów",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Szpachlowanie i gładzie",
                description: "Wyrównywanie ścian, gładzie gipsowe",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Prace wykończeniowe",
                description: "Drobne prace wykończeniowe i remontowe",
              },
            },
          ],
        },
      ],
    },
  }

  const plumbingServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://zlota-raczka.eu/#plumbing-service",
    serviceType: "Plumbing",
    name: "Usługi hydrauliczne Warszawa - Hydraulik 24h",
    alternateName: ["Hydraulik Warszawa", "Pogotowie hydrauliczne Warszawa", "Naprawa hydrauliki Warszawa"],
    description:
      "Profesjonalne usługi hydrauliczne w Warszawie i okolicach. Naprawa przecieków, montaż armatury, wymiana WC i baterii, udrażnianie rur. Szybki dojazd, pogotowie hydrauliczne 24h. Uczciwe ceny, gwarancja na prace.",
    provider: {
      "@type": "LocalBusiness",
      name: "Złota Rączka Warszawa",
      "@id": "https://zlota-raczka.eu/#organization",
    },
    areaServed: {
      "@type": "City",
      name: "Warszawa",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://zlota-raczka.eu/#kontakt",
      servicePhone: "+48453633382",
    },
    termsOfService: "https://zlota-raczka.eu/#kontakt",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Usługi hydrauliczne",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Naprawa przecieków wody" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Montaż armatury łazienkowej" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wymiana WC i toalet" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wymiana baterii łazienkowych" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Udrażnianie rur i odpływów" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Naprawa spłuczek" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Montaż pralki i zmywarki" } },
      ],
    },
  }

  const electricalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://zlota-raczka.eu/#electrical-service",
    serviceType: "Electrician",
    name: "Usługi elektryczne Warszawa - Elektryk 24h",
    alternateName: ["Elektryk Warszawa", "Instalacje elektryczne Warszawa", "Naprawa elektryki Warszawa"],
    description:
      "Profesjonalne usługi elektryczne w Warszawie. Montaż gniazdek, instalacja oświetlenia LED, wymiana bezpieczników, diagnostyka usterek elektrycznych. Bezpieczne i profesjonalne wykonanie z gwarancją.",
    provider: {
      "@type": "LocalBusiness",
      name: "Złota Rączka Warszawa",
      "@id": "https://zlota-raczka.eu/#organization",
    },
    areaServed: {
      "@type": "City",
      name: "Warszawa",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://zlota-raczka.eu/#kontakt",
      servicePhone: "+48453633382",
    },
  }

  const handymanServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://zlota-raczka.eu/#handyman-service",
    serviceType: "Handyman",
    name: "Złota rączka Warszawa - Fachowiec do wszystkiego",
    alternateName: ["Fachowiec Warszawa", "Majster Warszawa", "Naprawy domowe Warszawa", "Montaż mebli Warszawa"],
    description:
      "Profesjonalne usługi złotej rączki w Warszawie. Montaż mebli IKEA, półek, karniszy, rolet, obrazów. Regulacja drzwi i okien, drobne naprawy domowe. Szybko, tanio i solidnie.",
    provider: {
      "@type": "LocalBusiness",
      name: "Złota Rączka Warszawa",
      "@id": "https://zlota-raczka.eu/#organization",
    },
    areaServed: {
      "@type": "City",
      name: "Warszawa",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://zlota-raczka.eu/#kontakt",
      servicePhone: "+48453633382",
    },
  }

  const renovationServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://zlota-raczka.eu/#renovation-service",
    serviceType: "HomeRepair",
    name: "Drobne remonty Warszawa - Prace wykończeniowe",
    alternateName: ["Remonty Warszawa", "Malowanie mieszkań Warszawa", "Usługi remontowe Warszawa"],
    description:
      "Drobne remonty i prace wykończeniowe w Warszawie. Malowanie ścian, szpachlowanie, gładzie, naprawy kosmetyczne. Odświeżamy i naprawiamy Twoje wnętrza profesjonalnie.",
    provider: {
      "@type": "LocalBusiness",
      name: "Złota Rączka Warszawa",
      "@id": "https://zlota-raczka.eu/#organization",
    },
    areaServed: {
      "@type": "City",
      name: "Warszawa",
    },
  }

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://zlota-raczka.eu/#website",
    url: "https://zlota-raczka.eu",
    name: "Złota Rączka Warszawa - Hydraulik, Elektryk, Usługi Techniczne",
    description:
      "Profesjonalne usługi techniczne w Warszawie i okolicach. Hydraulik, elektryk, złota rączka, drobne remonty.",
    publisher: {
      "@type": "LocalBusiness",
      "@id": "https://zlota-raczka.eu/#organization",
    },
    inLanguage: "pl-PL",
    copyrightYear: new Date().getFullYear(),
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://zlota-raczka.eu/?search={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  }

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://zlota-raczka.eu/#webpage",
    url: "https://zlota-raczka.eu",
    name: "Złota Rączka Warszawa | Hydraulik, Elektryk, Usługi Techniczne 24h",
    description:
      "Profesjonalne usługi techniczne w Warszawie. Hydraulik, elektryk, złota rączka, drobne remonty. Szybki dojazd, uczciwe ceny.",
    isPartOf: {
      "@id": "https://zlota-raczka.eu/#website",
    },
    about: {
      "@id": "https://zlota-raczka.eu/#organization",
    },
    inLanguage: "pl-PL",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: "https://zlota-raczka.eu/og-image.jpg",
    },
    datePublished: "2024-01-01",
    dateModified: new Date().toISOString().split("T")[0],
    breadcrumb: {
      "@id": "https://zlota-raczka.eu/#breadcrumb",
    },
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://zlota-raczka.eu/#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Strona główna",
        item: "https://zlota-raczka.eu",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Usługi",
        item: "https://zlota-raczka.eu/#uslugi",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Kontakt",
        item: "https://zlota-raczka.eu/#kontakt",
      },
    ],
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://zlota-raczka.eu/#faq",
    mainEntity: [
      {
        "@type": "Question",
        name: "Jaki jest czas dojazdu złotej rączki w Warszawie?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Standardowy czas dojazdu to 24 godziny od zgłoszenia. W przypadku pilnych awarii hydraulicznych lub elektrycznych staramy się dojechać tego samego dnia. Obsługujemy całą Warszawę i okolice w promieniu 30 km.",
        },
      },
      {
        "@type": "Question",
        name: "Czy oferujecie gwarancję na wykonane prace?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tak, na wszystkie wykonane prace udzielamy gwarancji. Okres gwarancji zależy od rodzaju usługi i używanych materiałów. Standardowa gwarancja wynosi od 6 do 24 miesięcy.",
        },
      },
      {
        "@type": "Question",
        name: "W jakich dzielnicach Warszawy działacie?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Działamy na terenie całej Warszawy oraz okolic w promieniu 30 km. Obsługujemy wszystkie dzielnice: Mokotów, Ursynów, Wilanów, Wola, Ochota, Śródmieście, Praga Północ, Praga Południe, Bielany, Bemowo, Żoliborz, Targówek, Białołęka, Rembertów, Wawer, Wesoła, Ursus, Włochy. Dojeżdżamy też do Piaseczna, Pruszkowa, Legionowa, Marek i Ząbek.",
        },
      },
      {
        "@type": "Question",
        name: "Jakie formy płatności akceptujecie?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Akceptujemy płatność gotówką, przelewem bankowym, BLIK oraz kartą płatniczą. Faktura VAT wystawiana jest na życzenie klienta.",
        },
      },
      {
        "@type": "Question",
        name: "Czy wykonujecie wycenę przed rozpoczęciem prac?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tak, zawsze wykonujemy bezpłatną wycenę przed rozpoczęciem prac. Wycena jest niezobowiązująca. Klient akceptuje koszt przed rozpoczęciem usługi - bez ukrytych kosztów i niespodzianek.",
        },
      },
      {
        "@type": "Question",
        name: "Ile kosztuje wezwanie hydraulika w Warszawie?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Cena usługi hydraulicznej zależy od rodzaju pracy. Podstawowe naprawy zaczynają się od 100-150 zł. Wycenę podajemy przed rozpoczęciem prac. Dojazd w granicach Warszawy jest bezpłatny.",
        },
      },
      {
        "@type": "Question",
        name: "Czy montujesz meble IKEA?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tak, oferujemy profesjonalny montaż mebli IKEA oraz innych producentów. Składamy szafy, łóżka, komody, biurka, kuchnie i inne meble. Cena zależy od stopnia skomplikowania mebla.",
        },
      },
      {
        "@type": "Question",
        name: "Czy pracujecie w weekendy?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tak, pracujemy w soboty w godzinach 9:00-14:00. W pilnych przypadkach awarii hydraulicznych lub elektrycznych możliwy jest przyjazd również poza standardowymi godzinami pracy.",
        },
      },
    ],
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://zlota-raczka.eu/#org",
    name: "Złota Rączka Warszawa",
    url: "https://zlota-raczka.eu",
    logo: "https://zlota-raczka.eu/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+48453633382",
      contactType: "customer service",
      areaServed: "PL",
      availableLanguage: ["Polish"],
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(plumbingServiceSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(electricalServiceSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(handymanServiceSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(renovationServiceSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
    </>
  )
}
