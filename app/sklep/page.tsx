import { createClient } from "@/lib/supabase/server"
import Image from "next/image"
import Link from "next/link"
import { Check } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ShopContent } from "@/components/shop/shop-content"
import { UnderConstructionPopup } from "@/components/shop/under-construction-popup"

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ kategoria?: string }> }) {
  const params = await searchParams
  const initialCategory = params.kategoria || null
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
        </section>

        {/* Features */}
        <section className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-10 md:py-14">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-6">
              {[
                {
                  title: "25% dluzszy czas pracy baterii",
                  desc: "w porownaniu do baterii bez technologii Keep Cool",
                },
                {
                  title: "100% dluzsza zywotnosc baterii",
                  desc: "w porownaniu do baterii bez technologii Keep Cool",
                },
                {
                  title: "ulepszona technologia bezszczotkowa",
                  desc: null,
                },
                {
                  title: "bateria kompatybilna z urzadzeniami Erbauer EXT 18 V",
                  desc: null,
                },
                {
                  title: "3 lata gwarancji dla elektronarzedzi",
                  desc: "bez koniecznosci rejestracji",
                },
              ].map((feature, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-3">
                  <div className="flex items-center justify-center w-14 h-14 rounded-full bg-foreground">
                    <Check className="w-7 h-7 text-background" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-sm md:text-base font-bold text-foreground leading-snug">
                    {feature.title}
                  </h3>
                  {feature.desc && (
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                      {feature.desc}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Photo Banner */}
        <section className="border-b border-border">
          <div className="container mx-auto px-4 py-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {[
                { src: "/images/erbauer/erbauer-drill.png", alt: "Wiertarko-wkretarka Erbauer EXT 18V w akcji", label: "wiertarki", slug: "wiertarki" },
                { src: "/images/erbauer/erbauer-sander.png", alt: "Szlifierka oscylacyjna Erbauer EXT 18V", label: "szlifierki", slug: "szlifierki" },
                { src: "/images/erbauer/erbauer-nailer.png", alt: "Gwozdziarka Erbauer EXT Brushless 18V", label: "gwozdziarki", slug: "gwozdziarki-i-zszywacze" },
                { src: "/images/erbauer/erbauer-saw.png", alt: "Pilarka tarczowa Erbauer EXT 18V", label: "pilarki", slug: "pilarki-i-ukosnice" },
              ].map((img, i) => (
                <Link key={i} href={`/sklep?kategoria=${img.slug}#produkty`} className="group relative overflow-hidden rounded-xl aspect-[3/4]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-sm md:text-base font-bold text-white tracking-wide">
                    {img.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Products */}
        <div id="produkty">
          <ShopContent categories={categories} products={products} initialCategory={initialCategory} />
        </div>
      </main>
      <Footer />
    </>
  )
}
