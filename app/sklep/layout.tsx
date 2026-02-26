import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sklep z elektronarzedziami | DeWalt, Makita, Bosch, Milwaukee",
  description:
    "Sklep z profesjonalnymi elektronarzedziami DeWalt, Makita, Bosch, Milwaukee. Wiertarki, szlifierki, pilarki akumulatorowe. Najlepsze ceny z dostawa.",
  keywords: [
    "elektronarzedzia DeWalt",
    "elektronarzedzia Makita",
    "elektronarzedzia Bosch",
    "elektronarzedzia Milwaukee",
    "wiertarki akumulatorowe",
    "szlifierki katowe",
    "pilarki tarczowe",
    "sklep z narzedziami Warszawa",
  ],
}

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
