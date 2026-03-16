import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Zarezerwuj termin | DAMBUD TEAM Warszawa",
  description:
    "Zarezerwuj wygodny termin wizyty fachowca online. Hydraulik, elektryk, DAMBUD TEAM Warszawa. Wybierz dzień i godzinę - potwierdzimy telefonicznie. Szybka realizacja.",
  keywords: [
    "rezerwacja terminu hydraulik Warszawa",
    "umów wizytę fachowca Warszawa",
    "zarezerwuj hydraulika Warszawa",
    "termin elektryk Warszawa",
    "DAMBUD TEAM rezerwacja online",
    "umów naprawę Warszawa",
  ],
  alternates: {
    canonical: "https://dambudteam.com/terminy",
  },
  openGraph: {
    title: "Zarezerwuj termin | DAMBUD TEAM Warszawa",
    description:
      "Zarezerwuj wygodny termin wizyty fachowca online. Hydraulik, elektryk, DAMBUD TEAM Warszawa.",
    url: "https://dambudteam.com/terminy",
    type: "website",
  },
}

export default function TerminyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
