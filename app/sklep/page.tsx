import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ShopContent } from "@/components/shop/shop-content"

export default async function ShopPage() {
  const supabase = await createClient()

  const [categoriesResult, productsResult] = await Promise.all([
    supabase
      .from("shop_categories")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase
      .from("shop_products")
      .select("*, category:shop_categories(name, slug)")
      .order("created_at", { ascending: false }),
  ])

  const categories = categoriesResult.data || []
  const products = productsResult.data || []

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 md:pt-24">
        {/* Hero */}
        <section className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-12 md:py-16">
            <div className="max-w-2xl">
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">
                Sklep z elektronarzedziami
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 text-balance">
                Elektronarzedzia Worcraft
              </h1>
              <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
                Profesjonalne narzedzia akumulatorowe i przewodowe. Wiertarki, szlifierki,
                pilarki i wiele wiecej. Seria ONE FOR ALL 20V - jeden akumulator do wszystkich narzedzi.
              </p>
            </div>
          </div>
        </section>

        {/* Products */}
        <ShopContent categories={categories} products={products} />
      </main>
      <Footer />
    </>
  )
}
