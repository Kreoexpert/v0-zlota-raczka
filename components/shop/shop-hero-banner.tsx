import Image from "next/image"
import { Check } from "lucide-react"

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
        <div className="relative w-full aspect-[1400/350] md:aspect-[1400/300] lg:aspect-[1400/260]">
          <Image
            src="/images/erbauer-banner.png"
            alt="Erbauer - Te narzedzia maja moc! Jedna bateria, nieograniczone mozliwosci. Zbuduj swoj zestaw, tak jak chcesz!"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
      </div>

      {/* Features row */}
      <div className="bg-background border-b border-border">
        <div className="container mx-auto px-4 py-8 md:py-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5 lg:gap-8">
            {features.map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#3d4f5f]">
                  <Check className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col gap-1">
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
    </section>
  )
}
