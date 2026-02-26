import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CompareContent } from "@/components/shop/compare-content"

export const metadata: Metadata = {
  title: "Porownaj produkty | Sklep z elektronarzedziami",
  description: "Porownaj specyfikacje techniczne elektronarzedzi obok siebie",
}

export default function ComparePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 md:pt-24">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
            Porownaj produkty
          </h1>
          <CompareContent />
        </div>
      </main>
      <Footer />
    </>
  )
}
