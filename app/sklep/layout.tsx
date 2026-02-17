import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sklep Worcraft | Elektronarzedzia profesjonalne",
  description:
    "Sklep z elektronarzedziami Worcraft. Wiertarki, szlifierki, pilarki akumulatorowe 20V. Profesjonalne narzedzia w najlepszych cenach z dostawa.",
  keywords: [
    "elektronarzedzia Worcraft",
    "wiertarki akumulatorowe",
    "szlifierki katowe",
    "pilarki tarczowe",
    "narzedzia 20V",
    "sklep z narzedziami Warszawa",
  ],
}

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
