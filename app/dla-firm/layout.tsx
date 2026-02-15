import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Oferta dla firm B2B | Złota Rączka Warszawa",
  description:
    "Kompleksowa obsługa techniczna dla firm w Warszawie. Hydraulik, elektryk, złota rączka dla biur, wspólnot mieszkaniowych i zarządców nieruchomości. Faktura VAT, dedykowany opiekun, priorytetowa obsługa.",
  keywords: [
    "złota rączka dla firm Warszawa",
    "usługi techniczne dla firm Warszawa",
    "hydraulik dla firm Warszawa",
    "elektryk dla firm Warszawa",
    "obsługa techniczna biur Warszawa",
    "konserwacja nieruchomości Warszawa",
    "złota rączka B2B",
    "fachowiec dla firm",
  ],
  alternates: {
    canonical: "https://zlota-raczka.eu/dla-firm",
  },
  openGraph: {
    title: "Oferta dla firm B2B | Złota Rączka Warszawa",
    description:
      "Kompleksowa obsługa techniczna dla firm. Faktura VAT, priorytetowa obsługa, dedykowany opiekun. Hydraulik, elektryk, złota rączka Warszawa.",
    url: "https://zlota-raczka.eu/dla-firm",
    type: "website",
  },
}

export default function DlaFirmLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
