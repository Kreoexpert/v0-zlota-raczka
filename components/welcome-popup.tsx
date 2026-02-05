"use client"

import { useState, useEffect, useRef } from "react"
import { X, Phone } from "lucide-react"

export function WelcomePopup() {
  const [isVisible, setIsVisible] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("popup_seen")
    if (alreadySeen) return

    const showTimer = setTimeout(() => {
      setIsVisible(true)
    }, 1500)

    return () => clearTimeout(showTimer)
  }, [])

  const closePopup = () => {
    setIsVisible(false)
    sessionStorage.setItem("popup_seen", "true")
    if (videoRef.current) {
      videoRef.current.pause()
    }
  }

  const goToContact = () => {
    closePopup()
    setTimeout(() => {
      document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }

  if (!isVisible) return null

  return (
    <div 
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 md:p-6"
      onClick={(e) => e.target === e.currentTarget && closePopup()}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />

      {/* Popup container */}
      <div className="relative w-full max-w-sm md:max-w-md animate-in zoom-in-95 fade-in duration-300">
        
        {/* Close button */}
        <button
          onClick={closePopup}
          className="absolute -top-12 right-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/20 hover:scale-110"
          aria-label="Zamknij popup"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Video card */}
        <div className="overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl ring-1 ring-white/10">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            preload="auto"
            controls={false}
            className="w-full h-auto object-cover"
          >
            <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/popup-animacja-zlota-raczka-tFMbxsc0XierYc6SeCh2mVrBhSQqeK.mp4" type="video/mp4" />
          </video>

          {/* CTA section */}
          <div className="p-4 md:p-5">
            <button
              onClick={goToContact}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 md:py-3.5 text-sm md:text-base font-semibold text-white transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 md:h-5 md:w-5" />
              Skontaktuj się z nami
            </button>
            
            <button
              onClick={closePopup}
              className="mt-2 w-full py-2 text-xs md:text-sm text-zinc-400 transition-colors hover:text-white"
            >
              Pomiń
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
