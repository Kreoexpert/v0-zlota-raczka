-- Create page_sections table for managing homepage sections
CREATE TABLE IF NOT EXISTS page_sections (
  id SERIAL PRIMARY KEY,
  section_key VARCHAR(100) NOT NULL UNIQUE,
  title VARCHAR(500) NOT NULL,
  content TEXT,
  is_visible BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert default sections
INSERT INTO page_sections (section_key, title, content, is_visible, display_order) VALUES
  ('hero', 'DAMBUD TEAM profesjonalne remonty łazienek', 'Zamienimy Twoją łazienkę w luksusowe prywatne spa. Profesjonalne projektowanie, najwyższej jakości materiały i wykończenie pod klucz.', true, 1),
  ('services', 'Nasze usługi', 'Oferujemy szeroki zakres usług remontowo-wykończeniowych.', true, 2),
  ('bathroom', 'Remonty łazienek', 'Wykonujemy kompleksowe remonty łazienek - od prac instalacyjnych hydraulicznych i elektrycznych, przez układanie gresu i płytek, aż po pełne wykończenie.', true, 3),
  ('panels', 'Panele podłogowe, ścienne i okładziny', 'Układamy panele podłogowe i ścienne oraz montujemy nowoczesne okładziny ścienne do łazienek, kuchni i pomieszczeń mieszkalnych.', false, 4),
  ('infrared', 'Ogrzewanie na podczerwień', 'Nowoczesne panele grzewcze na podczerwień - energooszczędne i zdrowe ciepło.', false, 5),
  ('howwework', 'Jak pracujemy?', 'Poznaj nasz sprawdzony proces realizacji zleceń.', true, 6),
  ('whyus', 'Dlaczego my?', 'Poznaj powody, dla których klienci nam ufają.', true, 7),
  ('servicearea', 'Obszar działania', 'Działamy na terenie Warszawy i okolic.', true, 8),
  ('faq', 'Często zadawane pytania', 'Odpowiedzi na najczęściej zadawane pytania.', true, 9),
  ('contact', 'Kontakt', 'Skontaktuj się z nami, aby umówić wizytę.', true, 10)
ON CONFLICT (section_key) DO NOTHING;
