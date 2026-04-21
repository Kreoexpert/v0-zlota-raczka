import { sql } from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Calendar, Clock, User, BookOpen } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ShareButton } from '@/components/share-button'
import { PhoneLink } from '@/components/phone-link'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params

  try {
    const posts = await sql`
      SELECT title, excerpt
      FROM blog_posts
      WHERE slug = ${slug} AND published = true
      LIMIT 1
    `

    if (!posts || posts.length === 0) {
      return { title: 'Artykul nie znaleziony' }
    }

    const post = posts[0]
    return {
      title: `${post.title} | Poradnik DAMBUD TEAM`,
      description: post.excerpt,
    }
  } catch {
    return { title: 'Artykul nie znaleziony' }
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params

  let post: {
    id: string
    slug: string
    title: string
    excerpt: string | null
    content: string
    cover_image: string | null
    category: string | null
    author: string | null
    published_at: string | null
    read_time: number | null
    tags: string[] | null
  } | null = null

  try {
    const posts = await sql`
      SELECT 
        id::text, slug, title, excerpt, content, 
        image_url as cover_image, category, author,
        created_at as published_at
      FROM blog_posts
      WHERE slug = ${slug} AND published = true
      LIMIT 1
    `

    if (posts && posts.length > 0) {
      post = posts[0] as typeof post
    }
  } catch (error) {
    console.error('Error fetching post:', error)
  }

  if (!post) {
    notFound()
  }

  // Fetch related posts
  let relatedPosts: Array<{
    id: string
    title: string
    slug: string
    excerpt: string | null
    cover_image: string | null
    published_at: string | null
  }> = []

  try {
    if (post.category) {
      relatedPosts = await sql`
        SELECT 
          id::text, title, slug, excerpt, 
          image_url as cover_image, created_at as published_at
        FROM blog_posts
        WHERE published = true AND category = ${post.category} AND id != ${parseInt(post.id)}
        LIMIT 3
      `
    }
  } catch (error) {
    console.error('Error fetching related posts:', error)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* Breadcrumb */}
        <div className="bg-muted/30 py-4 border-b">
          <div className="container mx-auto px-4">
            <Link
              href="/poradnik"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Powrot do poradnika
            </Link>
          </div>
        </div>

        {/* Article Header */}
        <article className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                {post.category && <Badge>{post.category}</Badge>}
                {post.published_at && (
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {new Date(post.published_at).toLocaleDateString('pl-PL', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                )}
                {post.read_time && (
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {post.read_time} min czytania
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
                {post.title}
              </h1>

              {/* Excerpt */}
              {post.excerpt && (
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">{post.excerpt}</p>
              )}

              {/* Author & Share */}
              <div className="flex items-center justify-between py-4 border-y mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{post.author || 'Zespol DAMBUD TEAM'}</p>
                    <p className="text-sm text-muted-foreground">Autor artykulu</p>
                  </div>
                </div>
                <ShareButton title={post.title} />
              </div>

              {/* Cover Image */}
              {post.cover_image && (
                <div className="aspect-video relative rounded-xl overflow-hidden mb-10">
                  <Image
                    src={post.cover_image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              )}

              {/* Content */}
              <div className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-primary prose-img:rounded-xl dark:prose-invert">
                {post.content.split('\n\n').map((paragraph: string, index: number) => {
                  if (!paragraph.trim()) return null
                  
                  // Check if it's a heading (starts with #)
                  if (paragraph.startsWith('### ')) {
                    return <h3 key={index} className="text-xl font-bold mt-8 mb-4">{paragraph.replace('### ', '')}</h3>
                  }
                  if (paragraph.startsWith('## ')) {
                    return <h2 key={index} className="text-2xl font-bold mt-10 mb-4">{paragraph.replace('## ', '')}</h2>
                  }
                  if (paragraph.startsWith('# ')) {
                    return <h1 key={index} className="text-3xl font-bold mt-10 mb-4">{paragraph.replace('# ', '')}</h1>
                  }
                  
                  // Check if it's a list
                  if (paragraph.includes('\n- ') || paragraph.startsWith('- ')) {
                    const items = paragraph.split('\n').filter(item => item.startsWith('- '))
                    return (
                      <ul key={index} className="list-disc pl-6 my-4 space-y-2">
                        {items.map((item, i) => (
                          <li key={i} className="text-muted-foreground">{item.replace('- ', '')}</li>
                        ))}
                      </ul>
                    )
                  }
                  
                  // Regular paragraph
                  return (
                    <p key={index} className="text-muted-foreground leading-relaxed mb-6">
                      {paragraph}
                    </p>
                  )
                })}
              </div>

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="mt-10 pt-6 border-t">
                  <p className="text-sm font-medium mb-3">Tagi:</p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag: string) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts && relatedPosts.length > 0 && (
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl font-bold mb-8 text-center">Podobne artykuly</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.id}
                    href={`/poradnik/${related.slug}`}
                    className="group bg-background rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="aspect-video relative bg-muted">
                      {related.cover_image ? (
                        <Image
                          src={related.cover_image || "/placeholder.svg"}
                          alt={related.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <BookOpen className="w-8 h-8 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold group-hover:text-primary transition-colors line-clamp-2">
                        {related.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                        {related.excerpt}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold mb-4">Potrzebujesz pomocy z tym problemem?</h2>
            <p className="text-primary-foreground/80 mb-6">
              Zadzwon do nas - chetnie pomozemy!
            </p>
            <PhoneLink
              href="tel:+48531123661"
              className="inline-flex items-center justify-center px-6 py-3 bg-background text-foreground rounded-lg font-medium hover:bg-background/90 transition-colors"
            >
              +48 531 123 661
            </PhoneLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
