import Image from "next/image"

export function SawBanner() {
  return (
    <div className="rounded-xl overflow-hidden mb-6" style={{ backgroundColor: "#3a2f2a" }}>
      <div className="px-6 md:px-10 pt-8 pb-4">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">pilarki i ukosnice</h2>
        <p className="text-sm md:text-base text-white/80 leading-relaxed max-w-2xl">
          Precyzyjne ciecie w kazdych warunkach. Pilarki tarczowe Erbauer EXT 18V zapewniaja czyste,
          proste ciecia w drewnie, plytach i listwach. Ukosnice z regulowanym katem gwarantuja
          idealnie dopasowane elementy. Bezszczotkowe silniki, prowadnica laserowa i system
          odciagu pylu to standard w kazdym modelu.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-3 px-6 md:px-10 pb-8 pt-4">
        {[
          { src: "/images/erbauer/saw-circular.png", alt: "Pilarka tarczowa Erbauer EXT 18V", label: "pilarka tarczowa" },
          { src: "/images/erbauer/saw-action.png", alt: "Pilarka tarczowa Erbauer w akcji", label: "ciecie plyt" },
          { src: "/images/erbauer/saw-miter.png", alt: "Ukosnica Erbauer EXT na budowie", label: "ukosnica" },
        ].map((img, i) => (
          <div key={i} className="group relative overflow-hidden rounded-lg aspect-square">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              sizes="(max-width: 768px) 33vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 text-xs md:text-sm font-bold text-white">
              {img.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
