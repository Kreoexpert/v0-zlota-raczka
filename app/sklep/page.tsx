import { createClient } from "@/lib/supabase/server"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ShopContent } from "@/components/shop/shop-content"
import { UnderConstructionPopup } from "@/components/shop/under-construction-popup"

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
      <UnderConstructionPopup />
      <main className="min-h-screen pt-20 md:pt-24">
        {/* Hero */}
        <section className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-12 md:py-16">
            <div className="flex flex-col items-center text-center gap-6">
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">
                Sklep z elektronarzedziami
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                Profesjonalne elektronarzedzia
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
                Wiertarki, szlifierki, pilarki i wiele wiecej od najlepszych producentow.
                Narzedzia akumulatorowe i przewodowe w najlepszych cenach.
              </p>

              {/* Brand logos */}
              <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mt-4 pt-6 border-t border-border w-full max-w-3xl">
                <Image
                  src="/images/brands/dewalt-logo.png"
                  alt="DeWalt"
                  width={140}
                  height={50}
                  className="h-10 md:h-12 w-auto object-contain"
                  style={{ width: "auto" }}
                />
                <Image
                  src="/images/brands/makita-logo.png"
                  alt="Makita"
                  width={140}
                  height={50}
                  className="h-10 md:h-12 w-auto object-contain"
                  style={{ width: "auto" }}
                />
                <Image
                  src="/images/brands/bosch-logo.png"
                  alt="Bosch"
                  width={140}
                  height={50}
                  className="h-10 md:h-12 w-auto object-contain"
                  style={{ width: "auto" }}
                />
                <Image
                  src="/images/brands/milwaukee-logo.png"
                  alt="Milwaukee"
                  width={140}
                  height={50}
                  className="h-10 md:h-12 w-auto object-contain"
                  style={{ width: "auto" }}
                />
              </div>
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
