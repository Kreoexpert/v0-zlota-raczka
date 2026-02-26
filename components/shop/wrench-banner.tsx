import Image from "next/image"

export function WrenchBanner() {
  return (
    <div className="rounded-xl overflow-hidden mb-8" style={{ backgroundColor: "#1a2632" }}>
      <div className="px-6 md:px-10 pt-8 pb-2">
        <h2 className="text-2xl md:text-3xl font-bold text-white">
          zakretarki
        </h2>
        <p className="text-sm md:text-base text-white/80 mt-3 max-w-2xl leading-relaxed">
          Zakretarki udarowe Erbauer EXT z bezszczotkowym silnikiem dostarczaja ekstremalny moment obrotowy
          tam, gdzie zwykle narzedzia nie daja rady. Konstrukcje stalowe, montaz scaffoldingu czy serwis
          samochodowy -- jedna bateria 18 V i pelna kontrola nad kazda sruba.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-3 md:gap-5 p-4 md:p-6">
        {[
          { src: "/images/erbauer/wrench-steel.png", alt: "Zakretarka udarowa Erbauer EXT przy konstrukcji stalowej", label: "konstrukcje stalowe" },
          { src: "/images/erbauer/wrench-wood.png", alt: "Zakretarka udarowa Erbauer EXT wkrecajaca w drewno", label: "prace montazowe" },
          { src: "/images/erbauer/wrench-auto.png", alt: "Zakretarka udarowa Erbauer EXT przy serwisie samochodowym", label: "serwis samochodowy" },
        ].map((item, i) => (
          <div key={i} className="group relative overflow-hidden rounded-lg aspect-square">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              sizes="(max-width: 768px) 33vw, 25vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent h-1/3" />
            <span className="absolute bottom-3 left-3 text-xs md:text-sm font-bold text-white">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
