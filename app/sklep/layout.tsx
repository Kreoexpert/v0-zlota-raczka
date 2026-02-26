import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sklep Erbauer | Elektronarzędzia profesjonalne EXT 18V",
  description:
    "Sklep z elektronarzędziami Erbauer. System EXT 18V - jedna bateria do wszystkich narzędzi. Wiertarki, szlifierki, pilarki akumulatorowe. Profesjonalne narzędzia w najlepszych cenach z dostawą.",
  keywords: [
    "elektronarzędzia Erbauer",
    "Erbauer EXT 18V",
    "wiertarki akumulatorowe Erbauer",
    "szlifierki kątowe Erbauer",
    "pilarki tarczowe Erbauer",
    "narzędzia akumulatorowe 18V",
    "sklep z narzędziami Warszawa",
    "Erbauer narzędzia",
  ],
}

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
