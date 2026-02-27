import Image from "next/image"
import { Check } from "lucide-react"

const features = [
  {
    title: "25% dłuższy czas pracy baterii",
    desc: "w porównaniu do baterii bez technologii Keep Cool",
  },
  {
    title: "100% dłuższa żywotność baterii",
    desc: "w porównaniu do baterii bez technologii Keep Cool",
  },
  {
    title: "ulepszona technologia bezszczotkowa",
    desc: null,
  },
  {
    title: "bateria kompatybilna z urządzeniami Erbauer EXT 18 V",
    desc: null,
  },
  {
    title: "3 lata gwarancji dla elektronarzędzi",
    desc: "bez konieczności rejestracji",
  },
]

export function ShopHeroBanner() {
  return (
    <section className="w-full">
      {/* Banner image */}
      <div className="relative w-full bg-[#0a1628]">
        {/* Mobile: contain the full image so nothing is cropped */}
        <div className="block md:hidden relative w-full">
          <Image
            src="/images/erbauer-banner.png"
            alt="Erbauer - Te narzędzia mają moc! Jedna bateria, nieograniczone możliwości. Zbuduj swój zestaw, tak jak chcesz!"
            width={1920}
            height={600}
            className="w-full h-auto"
            priority
            sizes="100vw"
          />
        </div>
        {/* Desktop: fixed aspect ratio with cover */}
        <div className="hidden md:block relative w-full aspect-[16/4] lg:aspect-[16/3.5]">
          <Image
            src="/images/erbauer-banner.png"
            alt="Erbauer - Te narzędzia mają moc! Jedna bateria, nieograniczone możliwości. Zbuduj swój zestaw, tak jak chcesz!"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
      </div>

      {/* Features row */}
      <div className="bg-background border-b border-border">
        <div className="container mx-auto px-4 py-6 md:py-12">
          {/* Mobile: horizontal scroll strip */}
          <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory md:hidden -mx-4 px-4 scrollbar-thin">
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3 min-w-[260px] snap-start bg-secondary/50 rounded-lg p-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#3d4f5f] shrink-0">
                  <Check className="w-5 h-5 text-white" strokeWidth={3} />
                </div>
                <p className="text-xs font-bold text-foreground leading-snug">
                  {feature.title}
                </p>
              </div>
            ))}
          </div>
          {/* Desktop: grid */}
          <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-5 gap-6">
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

    </section>
  )
}
