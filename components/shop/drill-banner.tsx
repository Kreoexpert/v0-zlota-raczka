import Image from "next/image"

export function DrillBanner() {
  return (
    <div className="rounded-xl overflow-hidden mb-8" style={{ backgroundColor: "#2c3e50" }}>
      <div className="px-6 md:px-10 pt-8 pb-2">
        <h2 className="text-2xl md:text-3xl font-bold text-white">
          wiertarki
        </h2>
        <p className="text-sm md:text-base text-white/80 mt-3 max-w-2xl leading-relaxed">
          Bezszczotkowe silniki EXT zapewniaja wieksza moc, dluzszy czas pracy i zywotnosc narzedzia.
          Od precyzyjnego wkrecania po kucie w betonie -- znajdz wiertarke dopasowana do kazdego zadania.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-3 md:gap-5 p-4 md:p-6">
        {[
          { src: "/images/erbauer/drill-hammer.png", alt: "Mlotowiertarka Erbauer EXT 18V SDS-Plus w akcji", label: "mlotowiertarki" },
          { src: "/images/erbauer/drill-combi.png", alt: "Wiertarko-wkretarka udarowa Erbauer EXT 18V", label: "wiertarko-wkretarki" },
          { src: "/images/erbauer/drill-driver.png", alt: "Wkretarka Erbauer EXT 18V kompaktowa", label: "wkretarki" },
        ].map((drill, i) => (
          <div key={i} className="group relative overflow-hidden rounded-lg aspect-square">
            <Image
              src={drill.src}
              alt={drill.alt}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              sizes="(max-width: 768px) 33vw, 25vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent h-1/3" />
            <span className="absolute bottom-3 left-3 text-xs md:text-sm font-bold text-white">
              {drill.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
