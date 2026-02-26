import Image from "next/image"
import { Check } from "lucide-react"
import { CategoryImageCards } from "./category-image-cards"

const features = [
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
]

export function ShopHeroBanner() {
  return (
    <section className="w-full">
      {/* Banner image */}
      <div className="relative w-full">
        <div className="relative w-full aspect-[16/5] md:aspect-[16/4] lg:aspect-[16/3.5]">
          <Image
            src="/images/erbauer-banner.png"
            alt="Erbauer - Te narzedzia maja moc! Jedna bateria, nieograniczone mozliwosci. Zbuduj swoj zestaw, tak jak chcesz!"
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
        </div>
      </div>

      {/* Features row */}
      <div className="bg-background border-b border-border">
        <div className="container mx-auto px-4 py-10 md:py-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {features.map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-4">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#3d4f5f] shrink-0">
                  <Check className="w-7 h-7 text-white" strokeWidth={3} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <p className="text-sm font-bold text-foreground leading-snug">
                    {feature.title}
                  </p>
                  {feature.desc && (
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {feature.desc}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category image cards */}
      <div className="bg-background py-8 md:py-10 border-b border-border">
        <CategoryImageCards />
      </div>
    </section>
  )
}
