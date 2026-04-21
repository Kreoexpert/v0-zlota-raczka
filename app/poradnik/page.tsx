import { sql } from '@/lib/db'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Calendar, Clock, User, BookOpen } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CategoryFilter } from '@/components/category-filter'
import { PhoneLink } from '@/components/phone-link'

export const metadata = {
  title: 'Poradnik | DAMBUD TEAM Warszawa - Porady i wskazówki',
  description:
    'Praktyczne porady dotyczące napraw domowych, konserwacji i remontów. Dowiedz się jak samodzielnie wykonać drobne naprawy hydrauliczne, elektryczne i remontowe. Blog DAMBUD TEAM Warszawa.',
  alternates: {
    canonical: 'https://dambudteam.com/poradnik',
  },
  openGraph: {
    title: 'Poradnik | DAMBUD TEAM Warszawa',
    description: 'Praktyczne porady dotyczące napraw domowych, hydrauliki, elektryki i remontów od fachowców DAMBUD TEAM.',
    url: 'https://dambudteam.com/poradnik',
    type: 'website',
  },
}

interface PageProps {
  searchParams: Promise<{ kategoria?: string }>
}

export default async function PoradnikPage({ searchParams }: PageProps) {
  const params = await searchParams
  const selectedCategory = params.kategoria || 'all'
  
  let posts: Array<{
    id: string
    slug: string
    title: string
    excerpt: string | null
    cover_image: string | null
    category: string | null
    published_at: string | null
    read_time: number | null
    author: string | null
  }> = []

  try {
    if (selectedCategory === 'all') {
      posts = await sql`
        SELECT 
          id::text, slug, title, excerpt, image_url as cover_image, 
          category, author, created_at as published_at
        FROM blog_posts
        WHERE published = true
        ORDER BY created_at DESC
      `
    } else {
      posts = await sql`
        SELECT 
          id::text, slug, title, excerpt, image_url as cover_image, 
          category, author, created_at as published_at
        FROM blog_posts
        WHERE published = true AND category = ${selectedCategory}
        ORDER BY created_at DESC
      `
    }
  } catch (error) {
    console.error('Error fetching posts:', error)
    posts = []
  }

  const categories = [
    { name: 'Wszystkie', slug: 'all' },
    { name: 'Hydraulika', slug: 'hydraulika' },
    { name: 'Elektryka', slug: 'elektryka' },
    { name: 'Remonty', slug: 'remonty' },
    { name: 'Ogrzewanie', slug: 'ogrzewanie' },
    { name: 'Porady', slug: 'porady' },
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-primary/10 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">
                <BookOpen className="w-3 h-3 mr-1" />
                Blog i poradnik
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Poradnik DAMBUD TEAM</h1>
              <p className="text-lg text-muted-foreground">
                Praktyczne porady, wskazowki i instrukcje dotyczace napraw domowych. Dowiedz sie jak
                dbac o swoj dom i samodzielnie wykonywac drobne naprawy.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 border-b">
          <div className="container mx-auto px-4">
            <CategoryFilter categories={categories} selectedCategory={selectedCategory} />
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {!posts || posts.length === 0 ? (
              <div className="text-center py-16">
                <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">Wkrotce pojawia sie artykuly</h2>
                <p className="text-muted-foreground mb-6">
                  Pracujemy nad przygotowaniem wartosciowych poradnikow dla naszych klientow.
                </p>
                <Link href="/">
                  <Badge variant="outline" className="cursor-pointer">
                    <ArrowLeft className="w-3 h-3 mr-1" />
                    Powrot do strony glownej
                  </Badge>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <Link key={post.id} href={`/poradnik/${post.slug}`}>
                    <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow group">
                      <div className="aspect-video relative bg-muted">
                        {post.cover_image ? (
                          <Image
                            src={post.cover_image || "/placeholder.svg"}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <BookOpen className="w-12 h-12 text-muted-foreground" />
                          </div>
                        )}
                        {post.category && (
                          <Badge className="absolute top-3 left-3">{post.category}</Badge>
                        )}
                      </div>
                      <CardContent className="p-6">
                        <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h2>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          {post.published_at && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(post.published_at).toLocaleDateString('pl-PL')}
                            </span>
                          )}
                          {post.read_time && (
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {post.read_time} min
                            </span>
                          )}
                          {post.author && (
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {post.author}
                            </span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Potrzebujesz pomocy fachowca?</h2>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Jesli nie chcesz robic naprawy samodzielnie lub problem jest zbyt skomplikowany -
              zadzwon do nas! Chetnie pomozemy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PhoneLink
                href="tel:+48531123661"
                className="inline-flex items-center justify-center px-6 py-3 bg-background text-foreground rounded-lg font-medium hover:bg-background/90 transition-colors"
              >
                Zadzwon teraz
              </PhoneLink>
              <Link
                href="/#kontakt"
                className="inline-flex items-center justify-center px-6 py-3 border border-primary-foreground/30 rounded-lg font-medium hover:bg-primary-foreground/10 transition-colors"
              >
                Wyslij wiadomosc
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
