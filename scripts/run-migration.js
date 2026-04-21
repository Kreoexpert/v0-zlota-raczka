import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

async function runMigration() {
  console.log('[v0] Starting Neon migration...');
  
  try {
    // Drop existing tables if they exist
    console.log('[v0] Dropping existing tables...');
    await sql`DROP TABLE IF EXISTS contact_submissions CASCADE`;
    await sql`DROP TABLE IF EXISTS bookings CASCADE`;
    await sql`DROP TABLE IF EXISTS availability_slots CASCADE`;
    await sql`DROP TABLE IF EXISTS blog_posts CASCADE`;
    await sql`DROP TABLE IF EXISTS page_sections CASCADE`;
    await sql`DROP TABLE IF EXISTS visitor_counter CASCADE`;
    
    // Create contact_submissions table
    console.log('[v0] Creating contact_submissions table...');
    await sql`
      CREATE TABLE contact_submissions (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        service VARCHAR(255),
        message TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        status VARCHAR(50) DEFAULT 'new'
      )
    `;
    
    // Create bookings table
    console.log('[v0] Creating bookings table...');
    await sql`
      CREATE TABLE bookings (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        service VARCHAR(255) NOT NULL,
        address TEXT,
        description TEXT,
        preferred_date DATE,
        preferred_time VARCHAR(50),
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;
    
    // Create availability_slots table
    console.log('[v0] Creating availability_slots table...');
    await sql`
      CREATE TABLE availability_slots (
        id SERIAL PRIMARY KEY,
        date DATE NOT NULL,
        time_slot VARCHAR(50) NOT NULL,
        is_available BOOLEAN DEFAULT true,
        booking_id INTEGER REFERENCES bookings(id),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;
    
    // Create blog_posts table
    console.log('[v0] Creating blog_posts table...');
    await sql`
      CREATE TABLE blog_posts (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        excerpt TEXT,
        content TEXT NOT NULL,
        image_url TEXT,
        author VARCHAR(255) DEFAULT 'Złota Rączka',
        category VARCHAR(100),
        tags TEXT[],
        published BOOLEAN DEFAULT false,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;
    
    // Create page_sections table
    console.log('[v0] Creating page_sections table...');
    await sql`
      CREATE TABLE page_sections (
        id SERIAL PRIMARY KEY,
        section_key VARCHAR(100) UNIQUE NOT NULL,
        title VARCHAR(255),
        subtitle TEXT,
        content TEXT,
        items JSONB,
        is_visible BOOLEAN DEFAULT true,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;
    
    // Create visitor_counter table
    console.log('[v0] Creating visitor_counter table...');
    await sql`
      CREATE TABLE visitor_counter (
        id SERIAL PRIMARY KEY,
        count INTEGER DEFAULT 0,
        last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;
    
    // Initialize visitor counter
    await sql`INSERT INTO visitor_counter (count) VALUES (0)`;
    
    // Insert default page sections
    console.log('[v0] Inserting default page sections...');
    await sql`
      INSERT INTO page_sections (section_key, title, subtitle, content, items, is_visible) VALUES
      ('hero', 'Złota Rączka Kraków', 'Profesjonalne usługi remontowo-wykończeniowe', 'Twój zaufany fachowiec w Krakowie i okolicach', NULL, true),
      ('services', 'Nasze Usługi', 'Oferujemy szeroki zakres usług remontowych', NULL, '[]'::jsonb, true),
      ('about', 'O Nas', NULL, 'Jesteśmy doświadczonym zespołem fachowców z wieloletnim doświadczeniem w branży remontowo-budowlanej.', NULL, true),
      ('contact', 'Kontakt', 'Skontaktuj się z nami', NULL, NULL, true)
    `;
    
    // Create indexes
    console.log('[v0] Creating indexes...');
    await sql`CREATE INDEX idx_contact_submissions_created_at ON contact_submissions(created_at DESC)`;
    await sql`CREATE INDEX idx_bookings_status ON bookings(status)`;
    await sql`CREATE INDEX idx_bookings_created_at ON bookings(created_at DESC)`;
    await sql`CREATE INDEX idx_availability_slots_date ON availability_slots(date)`;
    await sql`CREATE INDEX idx_blog_posts_slug ON blog_posts(slug)`;
    await sql`CREATE INDEX idx_blog_posts_published ON blog_posts(published)`;
    await sql`CREATE INDEX idx_page_sections_key ON page_sections(section_key)`;
    
    console.log('[v0] Migration completed successfully!');
  } catch (error) {
    console.error('[v0] Migration error:', error);
    process.exit(1);
  }
}

runMigration();
