import { createClient } from '@/lib/supabase/server'
import { Star, MessageSquareHeart, Smartphone } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ReviewForm } from '@/components/review-form'
import { ReviewsList } from '@/components/reviews-list'
import Image from 'next/image'

export const metadata = {
  title: 'Wystaw opinie | Zlota Raczka Warszawa',
  description:
    'Jestes zadowolony z naszych uslug? Wystaw nam opinie! Zeskanuj kod QR lub wypelnij formularz. Twoja recenzja pomaga nam sie rozwijac.',
  alternates: {
    canonical: 'https://zlota-raczka.eu/opinie',
  },
  openGraph: {
    title: 'Wystaw opinie - Zlota Raczka Warszawa',
    description: 'Jestes zadowolony z naszych uslug? Wystaw nam opinie! Zeskanuj kod QR lub wypelnij formularz. Twoja recenzja pomaga nam sie rozwijac.',
    url: 'https://zlota-raczka.eu/opinie',
    type: 'website',
    images: [
      {
        url: 'https://zlota-raczka.eu/images/qr-opinie.jpg',
        width: 1200,
        height: 1200,
        alt: 'Kod QR - Wystaw opinie Zlota Raczka',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wystaw opinie - Zlota Raczka Warszawa',
    description: 'Jestes zadowolony z naszych uslug? Wystaw nam opinie! Zeskanuj kod QR lub wypelnij formularz.',
    images: ['https://zlota-raczka.eu/images/qr-opinie.jpg'],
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
        <section className="relative overflow-hidden bg-gradient-to-br from-card via-card to-secondary py-16 md:py-20">
          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                {/* Text content */}
                <div className="flex-1 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
                    <MessageSquareHeart className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-primary">Twoja opinia ma znaczenie</span>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance leading-tight">
                    Jestes zadowolony
                    <span className="block text-primary">z naszych uslug?</span>
                  </h2>
                  
                  <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty max-w-xl mx-auto lg:mx-0 leading-relaxed">
                    Wystaw nam opinie! Twoja recenzja pomaga nam sie rozwijac i docierac do nowych klientow szukajacych rzetelnych fachowcow.
                  </p>
                  
                  <div className="flex items-center gap-3 justify-center lg:justify-start text-muted-foreground">
                    <Smartphone className="w-5 h-5 text-primary" />
                    <span className="text-sm">Zeskanuj kod QR telefonem lub skorzystaj z formularza ponizej</span>
                  </div>
                </div>
                
                {/* QR Code */}
                <div className="flex-shrink-0">
                  <div className="relative group">
                    {/* Glow effect */}
                    <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl group-hover:bg-primary/30 transition-colors duration-500" />
                    
                    {/* QR container */}
                    <div className="relative bg-white p-5 rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-300">
                      <Image
                        src="/images/qr-opinie.jpg"
                        alt="Kod QR do wystawienia opinii o Zlotej Raczce"
                        width={220}
                        height={220}
                        className="rounded-xl"
                      />
                    </div>
                    
                    {/* Label */}
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                      Zeskanuj i wystaw opinie
                    </div>
                  </div>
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
