import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Kalkulator kosztów usług | DAMBUD TEAM Warszawa",
  description:
    "Oblicz koszt usług hydraulicznych, elektrycznych i remontowych w Warszawie. Kalkulator cen online - hydraulik, elektryk, montaż mebli, malowanie. Dokładna wycena przed rozpoczęciem prac.",
  keywords: [
    "kalkulator kosztów hydraulik Warszawa",
    "ile kosztuje hydraulik Warszawa",
    "cena elektryk Warszawa",
    "kalkulator remontu Warszawa",
    "wycena usług technicznych Warszawa",
    "ile kosztuje montaż mebli Warszawa",
    "cennik DAMBUD TEAM Warszawa",
    "kalkulator usług remontowych",
  ],
  alternates: {
    canonical: "https://dambudteam.com/kalkulator",
  },
  openGraph: {
    title: "Kalkulator kosztów usług | DAMBUD TEAM Warszawa",
    description:
      "Oblicz koszt usług hydraulicznych, elektrycznych i remontowych online. Przejrzyste ceny bez ukrytych kosztów.",
    url: "https://dambudteam.com/kalkulator",
    type: "website",
  },
}

export default function KalkulatorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
