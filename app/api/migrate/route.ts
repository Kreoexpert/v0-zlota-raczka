import { neon } from '@neondatabase/serverless'
import { NextResponse } from 'next/server'

export async function GET() {
  const databaseUrl = process.env.DATABASE_URL
  
  if (!databaseUrl) {
    return NextResponse.json({ error: 'DATABASE_URL not set' }, { status: 500 })
  }

  const sql = neon(databaseUrl)

  try {
    // Create contact_submissions table
    await sql`
      CREATE TABLE IF NOT EXISTS contact_submissions (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        message TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `

    // Create bookings table
    await sql`
      CREATE TABLE IF NOT EXISTS bookings (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        address TEXT NOT NULL,
        city VARCHAR(100) NOT NULL,
        service_type VARCHAR(100) NOT NULL,
        description TEXT,
        preferred_date DATE,
        preferred_time VARCHAR(50),
        urgency VARCHAR(50) DEFAULT 'normal',
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `

    // Create availability_slots table
    await sql`
      CREATE TABLE IF NOT EXISTS availability_slots (
        id SERIAL PRIMARY KEY,
        date DATE NOT NULL,
        time_slot VARCHAR(50) NOT NULL,
        is_available BOOLEAN DEFAULT true,
        max_bookings INTEGER DEFAULT 2,
        current_bookings INTEGER DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        UNIQUE(date, time_slot)
      )
    `

    // Create blog_posts table
    await sql`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        excerpt TEXT,
        content TEXT NOT NULL,
        image_url TEXT,
        category VARCHAR(100),
        author VARCHAR(100) DEFAULT 'Złota Rączka',
        published BOOLEAN DEFAULT false,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `

    // Create page_sections table
    await sql`
      CREATE TABLE IF NOT EXISTS page_sections (
        id SERIAL PRIMARY KEY,
        section_key VARCHAR(100) UNIQUE NOT NULL,
        title VARCHAR(255),
        content TEXT,
        is_visible BOOLEAN DEFAULT true,
        display_order INTEGER DEFAULT 0,
        metadata JSONB DEFAULT '{}',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `

    // Create visitor_counter table (if not exists from previous migration)
    await sql`
      CREATE TABLE IF NOT EXISTS visitor_counter (
        id SERIAL PRIMARY KEY,
        count INTEGER DEFAULT 0,
        last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `

    // Check if visitor_counter has data, if not initialize it
    const counterCheck = await sql`SELECT COUNT(*) as cnt FROM visitor_counter`
    if (parseInt(counterCheck[0].cnt) === 0) {
      await sql`INSERT INTO visitor_counter (count) VALUES (1250)`
    }

    // Insert default page sections if they don't exist
    const defaultSections = [
      { key: 'hero', title: 'Sekcja Hero', order: 1 },
      { key: 'services', title: 'Nasze Usługi', order: 2 },
      { key: 'about', title: 'O Nas', order: 3 },
      { key: 'pricing', title: 'Cennik', order: 4 },
      { key: 'testimonials', title: 'Opinie Klientów', order: 5 },
      { key: 'faq', title: 'FAQ', order: 6 },
      { key: 'contact', title: 'Kontakt', order: 7 },
      { key: 'cta', title: 'Call to Action', order: 8 },
    ]

    for (const section of defaultSections) {
      await sql`
        INSERT INTO page_sections (section_key, title, is_visible, display_order)
        VALUES (${section.key}, ${section.title}, true, ${section.order})
        ON CONFLICT (section_key) DO NOTHING
      `
    }

    return NextResponse.json({ 
      success: true, 
      message: 'All tables created successfully',
      tables: ['contact_submissions', 'bookings', 'availability_slots', 'blog_posts', 'page_sections', 'visitor_counter']
    })
  } catch (error) {
    console.error('Migration error:', error)
    return NextResponse.json({ 
      error: 'Migration failed', 
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
