import Image from "next/image"

export function GrinderBanner() {
  return (
    <div className="rounded-xl overflow-hidden mb-6" style={{ backgroundColor: "#2d2d2d" }}>
      <div className="px-6 md:px-10 pt-8 pb-4">
        <h2 className="text-2xl md:text-3xl font-bold text-white">szlifierki</h2>
        <p className="text-sm md:text-base text-white/75 mt-3 max-w-2xl leading-relaxed">
          Szlifuj, tnij i poleruj z pelna swoboda ruchu. Bezszczotkowe szlifierki Erbauer EXT 18 V
          lacza precyzje detalu z moca ciecia metalu. Od wygladzania drewna po iskry lecace ze stali.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-3 px-6 md:px-10 pb-8 pt-4">
        {[
          { src: "/images/erbauer/grinder-detail.png", alt: "Szlifierka detali Erbauer EXT Brushless", label: "szlifowanie drewna" },
          { src: "/images/erbauer/grinder-angle.png", alt: "Szlifierka katowa Erbauer EXT 18V", label: "szlifierka katowa" },
          { src: "/images/erbauer/grinder-sparks.png", alt: "Ciecie metalu szlifierka katowa Erbauer", label: "ciecie metalu" },
        ].map((img, i) => (
          <div key={i} className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              sizes="(max-width: 768px) 33vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 text-xs md:text-sm font-semibold text-white">
              {img.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
