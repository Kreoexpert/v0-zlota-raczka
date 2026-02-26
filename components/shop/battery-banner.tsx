import Image from "next/image"

export function BatteryBanner() {
  return (
    <div className="rounded-xl overflow-hidden mb-8" style={{ backgroundColor: "#3d5a6e" }}>
      <div className="px-6 md:px-10 pt-8 pb-2">
        <h2 className="text-2xl md:text-3xl font-bold text-white">
          akumulatory
        </h2>
        <p className="text-sm md:text-base text-white/80 mt-3 max-w-2xl leading-relaxed">
          Nowa technologia Keep Cool aktywnie dba o temperature baterii nie dopuszczajac do jej przegrzania.
          Wybierz pojemnosc baterii i poczuj moc do dzialania!
        </p>
      </div>
      <div className="grid grid-cols-3 gap-3 md:gap-5 p-4 md:p-6">
        {[
          { src: "/images/erbauer/battery-2ah.png", alt: "Akumulator Erbauer EXT 18V 2.0 Ah", label: "2.0 Ah" },
          { src: "/images/erbauer/battery-4ah.png", alt: "Akumulator Erbauer EXT 18V 4.0 Ah", label: "4.0 Ah" },
          { src: "/images/erbauer/battery-5ah.png", alt: "Akumulator Erbauer EXT 18V 5.0 Ah", label: "5.0 Ah" },
        ].map((battery, i) => (
          <div key={i} className="group relative overflow-hidden rounded-lg aspect-square">
            <Image
              src={battery.src}
              alt={battery.alt}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              sizes="(max-width: 768px) 33vw, 25vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent h-1/3" />
            <span className="absolute bottom-3 left-3 text-xs md:text-sm font-bold text-white">
              {battery.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
