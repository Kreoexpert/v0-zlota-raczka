'use client'

import { useState } from 'react'
import { Star, Quote, ChevronDown, ChevronUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const INITIAL_COUNT = 6

type Review = {
  id: string
  rating: number
  service_type: string | null
  content: string
  author_name: string
  location: string | null
  created_at: string
  admin_response: string | null
}

export function ReviewsList({ reviews }: { reviews: Review[] }) {
  const [showAll, setShowAll] = useState(false)

  const visibleReviews = showAll ? reviews : reviews.slice(0, INITIAL_COUNT)
  const hasMore = reviews.length > INITIAL_COUNT

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.length > 0 ? (
          visibleReviews.map((review) => (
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

      {hasMore && (
        <div className="mt-10 text-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowAll((prev) => !prev)}
            className="gap-2"
          >
            {showAll ? (
              <>
                Pokaz mniej
                <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                Pokaz wszystkie opinie ({reviews.length - INITIAL_COUNT} wiecej)
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  )
}
