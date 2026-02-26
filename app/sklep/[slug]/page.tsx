import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductDetail } from "@/components/shop/product-detail"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data: product } = await supabase
    .from("shop_products")
    .select("name, description, brand, model")
    .eq("slug", slug)
    .single()

  if (!product) return { title: "Produkt nie znaleziony" }

  return {
    title: `${product.name} | Sklep z elektronarzedziami`,
    description: product.description || `${product.brand} ${product.model} - kup w sklepie Zlota Raczka`,
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: product } = await supabase
    .from("shop_products")
    .select("*, category:shop_categories(name, slug)")
    .eq("slug", slug)
    .single()

  if (!product) notFound()

  // Get related products from the same category
  const { data: related } = await supabase
    .from("shop_products")
    .select("*, category:shop_categories(name, slug)")
    .eq("category_id", product.category_id)
    .neq("id", product.id)
    .limit(4)

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 md:pt-24">
        <ProductDetail product={product} relatedProducts={related || []} />
      </main>
      <Footer />
    </>
  )
}
