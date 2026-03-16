"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"

interface GalleryItem {
  image: string
  title: string
  description: string
}

const galleryItems: GalleryItem[] = [
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-BWn2azyQVt0HjqVkiHNb2J6YUhU74n.png",
    title: "Łazienka grafitowa z pralką",
    description: "Ciemna grafitowa łazienka z zabudową pralki, prysznicem walk-in i podświetlanymi wnękami",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-u6jRERTTlVLMlpijFCl13rQgTJXBt6.png",
    title: "Prysznic walk-in",
    description: "Elegancki prysznic walk-in z ciemnym kamieniem i podświetlaną wnęką na kosmetyki",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-kdvQ2Q6KLj649HQxac1Z9myvyqeNDq.png",
    title: "Łazienka jasna z wanną",
    description: "Jasna łazienka z wanną, drewnianymi elementami i podświetlanym lustrem LED",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-PVA8SQ1jApjIljup47WHavwvbrXLvX.png",
    title: "Nowoczesny przedpokój",
    description: "Elegancki przedpokój z drewnianymi elementami, białymi szafkami i funkcjonalną ławką",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-0AVr9HWV4ILBSg2S1qj1JrJGCK2Zwo.png",
    title: "Łazienka z okrągłym lustrem",
    description: "Nowoczesna łazienka z podświetlanym okrągłym lustrem, prysznicem walk-in i drewnianymi akcentami",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-ilKcEcARCmWzOHFGnryvdIYRqKJlJO.png",
    title: "Ciemna industrialna łazienka",
    description: "Minimalistyczna ciemna łazienka z dużym prysznicem walk-in i industrialnym oświetleniem",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-D18j6LdQA8E1sIkPCXDtosDfSQN9le.png",
    title: "Luksusowa łazienka z wanną",
    description: "Ekskluzywna łazienka z wolnostojącą wanną, podwójnymi umywalkami i podświetlanym lustrem",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8-VcUSdco7CGxXtcV30DTLnetdEVcVBz.png",
    title: "Elegancka łazienka ze złotą armaturą",
    description: "Luksusowa łazienka z beżowymi płytkami, złotą armaturą i szklanymi lampami",
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9-LoIOpjOeRKbhRAAh6Vf7eGpUw2LoZl.png",
    title: "Marmurowa łazienka czarno-biała",
    description: "Luksusowa łazienka z czarnym i białym marmurem, wolnostojącą wanną i podwójnymi umywalkami",
  },
]

function GalleryLightbox({ 
  isOpen, 
  onClose, 
  image, 
  title, 
  description 
}: { 
  isOpen: boolean
  onClose: () => void
  image: string
  title: string
  description: string
}) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }
    
    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
    }
    
    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = ""
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div 
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      {/* Close button - always on top, fixed in corner */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
        className="fixed top-5 right-5 z-[301] flex items-center justify-center w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 transition-colors focus:outline-none"
        aria-label="Zamknij"
      >
        <X className="w-5 h-5 text-white" />
      </button>
      
      <div 
        className="relative w-full max-w-3xl mx-auto px-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image}
          alt={title}
          className="w-full rounded-lg object-contain"
          style={{ maxHeight: "calc(100vh - 120px)" }}
        />
        <div className="absolute bottom-0 left-4 right-4 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
          <h3 className="text-xl font-semibold text-white mb-1">{title}</h3>
          <p className="text-white/80 text-sm">{description}</p>
        </div>
      </div>
    </div>
  )
}

function GalleryCard({ item, onClick }: { item: GalleryItem; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer border border-border"
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      
      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <span className="text-primary text-xs font-medium tracking-wider uppercase">
            Realizacja
          </span>
          <h4 className="text-white font-semibold mt-1">{item.title}</h4>
          <p className="text-white/70 text-sm mt-1 line-clamp-2">{item.description}</p>
        </div>
      </div>
    </div>
  )
}

export function BathroomBeforeAfter() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)

  const openLightbox = (item: GalleryItem) => {
    setSelectedItem(item)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    setSelectedItem(null)
  }

  return (
    <div className="mt-12 md:mt-16">
      {/* Section header */}
      <div className="text-center mb-8">
        <span className="text-primary text-sm font-medium tracking-wider uppercase">
          Galeria realizacji
        </span>
        <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-2 mb-3 text-balance">
          Nasze realizacje
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Zobacz przykłady naszych prac. Każda łazienka jest projektem dopasowanym do indywidualnych potrzeb klienta.
        </p>
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {galleryItems.map((item) => (
          <GalleryCard 
            key={item.title} 
            item={item} 
            onClick={() => openLightbox(item)} 
          />
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 max-w-3xl mx-auto">
        <div className="text-center p-4 rounded-xl bg-primary/5 border border-primary/20">
          <div className="text-2xl md:text-3xl font-bold text-primary">50+</div>
          <div className="text-xs md:text-sm text-muted-foreground mt-1">
            Zrealizowanych projektów
          </div>
        </div>
        <div className="text-center p-4 rounded-xl bg-primary/5 border border-primary/20">
          <div className="text-2xl md:text-3xl font-bold text-primary">100%</div>
          <div className="text-xs md:text-sm text-muted-foreground mt-1">
            Zadowolonych klientów
          </div>
        </div>
        <div className="text-center p-4 rounded-xl bg-primary/5 border border-primary/20">
          <div className="text-2xl md:text-3xl font-bold text-primary">5-14 dni</div>
          <div className="text-xs md:text-sm text-muted-foreground mt-1">
            Czas realizacji
          </div>
        </div>
        <div className="text-center p-4 rounded-xl bg-primary/5 border border-primary/20">
          <div className="text-2xl md:text-3xl font-bold text-primary">m2</div>
          <div className="text-xs md:text-sm text-muted-foreground mt-1">
            Zależy od powierzchni
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedItem && (
        <GalleryLightbox
          isOpen={lightboxOpen}
          onClose={closeLightbox}
          image={selectedItem.image}
          title={selectedItem.title}
          description={selectedItem.description}
        />
      )}
    </div>
  )
}
