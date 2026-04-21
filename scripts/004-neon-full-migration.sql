-- Full database migration to Neon
-- This creates all tables needed for the application

-- Drop existing tables if they exist (be careful in production!)
DROP TABLE IF EXISTS contact_submissions CASCADE;
DROP TABLE IF EXISTS bookings CASCADE;
DROP TABLE IF EXISTS availability_slots CASCADE;
DROP TABLE IF EXISTS blog_posts CASCADE;
DROP TABLE IF EXISTS page_sections CASCADE;

-- Contact submissions table
CREATE TABLE contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  email VARCHAR(255),
  service VARCHAR(255),
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  read BOOLEAN DEFAULT FALSE
);

-- Availability slots table
CREATE TABLE availability_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bookings table
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slot_id UUID REFERENCES availability_slots(id) ON DELETE SET NULL,
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(50) NOT NULL,
  customer_email VARCHAR(255),
  service VARCHAR(255),
  message TEXT,
  preferred_date DATE,
  preferred_time VARCHAR(50),
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Blog posts table
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(255) UNIQUE NOT NULL,
  title VARCHAR(500) NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image TEXT,
  category VARCHAR(100) DEFAULT 'poradnik',
  tags TEXT[] DEFAULT '{}',
  author VARCHAR(255) DEFAULT 'DAMBUD TEAM',
  is_published BOOLEAN DEFAULT FALSE,
  views_count INTEGER DEFAULT 0,
  views INTEGER DEFAULT 0,
  read_time INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  published_at TIMESTAMP WITH TIME ZONE
);

-- Page sections table for homepage customization
CREATE TABLE page_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_key VARCHAR(100) UNIQUE NOT NULL,
  title VARCHAR(500),
  subtitle VARCHAR(500),
  description TEXT,
  is_visible BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  extra_data JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_preferred_date ON bookings(preferred_date);
CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_published ON blog_posts(is_published);
CREATE INDEX idx_blog_posts_category ON blog_posts(category);
CREATE INDEX idx_page_sections_key ON page_sections(section_key);
CREATE INDEX idx_availability_slots_date ON availability_slots(date);

-- Insert default page sections
INSERT INTO page_sections (section_key, title, subtitle, description, is_visible, sort_order) VALUES
  ('hero', 'DAMBUD TEAM profesjonalne remonty lazienek', 'Dzialamy w Warszawie i okolicach', 'Zamienimy Twoja lazienke w luksusowe prywatne spa. Profesjonalne projektowanie, najwyzszej jakosci materialy i wykonczenie pod klucz. Gwarancja na wszystkie prace i dokonamy remontu bez stresu i balaganu.', true, 1),
  ('services', 'Nasze uslugi', 'Co robimy najlepiej', 'Oferujemy szeroki zakres uslug remontowo-wykonczeniowych.', true, 2),
  ('bathroom', 'Remonty lazienek', 'Kompleksowe remonty', 'Wykonujemy kompleksowe remonty lazienek - od prac instalacyjnych hydraulicznych i elektrycznych, przez ukladanie gresu i plytek, az po pelne wykonczenie.', true, 3),
  ('panels', 'Panele podlogowe, scienne i okladziny', 'Podlogi i sciany', 'Ukladamy panele podlogowe i scienne oraz montujemy nowoczesne okladziny scienne do lazienek, kuchni i pomieszczen mieszkalnych.', false, 4),
  ('infrared', 'Ogrzewanie na podczerwien', NULL, 'Nowoczesne panele grzewcze na podczerwien - energooszczedne i zdrowe cieplo.', false, 5),
  ('howwework', 'Jak pracujemy?', NULL, 'Poznaj nasz sprawdzony proces realizacji zlecen.', true, 6),
  ('whyus', 'Dlaczego my?', NULL, 'Poznaj powody, dla ktorych klienci nam ufaja.', true, 7),
  ('servicearea', 'Obszar dzialania', NULL, 'Dzialamy na terenie Warszawy i okolic.', true, 8),
  ('faq', 'Czesto zadawane pytania', NULL, 'Odpowiedzi na najczesciej zadawane pytania.', true, 9),
  ('contact', 'Kontakt', NULL, 'Skontaktuj sie z nami, aby umowic wizyte.', true, 10);
