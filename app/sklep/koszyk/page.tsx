import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CartContent } from "@/components/shop/cart-content"

export const metadata: Metadata = {
  title: "Koszyk | Sklep z elektronarzedziami",
  description: "Twoj koszyk zakupowy - profesjonalne elektronarzedzia",
}

export default function CartPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 md:pt-24">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Koszyk</h1>
          <CartContent />
        </div>
      </main>
      <Footer />
    </>
  )
}
