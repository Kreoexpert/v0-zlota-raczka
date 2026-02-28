"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { ArrowLeftRight } from "lucide-react"

interface BeforeAfterItem {
  before: string
  after: string
  label: string
}

interface BeforeAfterItemWithDesc extends BeforeAfterItem {
  description: string
}

const projects: BeforeAfterItemWithDesc[] = [
  {
    before:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8241-Zn1FhDdfxFkqWWQCzWSJNx7nMmraLH.jpeg",
    after:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6EE67D3D-2774-4779-B13B-C190DA103519-xU05TUDIG8uOZsGqby8wu7MQKQF6Al.png",
    label: "Kompleksowy remont łazienki",
    description:
      "Likwidacja grzejnika c.o., montaż ogrzewania podłogowego elektrycznego, wymiana WC i kompletna modernizacja łazienki.",
  },
  {
    before: "/images/bathroom-before-3.png",
    after: "/images/bathroom-after-3.png",
    label: "Remont łazienki z pralką",
    description:
      "Wymiana kabiny prysznicowej na walk-in, montaż WC podtynkowego, nowa zabudowa pralki, nowoczesne płytki wielkoformatowe i czarna armatura.",
  },
]

function BeforeAfterSlider({ before, after, label, description }: BeforeAfterItemWithDesc) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const updatePosition = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = clientX - rect.left
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
      setSliderPosition(percentage)
    },
    []
  )

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      setIsDragging(true)
      updatePosition(e.clientX)
    },
    [updatePosition]
  )

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      setIsDragging(true)
      updatePosition(e.touches[0].clientX)
    },
    [updatePosition]
  )

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return
      updatePosition(e.clientX)
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return
      updatePosition(e.touches[0].clientX)
    }

    const handleEnd = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("mouseup", handleEnd)
      window.addEventListener("touchmove", handleTouchMove)
      window.addEventListener("touchend", handleEnd)
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseup", handleEnd)
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("touchend", handleEnd)
    }
  }, [isDragging, updatePosition])

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        className="relative w-full aspect-[3/4] sm:aspect-[4/5] md:aspect-[3/4] rounded-xl overflow-hidden cursor-col-resize select-none border border-border"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        role="slider"
        aria-label={`Porównanie przed i po: ${label}`}
        aria-valuenow={Math.round(sliderPosition)}
        aria-valuemin={0}
        aria-valuemax={100}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            setSliderPosition((prev) => Math.max(0, prev - 2))
          } else if (e.key === "ArrowRight") {
            setSliderPosition((prev) => Math.min(100, prev + 2))
          }
        }}
      >
        {/* After image (full background) */}
        <div className="absolute inset-0">
          <img
            src={after}
            alt={`Po remoncie: ${label}`}
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Before image (clipped) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={before}
            alt={`Przed remontem: ${label}`}
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1.5 rounded-lg bg-background/80 backdrop-blur-sm text-foreground text-xs font-semibold uppercase tracking-wider border border-border/50">
            Przed
          </span>
        </div>
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1.5 rounded-lg bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-semibold uppercase tracking-wider">
            Po
          </span>
        </div>

        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 z-20 w-0.5 bg-primary"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
        >
          {/* Slider handle */}
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30 transition-transform duration-150 ${
              isDragging ? "scale-110" : "hover:scale-105"
            }`}
          >
            <ArrowLeftRight className="w-5 h-5 text-primary-foreground" />
          </div>
        </div>

        {/* Hint overlay (fades after interaction) */}
        {!isDragging && sliderPosition === 50 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 animate-pulse">
            <span className="px-3 py-1.5 rounded-lg bg-background/70 backdrop-blur-sm text-foreground text-xs font-medium border border-border/50">
              Przeciągnij suwak
            </span>
          </div>
        )}
      </div>

      {/* Project label + description */}
      <div className="text-center space-y-1">
        <p className="text-sm font-semibold text-foreground">
          {label}
        </p>
        <p className="text-xs text-muted-foreground max-w-md mx-auto">
          {description}
        </p>
      </div>
    </div>
  )
}

export function BathroomBeforeAfter() {
  return (
    <div className="mt-12 md:mt-16">
      {/* Section subheader */}
      <div className="text-center mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 text-balance">
          Zobacz efekty naszej pracy
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Przeciągnij suwak, żeby zobaczyć jak wygląda łazienka przed i po naszym remoncie.
          Każdy projekt realizujemy z dbałością o każdy szczegół.
        </p>
      </div>

      {/* Before/After Sliders - side by side */}
      <div className="grid md:grid-cols-2 gap-8 items-start">
        {projects.map((project) => (
          <div key={project.label} className="max-w-lg mx-auto md:max-w-none w-full">
            <BeforeAfterSlider {...project} />
          </div>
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
    </div>
  )
}
