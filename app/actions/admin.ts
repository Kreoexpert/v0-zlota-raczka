"use server"

import { sql } from "@/lib/db"

// ============ AVAILABILITY SLOTS ============

export async function getAvailabilitySlots() {
  try {
    const data = await sql`
      SELECT id::text, date::text, time_slot as start_time, time_slot as end_time, is_available
      FROM availability_slots
      ORDER BY date ASC, time_slot ASC
    `
    return { data, error: null }
  } catch (error) {
    console.error("Error fetching slots:", error)
    return { data: null, error }
  }
}

export async function addAvailabilitySlot(date: string, startTime: string, endTime: string) {
  try {
    await sql`
      INSERT INTO availability_slots (date, time_slot, is_available)
      VALUES (${date}, ${startTime}, true)
      ON CONFLICT (date, time_slot) DO NOTHING
    `
    return { error: null }
  } catch (error) {
    console.error("Error adding slot:", error)
    return { error }
  }
}

export async function addMultipleSlots(date: string) {
  try {
    const timeSlots = ["08:00", "10:00", "12:00", "14:00", "16:00"]
    
    for (const slot of timeSlots) {
      await sql`
        INSERT INTO availability_slots (date, time_slot, is_available)
        VALUES (${date}, ${slot}, true)
        ON CONFLICT (date, time_slot) DO NOTHING
      `
    }
    return { error: null }
  } catch (error) {
    console.error("Error adding multiple slots:", error)
    return { error }
  }
}

export async function deleteAvailabilitySlot(id: string) {
  try {
    await sql`DELETE FROM availability_slots WHERE id = ${parseInt(id)}`
    return { error: null }
  } catch (error) {
    console.error("Error deleting slot:", error)
    return { error }
  }
}

export async function toggleSlotAvailability(id: string, currentStatus: boolean) {
  try {
    await sql`
      UPDATE availability_slots 
      SET is_available = ${!currentStatus}
      WHERE id = ${parseInt(id)}
    `
    return { error: null }
  } catch (error) {
    console.error("Error toggling slot:", error)
    return { error }
  }
}

// ============ BOOKINGS ============

export async function getBookings() {
  try {
    const data = await sql`
      SELECT 
        id::text, 
        name as customer_name, 
        phone as customer_phone, 
        email as customer_email,
        service_type as service,
        description as message,
        status,
        created_at::text,
        preferred_date::text,
        preferred_time
      FROM bookings
      ORDER BY created_at DESC
    `
    return { data, error: null }
  } catch (error) {
    console.error("Error fetching bookings:", error)
    return { data: null, error }
  }
}

export async function updateBookingStatus(id: string, status: string) {
  try {
    await sql`
      UPDATE bookings 
      SET status = ${status}, updated_at = NOW()
      WHERE id = ${parseInt(id)}
    `
    return { error: null }
  } catch (error) {
    console.error("Error updating booking status:", error)
    return { error }
  }
}

// ============ BLOG POSTS ============

export async function getBlogPosts() {
  try {
    const data = await sql`
      SELECT 
        id::text, 
        slug, 
        title, 
        excerpt, 
        content, 
        image_url as cover_image,
        category,
        author,
        published as is_published,
        created_at::text,
        updated_at::text
      FROM blog_posts
      ORDER BY created_at DESC
    `
    return { data, error: null }
  } catch (error) {
    console.error("Error fetching blog posts:", error)
    return { data: null, error }
  }
}

export async function createBlogPost(post: {
  title: string
  slug: string
  excerpt: string
  content: string
  cover_image: string
  category: string
  tags: string[]
  is_published: boolean
}) {
  try {
    await sql`
      INSERT INTO blog_posts (title, slug, excerpt, content, image_url, category, published)
      VALUES (${post.title}, ${post.slug}, ${post.excerpt}, ${post.content}, ${post.cover_image || null}, ${post.category}, ${post.is_published})
    `
    return { error: null }
  } catch (error) {
    console.error("Error creating blog post:", error)
    return { error }
  }
}

export async function updateBlogPost(id: string, post: {
  title: string
  slug: string
  excerpt: string
  content: string
  cover_image: string
  category: string
  tags: string[]
  is_published: boolean
}) {
  try {
    await sql`
      UPDATE blog_posts 
      SET 
        title = ${post.title},
        slug = ${post.slug},
        excerpt = ${post.excerpt},
        content = ${post.content},
        image_url = ${post.cover_image || null},
        category = ${post.category},
        published = ${post.is_published},
        updated_at = NOW()
      WHERE id = ${parseInt(id)}
    `
    return { error: null }
  } catch (error) {
    console.error("Error updating blog post:", error)
    return { error }
  }
}

export async function deleteBlogPost(id: string) {
  try {
    await sql`DELETE FROM blog_posts WHERE id = ${parseInt(id)}`
    return { error: null }
  } catch (error) {
    console.error("Error deleting blog post:", error)
    return { error }
  }
}

export async function toggleBlogPostPublished(id: string, currentStatus: boolean) {
  try {
    await sql`
      UPDATE blog_posts 
      SET published = ${!currentStatus}, updated_at = NOW()
      WHERE id = ${parseInt(id)}
    `
    return { error: null }
  } catch (error) {
    console.error("Error toggling blog post:", error)
    return { error }
  }
}

// ============ PAGE SECTIONS ============

export async function getPageSectionsAdmin() {
  try {
    const data = await sql`
      SELECT 
        id::text, 
        section_key, 
        title, 
        content,
        is_visible, 
        display_order as sort_order,
        metadata,
        created_at::text,
        updated_at::text
      FROM page_sections
      ORDER BY display_order ASC
    `
    return { data, error: null }
  } catch (error) {
    console.error("Error fetching page sections:", error)
    return { data: null, error }
  }
}

export async function updatePageSection(id: string, updates: {
  title?: string
  content?: string
  is_visible?: boolean
  display_order?: number
}) {
  try {
    if (updates.title !== undefined) {
      await sql`UPDATE page_sections SET title = ${updates.title}, updated_at = NOW() WHERE id = ${parseInt(id)}`
    }
    if (updates.content !== undefined) {
      await sql`UPDATE page_sections SET content = ${updates.content}, updated_at = NOW() WHERE id = ${parseInt(id)}`
    }
    if (updates.is_visible !== undefined) {
      await sql`UPDATE page_sections SET is_visible = ${updates.is_visible}, updated_at = NOW() WHERE id = ${parseInt(id)}`
    }
    if (updates.display_order !== undefined) {
      await sql`UPDATE page_sections SET display_order = ${updates.display_order}, updated_at = NOW() WHERE id = ${parseInt(id)}`
    }
    return { error: null }
  } catch (error) {
    console.error("Error updating page section:", error)
    return { error }
  }
}

// ============ CONTACT SUBMISSIONS ============

export async function getContactSubmissions() {
  try {
    const data = await sql`
      SELECT id::text, name, email, phone, message, created_at::text
      FROM contact_submissions
      ORDER BY created_at DESC
    `
    return { data, error: null }
  } catch (error) {
    console.error("Error fetching contact submissions:", error)
    return { data: null, error }
  }
}
