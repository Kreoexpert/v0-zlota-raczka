import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sklep Erbauer | Elektronarzedzia profesjonalne EXT 18V",
  description:
    "Sklep z elektronarzedziami Erbauer. System EXT 18V - jedna bateria do wszystkich narzedzi. Wiertarki, szlifierki, pilarki akumulatorowe. Profesjonalne narzedzia w najlepszych cenach z dostawa.",
  keywords: [
    "elektronarzedzia Erbauer",
    "Erbauer EXT 18V",
    "wiertarki akumulatorowe Erbauer",
    "szlifierki katowe Erbauer",
    "pilarki tarczowe Erbauer",
    "narzedzia akumulatorowe 18V",
    "sklep z narzedziami Warszawa",
    "Erbauer narzedzia",
  ],
}

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
