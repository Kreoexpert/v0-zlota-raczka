"use client"

import Image from "next/image"

interface CategoryBannerImage {
  src: string
  alt: string
  label?: string
}

interface CategoryBannerData {
  title: string
  description: string
  images: CategoryBannerImage[]
}

const categoryBanners: Record<string, CategoryBannerData> = {
  "akumulatory-i-ladowarki": {
    title: "Akumulatory i ładowarki Erbauer EXT 18V",
    description:
      "System EXT 18V z technologią Keep Cool zapewnia dłuższy czas pracy i żywotność baterii. Jedna platforma akumulatorowa kompatybilna ze wszystkimi narzędziami Erbauer EXT. Dostępne pojemności: 2.0Ah, 4.0Ah i 5.0Ah - dobierz moc do swoich potrzeb.",
    images: [
      {
        src: "/images/cat-akumulatory-5ah.png",
        alt: "Akumulator Erbauer EXT 18V 5.0Ah z technologią Keep Cool",
        label: "5.0 Ah",
      },
      {
        src: "/images/cat-akumulatory-4ah.png",
        alt: "Akumulator Erbauer EXT 18V 4.0Ah z technologią Keep Cool",
        label: "4.0 Ah",
      },
      {
        src: "/images/cat-akumulatory-2ah.png",
        alt: "Akumulator Erbauer EXT 18V 2.0Ah z technologią Keep Cool",
        label: "2.0 Ah",
      },
    ],
  },
  "wiertarki": {
    title: "Wiertarki Erbauer EXT 18V",
    description:
      "Wiertarki i wiertarko-wkrętarki Erbauer EXT 18V z bezszczotkowym silnikiem zapewniają wyjątkową wydajność i trwałość. Od precyzyjnego wkręcania po ciężkie wiercenie udarowe w betonie - znajdziesz narzędzie idealne do każdego zadania. Kompatybilne ze wszystkimi akumulatorami EXT 18V.",
    images: [
      {
        src: "/images/cat-wiertarki-udarowa.png",
        alt: "Wiertarka udarowa Erbauer EXT 18V w użyciu - wiercenie w drewnie",
        label: "Wiertarka udarowa",
      },
      {
        src: "/images/cat-wiertarki-mlotowiertarka.png",
        alt: "Młotowiertarka Erbauer EXT z zestawem wierteł i dłut SDS",
        label: "Młotowiertarka SDS",
      },
      {
        src: "/images/cat-wiertarki-wkretarka.png",
        alt: "Wiertarko-wkrętarka Erbauer EXT z zestawem bitów i torbą",
        label: "Wiertarko-wkrętarka",
      },
    ],
  },
  "szlifierki": {
    title: "Szlifierki Erbauer EXT 18V",
    description:
      "Szlifierki Erbauer EXT 18V to wszechstronne narzędzia do obróbki powierzchni. Od szlifierek oscylacyjnych do precyzyjnego wykańczania drewna, po szlifierki kątowe do cięcia i szlifowania metalu. Bezszczotkowy silnik zapewnia większą moc, dłuższą żywotność i cichszą pracę. System odciągu pyłu dba o czystość na stanowisku pracy.",
    images: [
      {
        src: "/images/cat-szlifierki-oscylacyjna.png",
        alt: "Szlifierka oscylacyjna Erbauer EXT Brushless na stole warsztatowym",
        label: "Szlifierka oscylacyjna",
      },
      {
        src: "/images/cat-szlifierki-katowa-akcja.png",
        alt: "Szlifierka kątowa Erbauer przy szlifowaniu metalu z iskrami",
        label: "Szlifierka kątowa",
      },
      {
        src: "/images/cat-szlifierki-katowa.png",
        alt: "Szlifierka kątowa Erbauer EXT 18V z akumulatorem 4.0Ah na stali",
        label: "Szlifierka akumulatorowa",
      },
    ],
  },
  "zakretarki": {
    title: "Zakrętarki udarowe Erbauer EXT 18V",
    description:
      "Zakrętarki udarowe Erbauer EXT 18V łączą kompaktową konstrukcję z imponującą siłą dokręcania. Bezszczotkowy silnik zapewnia większy moment obrotowy i dłuższą żywotność. Idealne do prac montażowych, motoryzacyjnych i budowlanych - od wkręcania śrub po odkręcanie opornych nakrętek.",
    images: [
      {
        src: "/images/cat-zakretarki-zestaw.png",
        alt: "Zakrętarka udarowa Erbauer EXT 18V z dwoma akumulatorami 4.0Ah i ładowarką",
        label: "Zestaw z ładowarką",
      },
      {
        src: "/images/cat-zakretarki-solo.png",
        alt: "Zakrętarka udarowa Erbauer EXT 18V z akumulatorem 4.0Ah",
        label: "Zakrętarka udarowa",
      },
      {
        src: "/images/cat-zakretarki-auto.png",
        alt: "Klucz udarowy Erbauer EXT 18V przy pracy pod maską samochodu",
        label: "Klucz udarowy",
      },
    ],
  },
  "pilarki-i-ukosnice": {
    title: "Pilarki i ukośnice Erbauer EXT 18V",
    description:
      "Pilarki tarczowe i ukośnice Erbauer EXT 18V zapewniają precyzyjne cięcie drewna, płyt i profili. Pilarki tarczowe z regulowaną głębokością cięcia i prowadnicą laserową sprawdzą się na budowie i w warsztacie. Ukośnice z funkcją przechyłu i obrotem stołu umożliwiają dokładne cięcia pod dowolnym kątem. Bezszczotkowy silnik gwarantuje moc i trwałość.",
    images: [
      {
        src: "/images/cat-pilarki-akcja.png",
        alt: "Pilarka tarczowa Erbauer przy cięciu płyty z odciągiem pyłu",
        label: "Pilarka tarczowa",
      },
      {
        src: "/images/cat-pilarki-tarczowa.png",
        alt: "Pilarka tarczowa Erbauer EXT 18V tnąca drewnianą belkę",
        label: "Pilarka akumulatorowa",
      },
      {
        src: "/images/cat-pilarki-ukosnica.png",
        alt: "Ukośnica Erbauer na stojaku na placu budowy",
        label: "Ukośnica",
      },
    ],
  },
  "pily-i-wyrzynarki": {
    title: "Piły i wyrzynarki Erbauer EXT 18V",
    description:
      "Wyrzynarki, piły szablaste i piły stołowe Erbauer EXT 18V to narzędzia do precyzyjnego i szybkiego cięcia. Wyrzynarki z regulacją prędkości i wahadłowym ruchem brzeszczotu idealnie sprawdzą się przy cięciu krzywoliniowym. Piły szablaste poradzą sobie z rozbiórką i cięciem w trudno dostępnych miejscach. Piła stołowa Brushless zapewnia powtarzalne, dokładne cięcia w warsztacie.",
    images: [
      {
        src: "/images/cat-pily-wyrzynarka.png",
        alt: "Wyrzynarka Erbauer EXT 18V przy cięciu deski drewnianej",
        label: "Wyrzynarka",
      },
      {
        src: "/images/cat-pily-szablasta.png",
        alt: "Piła szablasta Erbauer EXT 18V przy cięciu drewnianej palety",
        label: "Piła szablasta",
      },
      {
        src: "/images/cat-pily-stolowa.png",
        alt: "Piła stołowa Erbauer Brushless w warsztacie stolarskim",
        label: "Piła stołowa",
      },
    ],
  },
  "gwodziarki-i-narzedzia-wielofunkcyjne": {
    title: "Gwoździarki i narzędzia wielofunkcyjne Erbauer EXT 18V",
    description:
      "Gwoździarki akumulatorowe Erbauer EXT 18V przyspieszają prace wykończeniowe i montażowe bez potrzeby kompresora. Bezszczotkowy silnik zapewnia precyzyjne wbijanie gwoździ i szpilek. Narzędzia wielofunkcyjne z wymiennymi końcówkami do cięcia, szlifowania i skrobania zastąpią kilka narzędzi naraz - wszystko zasilane jedną platformą akumulatorową EXT 18V.",
    images: [
      {
        src: "/images/cat-gwodziarki-akcja.png",
        alt: "Gwoździarka Erbauer EXT Brushless 18V przy wbijaniu gwoździ w drewno",
        label: "Gwoździarka",
      },
      {
        src: "/images/cat-gwodziarki-multitool.png",
        alt: "Narzędzie wielofunkcyjne Erbauer EXT Brushless 18V z końcówkami",
        label: "Narzędzie wielofunkcyjne",
      },
      {
        src: "/images/cat-gwodziarki-szpilkowa.png",
        alt: "Gwoździarka szpilkowa Erbauer EXT Brushless 18V na drewnianych schodach",
        label: "Gwoździarka szpilkowa",
      },
    ],
  },
}

interface CategoryBannerProps {
  categorySlug: string | null
}

export function CategoryBanner({ categorySlug }: CategoryBannerProps) {
  if (!categorySlug) return null

  const banner = categoryBanners[categorySlug]
  if (!banner) return null

  return (
    <div className="mb-8">
      {/* Title and description */}
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
          {banner.title}
        </h2>
        <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl">
          {banner.description}
        </p>
      </div>

      {/* Images row */}
      <div className="grid grid-cols-3 gap-3 md:gap-4">
        {banner.images.map((img, i) => (
          <div
            key={i}
            className="group relative overflow-hidden rounded-xl aspect-square cursor-default"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              sizes="(max-width: 768px) 33vw, 25vw"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            {/* Label */}
            {img.label && (
              <div className="absolute inset-x-0 bottom-0 p-2 md:p-4">
                <span className="inline-block bg-primary/90 text-primary-foreground text-[10px] leading-tight md:text-sm font-bold px-2 py-1 md:px-3 rounded-md break-words max-w-full">
                  {img.label}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
