import Image from "next/image"
import Link from "next/link"

export function ShopHeroBanner() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Main Banner with Image */}
      <div className="relative w-full">
        <div className="relative w-full aspect-[1400/350] md:aspect-[1400/300] lg:aspect-[1400/280]">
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

      {/* Info Strip below banner */}
      <div className="bg-[#1a1a1a] border-t border-[#c8102e]/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            <InfoItem
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              }
              title="System EXT 18V"
              desc="Jedna bateria do wszystkich narzedzi"
            />
            <InfoItem
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              }
              title="3 lata gwarancji"
              desc="Na wszystkie elektronarzedzia"
            />
            <InfoItem
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <rect x="1" y="3" width="15" height="13" rx="2" ry="2" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              }
              title="Darmowa dostawa"
              desc="Przy zamowieniach od 500 zl"
            />
            <InfoItem
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <polyline points="20 12 20 22 4 22 4 12" />
                  <rect x="2" y="7" width="20" height="5" />
                  <line x1="12" y1="22" x2="12" y2="7" />
                  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                </svg>
              }
              title="Zestawy promocyjne"
              desc="Skompletuj swoj warsztat taniej"
              isLast
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoItem({
  icon,
  title,
  desc,
  isLast = false,
}: {
  icon: React.ReactNode
  title: string
  desc: string
  isLast?: boolean
}) {
  return (
    <div
      className={`flex items-center gap-3 py-4 px-4 ${
        !isLast ? "border-b sm:border-b lg:border-b-0 lg:border-r border-[#333]" : ""
      }`}
    >
      <div className="shrink-0 text-[#c8102e]">{icon}</div>
      <div>
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
    </div>
  )
}
