import { createClient } from "@/lib/supabase/server"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ShopContent } from "@/components/shop/shop-content"
import { UnderConstructionPopup } from "@/components/shop/under-construction-popup"
import { ShopHeroBanner } from "@/components/shop/shop-hero-banner"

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
        <ShopHeroBanner />

        {/* Products */}
        <ShopContent categories={categories} products={products} />
      </main>
      <Footer />
    </>
  )
}
