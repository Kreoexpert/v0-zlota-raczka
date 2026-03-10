import { createClient } from '@/lib/supabase/server'
import { Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ReviewForm } from '@/components/review-form'
import { ReviewsList } from '@/components/reviews-list'
import Image from 'next/image'

export const metadata = {
  title: 'Opinie klientów | Złota Rączka Warszawa',
  description:
    'Zobacz co mówią o nas nasi klienci. Przeczytaj opinie i recenzje usług Złotej Rączki Warszawa. Hydraulik, elektryk, złota rączka - ponad 127 pozytywnych opinii. Ocena 4.9/5.',
  alternates: {
    canonical: 'https://zlota-raczka.eu/opinie',
  },
  openGraph: {
    title: 'Opinie klientów | Złota Rączka Warszawa',
    description: 'Przeczytaj opinie naszych klientów. Ocena 4.9/5, ponad 127 pozytywnych recenzji. Hydraulik, elektryk, złota rączka Warszawa.',
    url: 'https://zlota-raczka.eu/opinie',
    type: 'website',
  },
}

export default async function OpiniePage() {
  const supabase = await createClient()

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('is_approved', true)
    .order('created_at', { ascending: false })

  // Calculate stats
  const totalReviews = reviews?.length || 0
  const avgRating =
    totalReviews > 0
      ? (reviews?.reduce((sum, r) => sum + r.rating, 0) || 0) / totalReviews
      : 0
  const ratingCounts = [5, 4, 3, 2, 1].map(
    (rating) => reviews?.filter((r) => r.rating === rating).length || 0
  )

  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* QR Code CTA Banner */}
        <section className="bg-primary text-primary-foreground py-10">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
              <div className="text-center md:text-left max-w-md">
                <h2 className="text-2xl md:text-3xl font-bold mb-3 text-balance">
                  Jestes zadowolony z naszych uslug?
                </h2>
                <p className="text-primary-foreground/80 text-lg mb-4 text-pretty">
                  Wystaw nam opinie! Twoja recenzja pomaga nam sie rozwijac i docierac do nowych klientow, ktorzy szukaja rzetelnych fachowcow.
                </p>
                <p className="text-primary-foreground/60 text-sm">
                  Zeskanuj kod QR telefonem lub skorzystaj z formularza ponizej.
                </p>
              </div>
              <div className="flex-shrink-0">
                <div className="bg-white p-3 rounded-2xl shadow-2xl">
                  <Image
                    src="/images/qr-opinie.jpg"
                    alt="Kod QR do wystawienia opinii o Zlotej Raczce"
                    width={200}
                    height={200}
                    className="rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-primary/10 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">
                <Star className="w-3 h-3 mr-1 fill-current" />
                Opinie klientow
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Co mowia o nas klienci</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Dziekujemy za zaufanie! Przeczytaj opinie naszych zadowolonych klientow i podziel
                sie wlasnym doswiadczeniem.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap justify-center gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary">{avgRating.toFixed(1)}</div>
                  <div className="flex items-center justify-center gap-1 my-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${star <= Math.round(avgRating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">Srednia ocena</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary">{totalReviews}</div>
                  <p className="text-sm text-muted-foreground mt-2">Liczba opinii</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary">
                    {totalReviews > 0
                      ? Math.round(((ratingCounts[0] + ratingCounts[1]) / totalReviews) * 100)
                      : 0}
                    %
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Poleca nas</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Rating Distribution */}
        <section className="py-8 border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto">
              {[5, 4, 3, 2, 1].map((rating, index) => (
                <div key={rating} className="flex items-center gap-3 mb-2">
                  <span className="text-sm w-4">{rating}</span>
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                      style={{
                        width: totalReviews > 0 ? `${(ratingCounts[index] / totalReviews) * 100}%` : '0%',
                      }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-8">{ratingCounts[index]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Add Review Form */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-2">Dodaj swoja opinie</h2>
                <p className="text-muted-foreground">
                  Korzystales z naszych uslug? Podziel sie swoim doswiadczeniem!
                </p>
              </div>
              <ReviewForm />
            </div>
          </div>
        </section>

        {/* Reviews List */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold mb-2">Opinie naszych klientow</h2>
              <p className="text-muted-foreground">
                Sprawdz, co mowia o nas osoby, ktore skorzystaly z naszych uslug
              </p>
            </div>
            <ReviewsList reviews={reviews ?? []} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
