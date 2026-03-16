import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Oferta dla firm B2B | DAMBUD TEAM Warszawa",
  description:
    "Kompleksowa obsługa techniczna dla firm w Warszawie. Hydraulik, elektryk, fachowiec dla biur, wspólnot mieszkaniowych i zarządców nieruchomości. Faktura VAT, dedykowany opiekun, priorytetowa obsługa.",
  keywords: [
    "DAMBUD TEAM dla firm Warszawa",
    "usługi techniczne dla firm Warszawa",
    "hydraulik dla firm Warszawa",
    "elektryk dla firm Warszawa",
    "obsługa techniczna biur Warszawa",
    "konserwacja nieruchomości Warszawa",
    "DAMBUD TEAM B2B",
    "fachowiec dla firm",
  ],
  alternates: {
    canonical: "https://dambudteam.com/dla-firm",
  },
  openGraph: {
    title: "Oferta dla firm B2B | DAMBUD TEAM Warszawa",
    description:
      "Kompleksowa obsługa techniczna dla firm. Faktura VAT, priorytetowa obsługa, dedykowany opiekun. Hydraulik, elektryk, fachowiec Warszawa.",
    url: "https://dambudteam.com/dla-firm",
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
