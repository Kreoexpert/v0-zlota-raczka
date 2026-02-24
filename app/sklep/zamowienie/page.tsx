import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { OrderForm } from "@/components/shop/order-form"

export const metadata: Metadata = {
  title: "Zamówienie | Sklep Worcraft",
  description: "Formularz zamówienia - podaj dane dostawy i zapłać",
}

export default function OrderPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 md:pt-24">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Zamówienie</h1>
          <OrderForm />
        </div>
      </main>
      <Footer />
    </>
  )
}
