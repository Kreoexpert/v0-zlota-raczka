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
        {/* Hero Banner */}
        <section className="border-b border-border">
          <div className="container mx-auto px-4 pt-4">
            <div className="relative w-full overflow-hidden rounded-xl">
              <Image
                src="/images/brands/erbauer-banner.png"
                alt="Erbauer - Te narzedzia maja moc! Jedna bateria, nieograniczone mozliwosci."
                width={1400}
                height={300}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </div>

          {/* Brand logos */}
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
              <Image
                src="/images/brands/dewalt-logo.png"
                alt="DeWalt"
                width={140}
                height={50}
                className="h-8 md:h-11 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                style={{ width: "auto" }}
              />
              <Image
                src="/images/brands/makita-logo.png"
                alt="Makita"
                width={140}
                height={50}
                className="h-8 md:h-11 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                style={{ width: "auto" }}
              />
              <Image
                src="/images/brands/bosch-logo.png"
                alt="Bosch"
                width={140}
                height={50}
                className="h-8 md:h-11 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                style={{ width: "auto" }}
              />
              <Image
                src="/images/brands/milwaukee-logo.png"
                alt="Milwaukee"
                width={140}
                height={50}
                className="h-8 md:h-11 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                style={{ width: "auto" }}
              />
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
