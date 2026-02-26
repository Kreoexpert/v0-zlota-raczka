import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CheckoutReturn } from "@/components/shop/checkout-return"

export const metadata: Metadata = {
  title: "Status platnosci | Sklep Erbauer",
  description: "Potwierdzenie platnosci za zamowienie",
}

export default async function CheckoutReturnPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>
}) {
  const { session_id } = await searchParams

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 md:pt-24">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <CheckoutReturn sessionId={session_id} />
        </div>
      </main>
      <Footer />
    </>
  )
}
