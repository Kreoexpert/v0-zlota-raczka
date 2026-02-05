'use client'

import React from "react"

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Star, Send, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const serviceTypes = [
  'Hydraulika',
  'Elektryka',
  'Montaz',
  'Naprawa',
  'Remont lazienki',
  'Ogrzewanie podlogowe',
  'Inne',
]

export function ReviewForm() {
  const [formData, setFormData] = useState({
    authorName: '',
    email: '',
    location: '',
    serviceType: '',
    comment: '',
  })
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    if (rating === 0) {
      setError('Wybierz ocene')
      setIsSubmitting(false)
      return
    }

    const supabase = createClient()

    const { error: submitError } = await supabase.from('reviews').insert({
      author_name: formData.authorName,
      author_email: formData.email,
      service_type: formData.serviceType || null,
      content: formData.comment,
      title: formData.location ? `Opinia z ${formData.location}` : null,
      rating,
      is_approved: false,
    })

    if (submitError) {
      console.log('[v0] Review submit error:', submitError)
      setError('Wystapil blad podczas wysylania opinii. Sprobuj ponownie.')
      setIsSubmitting(false)
      return
    }

    setIsSuccess(true)
    setFormData({
      authorName: '',
      email: '',
      location: '',
      serviceType: '',
      comment: '',
    })
    setRating(0)
    setIsSubmitting(false)
  }

  if (isSuccess) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-bold mb-2">Dziekujemy za opinie!</h3>
          <p className="text-muted-foreground mb-6">
            Twoja opinia zostala wyslana i pojawi sie po zatwierdzeniu przez administratora.
          </p>
          <Button variant="outline" onClick={() => setIsSuccess(false)}>
            Dodaj kolejna opinie
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Rating */}
          <div>
            <Label className="mb-3 block">Twoja ocena *</Label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 transition-colors ${
                      star <= (hoveredRating || rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-muted-foreground'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm text-muted-foreground">
                {rating > 0 && (
                  <>
                    {rating === 5 && 'Swietnie!'}
                    {rating === 4 && 'Bardzo dobrze'}
                    {rating === 3 && 'Dobrze'}
                    {rating === 2 && 'Moglo byc lepiej'}
                    {rating === 1 && 'Slabo'}
                  </>
                )}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name */}
            <div>
              <Label htmlFor="authorName">Imie i nazwisko *</Label>
              <Input
                id="authorName"
                required
                value={formData.authorName}
                onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                placeholder="Jan Kowalski"
                className="mt-1"
              />
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="jan@email.pl"
                className="mt-1"
              />
            </div>

            {/* Location */}
            <div>
              <Label htmlFor="location">Miejscowosc</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Warszawa"
                className="mt-1"
              />
            </div>

            {/* Service Type */}
            <div>
              <Label htmlFor="serviceType">Rodzaj uslugi</Label>
              <Select
                value={formData.serviceType}
                onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Wybierz usluge" />
                </SelectTrigger>
                <SelectContent>
                  {serviceTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Comment */}
          <div>
            <Label htmlFor="comment">Twoja opinia *</Label>
            <Textarea
              id="comment"
              required
              value={formData.comment}
              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              placeholder="Opisz swoje doswiadczenie z naszymi uslugami..."
              rows={4}
              className="mt-1"
            />
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
            <Send className="w-4 h-4" />
            {isSubmitting ? 'Wysylanie...' : 'Wyslij opinie'}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Twoja opinia zostanie opublikowana po weryfikacji przez administratora.
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
