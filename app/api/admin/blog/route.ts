import { sql, queryMany, queryOne } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const posts = await queryMany(
      sql`SELECT * FROM blog_posts ORDER BY created_at DESC`
    )
    return NextResponse.json(posts)
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    return NextResponse.json([])
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const now = new Date().toISOString()
    
    const result = await sql`
      INSERT INTO blog_posts (title, slug, excerpt, content, image_url, category, author, is_published, published_at, created_at, updated_at)
      VALUES (
        ${body.title},
        ${body.slug},
        ${body.excerpt || null},
        ${body.content},
        ${body.cover_image || null},
        ${body.category},
        ${body.author || 'Zespol DAMBUD TEAM'},
        ${body.is_published},
        ${body.is_published ? now : null},
        ${now},
        ${now}
      )
      RETURNING id
    `
    
    return NextResponse.json({ success: true, id: result[0]?.id })
  } catch (error) {
    console.error('Error creating blog post:', error)
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const now = new Date().toISOString()
    
    // Get current post to check published_at
    const current = await queryOne<{ published_at: string | null }>(
      sql`SELECT published_at FROM blog_posts WHERE id = ${body.id}`
    )
    
    let publishedAt = current?.published_at
    if (body.is_published && !current?.published_at) {
      publishedAt = now
    } else if (!body.is_published) {
      publishedAt = null
    }
    
    await sql`
      UPDATE blog_posts 
      SET title = ${body.title},
          slug = ${body.slug},
          excerpt = ${body.excerpt || null},
          content = ${body.content},
          image_url = ${body.cover_image || null},
          category = ${body.category},
          is_published = ${body.is_published},
          published_at = ${publishedAt},
          updated_at = ${now}
      WHERE id = ${body.id}
    `
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating blog post:', error)
    return NextResponse.json({ error: 'Failed to update post' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    
    await sql`DELETE FROM blog_posts WHERE id = ${id}`
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting blog post:', error)
    return NextResponse.json({ error: 'Failed to delete post' }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const { id, is_published } = body
    const now = new Date().toISOString()
    
    await sql`
      UPDATE blog_posts 
      SET is_published = ${is_published},
          published_at = ${is_published ? now : null},
          updated_at = ${now}
      WHERE id = ${id}
    `
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error toggling publish status:', error)
    return NextResponse.json({ error: 'Failed to update post' }, { status: 500 })
  }
}
