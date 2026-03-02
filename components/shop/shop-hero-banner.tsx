"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { Check, ChevronLeft, ChevronRight } from "lucide-react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { cn } from "@/lib/utils"

const slides = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/M%C5%82ot%20udarowy%20Erbauer%20G2%20SDS%20Plus-qiQ3B5QMsz1kQtcNPZOAi2ZBm0O7EF.png",
    alt: "Erbauer - Jedna bateria, nieograniczone mozliwosci. Piorunujaca moc wiercenia - Mlot udarowy Erbauer G2 SDS Plus",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Wkre%CC%A8tarka%20Erbauer%20G2-QoyKQPPuYPsNIqmKwG9lCzOu3VycXy.png",
    alt: "Erbauer - Jedna bateria, nieograniczone mozliwosci. Niezwykla moc wkrecania - Wkretarka Erbauer G2",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Akumulatory%20Erbauer-OBfth1XM7sropAmfy1Qs0T44kFQ9gI.png",
    alt: "Erbauer - Jedna bateria, nieograniczone mozliwosci. Dlugotrwala trwalosc - Akumulatory Erbauer",
  },
]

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
  const [selectedIndex, setSelectedIndex] = useState(0)

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      duration: 30,
    },
    [
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  )

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index)
    },
    [emblaApi]
  )

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext()
  }, [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)
    return () => {
      emblaApi.off("select", onSelect)
      emblaApi.off("reInit", onSelect)
    }
  }, [emblaApi, onSelect])

  return (
    <section className="w-full">
      {/* Banner slider */}
      <div className="relative w-full bg-[#0a1628] group">
        {/* Embla viewport */}
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {slides.map((slide, index) => (
              <div key={index} className="min-w-0 shrink-0 grow-0 basis-full">
                {/* Mobile: contain the full image so nothing is cropped */}
                <div className="block md:hidden relative w-full">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    width={1920}
                    height={580}
                    className="w-full h-auto"
                    style={{ width: "100%", height: "auto" }}
                    priority={index === 0}
                    sizes="100vw"
                  />
                </div>
                {/* Desktop: fixed aspect ratio with cover */}
                <div className="hidden md:block relative w-full aspect-[16/7] lg:aspect-[16/6]">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    className="object-cover object-center"
                    priority={index === 0}
                    sizes="100vw"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={scrollPrev}
          className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-full bg-black/40 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/60"
          aria-label="Poprzedni slajd"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>
        <button
          onClick={scrollNext}
          className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-full bg-black/40 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/60"
          aria-label="Nastepny slajd"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Dots indicator */}
        <div className="absolute bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={cn(
                "h-2.5 rounded-full transition-all duration-300",
                selectedIndex === index
                  ? "w-8 bg-white"
                  : "w-2.5 bg-white/50 hover:bg-white/75"
              )}
              aria-label={`Przejdz do slajdu ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Features row */}
      <div className="bg-background border-b border-border">
        <div className="container mx-auto px-4 py-6 md:py-12">
          {/* Mobile: horizontal scroll strip */}
          <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory md:hidden -mx-4 px-4 scrollbar-thin">
            {features.map((feature, i) => (
              <div
                key={i}
                className="flex items-center gap-3 min-w-[260px] snap-start bg-secondary/50 rounded-lg p-3"
              >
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
              <div
                key={i}
                className="flex flex-col items-center text-center gap-4"
              >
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
