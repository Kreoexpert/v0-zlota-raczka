import { createClient } from '@/lib/supabase/server'
import { Star, Quote } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ReviewForm } from '@/components/review-form'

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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews && reviews.length > 0 ? (
                reviews.map((review) => (
                  <Card key={review.id} className="h-full">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`}
                            />
                          ))}
                        </div>
                        <Quote className="w-6 h-6 text-primary/20" />
                      </div>
                      {review.service_type && (
                        <Badge variant="secondary" className="mb-3">
                          {review.service_type}
                        </Badge>
                      )}
                      <p className="text-muted-foreground mb-4 leading-relaxed">{review.content}</p>
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div>
                          <p className="font-medium">{review.author_name}</p>
                          {review.location && (
                            <p className="text-sm text-muted-foreground">{review.location}</p>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {new Date(review.created_at).toLocaleDateString('pl-PL')}
                        </p>
                      </div>
                      {review.admin_response && (
                        <div className="mt-4 pl-4 border-l-2 border-primary/50 bg-primary/5 p-3 rounded-r-lg">
                          <p className="text-xs font-semibold text-primary mb-1">Odpowiedz Zlotej Raczki:</p>
                          <p className="text-sm text-muted-foreground leading-relaxed">{review.admin_response}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <Star className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h2 className="text-xl font-bold mb-2">Brak opinii</h2>
                  <p className="text-muted-foreground">Badz pierwsza osoba, ktora wystawi opinie!</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
