import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Zarezerwuj termin | Złota Rączka Warszawa",
  description:
    "Zarezerwuj wygodny termin wizyty fachowca online. Hydraulik, elektryk, złota rączka Warszawa. Wybierz dzień i godzinę - potwierdzimy telefonicznie. Szybka realizacja.",
  keywords: [
    "rezerwacja terminu hydraulik Warszawa",
    "umów wizytę fachowca Warszawa",
    "zarezerwuj hydraulika Warszawa",
    "termin elektryk Warszawa",
    "złota rączka rezerwacja online",
    "umów naprawę Warszawa",
  ],
  alternates: {
    canonical: "https://zlota-raczka.eu/terminy",
  },
  openGraph: {
    title: "Zarezerwuj termin | Złota Rączka Warszawa",
    description:
      "Zarezerwuj wygodny termin wizyty fachowca online. Hydraulik, elektryk, złota rączka Warszawa.",
    url: "https://zlota-raczka.eu/terminy",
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
