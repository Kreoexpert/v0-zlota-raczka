"use client"

import { useState } from "react"
import { X } from "lucide-react"

interface GalleryItem {
  src: string
  title: string
  description: string
}

const galleryItems: GalleryItem[] = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Prysznic%20walk-in-B1Eds2g5ecXuHwRhiuT8mUz30i8V93.jpeg",
    title: "Prysznic walk-in",
    description: "Nowoczesny prysznic typu walk-in z czarną armaturą i elegancką niszą z podświetleniem LED. Ciemne płytki wielkoformatowe z delikatnym rysunkiem marmuru.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pryszn%20ic%20bezprogowy-4ckmyKGKsRsgIewWaDZFWV7NPci00j.jpeg",
    title: "Prysznic bezprogowy",
    description: "Bezprogowa kabina prysznicowa ze szklaną ścianką i deszczownicą. Podświetlana nisza na kosmetyki i odwodnienie liniowe.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Wolnostoja%CC%A8ca%20wanna-6puGiLMgn6GQiZlgP5lMQ6cXXkOP8h.jpeg",
    title: "Wolnostojąca wanna",
    description: "Elegancka wolnostojąca wanna owalna z armaturą podłogową w kolorze miedzi. Podświetlana szafka z lustrem LED i lastryko na podłodze.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Zabudowa%20stelaz%CC%87a%20WC-Ngae1SUzqNrrWakAlif8OEae9qlWiV.jpeg",
    title: "Zabudowa stelaża WC",
    description: "Nowoczesna zabudowa stelaża podtynkowego WC i bidetu. Geometryczne płytki w odcieniach błękitu i białego tworzą efektowny wzór na ścianie i podłodze.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Podwo%CC%81jna%20umywalka-R6IAqBkAOWyOYzNZwFr0vJNCv9Jtku.jpeg",
    title: "Podwójna umywalka",
    description: "Strefa umywalkowa dla dwóch osób z blatowymi umywalkami i podświetlanymi lustrami. Eleganckie marmurowe płytki i czarna armatura ścienna.",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ma%C5%82a%20%C5%82azienka-6UCTVDIP7WQcuP2lZrEV7DQB4PJ0rW.jpeg",
    title: "Mała łazienka",
    description: "Funkcjonalna mała łazienka z kabiną prysznicową, WC podwieszanym i umywalką. Ciemne płytki i podświetlane lustro optycznie powiększają wnętrze.",
  },
]

function GalleryCard({ item, onClick }: { item: GalleryItem; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <img
        src={item.src}
        alt={item.title}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <span className="text-primary text-xs font-medium tracking-wider uppercase">
          Realizacja
        </span>
        <h4 className="text-white font-semibold mt-1">{item.title}</h4>
      </div>
    </button>
  )
}

function Lightbox({
  item,
  onClose,
  onPrev,
  onNext,
}: {
  item: GalleryItem
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        aria-label="Zamknij"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Navigation arrows */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onPrev()
        }}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        aria-label="Poprzednie zdjęcie"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onNext()
        }}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        aria-label="Następne zdjęcie"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      {/* Content */}
      <div
        className="relative max-w-5xl w-full flex flex-col md:flex-row gap-6 items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative w-full md:w-2/3 aspect-[4/3] rounded-xl overflow-hidden">
          <img
            src={item.src}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Description */}
        <div className="w-full md:w-1/3 text-white">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            Realizacja
          </span>
          <h3 className="text-2xl md:text-3xl font-bold mt-2 mb-4">
            {item.title}
          </h3>
          <p className="text-white/80 leading-relaxed">{item.description}</p>
        </div>
      </div>
    </div>
  )
}

export function BathroomGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const handlePrev = () => {
    if (selectedIndex === null) return
    setSelectedIndex(selectedIndex === 0 ? galleryItems.length - 1 : selectedIndex - 1)
  }

  const handleNext = () => {
    if (selectedIndex === null) return
    setSelectedIndex(selectedIndex === galleryItems.length - 1 ? 0 : selectedIndex + 1)
  }

  return (
    <div className="mt-12 md:mt-16">
      {/* Section header */}
      <div className="text-center mb-8">
        <span className="text-primary text-sm font-medium tracking-wider uppercase">
          Galeria realizacji
        </span>
        <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-3 mb-3 text-balance">
          Nasze realizacje
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Zobacz przykłady naszych prac. Każda łazienka jest projektem dopasowanym do indywidualnych
          potrzeb klienta.
        </p>
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {galleryItems.map((item, index) => (
          <GalleryCard
            key={item.title}
            item={item}
            onClick={() => setSelectedIndex(index)}
          />
        ))}
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <Lightbox
          item={galleryItems[selectedIndex]}
          onClose={() => setSelectedIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </div>
  )
}
