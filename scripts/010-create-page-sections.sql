-- =====================================================
-- TABELA DO ZARZADZANIA SEKCJAMI STRONY GLOWNEJ
-- =====================================================

-- 1. Tworzenie tabeli
CREATE TABLE IF NOT EXISTS public.page_sections (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  section_key TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  extra_data JSONB DEFAULT '{}',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_page_sections_sort_order ON public.page_sections(sort_order);
CREATE INDEX idx_page_sections_visible ON public.page_sections(is_visible);

-- 2. RLS
ALTER TABLE public.page_sections ENABLE ROW LEVEL SECURITY;

-- Kazdy moze czytac (publiczny SELECT)
CREATE POLICY "page_sections_select_all" ON public.page_sections
  FOR SELECT USING (true);

-- Zalogowani moga wszystko (admin)
CREATE POLICY "page_sections_all_authenticated" ON public.page_sections
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Anonimowi moga aktualizowac (panel admina bez logowania)
CREATE POLICY "page_sections_update_anon" ON public.page_sections
  FOR UPDATE TO anon USING (true) WITH CHECK (true);

-- 3. Trigger do aktualizacji updated_at
CREATE OR REPLACE FUNCTION update_page_sections_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_page_sections_updated_at ON public.page_sections;
CREATE TRIGGER set_page_sections_updated_at
  BEFORE UPDATE ON public.page_sections
  FOR EACH ROW
  EXECUTE FUNCTION update_page_sections_updated_at();

-- 4. Seed danych - aktualne teksty z komponentow
INSERT INTO public.page_sections (section_key, title, subtitle, description, sort_order, is_visible, extra_data) VALUES
  (
    'hero',
    'Zlota Raczka Krakow',
    'Profesjonalne uslugi remontowo-wykanczeniowe',
    'Kompleksowe uslugi remontowe i wykanczeniowe w Krakowie i okolicach. Panele, lazienki, ogrzewanie podczerwienia i wiele wiecej.',
    1,
    true,
    '{}'::jsonb
  ),
  (
    'services',
    'Nasze uslugi',
    'Co robimy',
    'Oferujemy szeroki zakres profesjonalnych uslug remontowych i wykanczeniowych. Kazde zlecenie traktujemy indywidualnie.',
    2,
    true,
    '{}'::jsonb
  ),
  (
    'bathroom',
    'Remonty lazienek i ukladanie plytek',
    'Lazienki',
    'Specjalizujemy sie w remontach lazienek bez skuwania plytek oraz profesjonalnym ukladaniu plytek ceramicznych i gresowych. Pracujemy precyzyjnie, estetycznie i zgodnie ze sztuka budowlana. Czas realizacji od 5 do 14 dni w zaleznosci od powierzchni.',
    3,
    true,
    '{}'::jsonb
  ),
  (
    'infrared',
    'Ogrzewanie na podczerwien',
    'Ogrzewanie',
    'Montujemy nowoczesne panele grzewcze na podczerwien - energooszczedne, ciche i zdrowe. Idealne do domow, biur i obiektow komercyjnych.',
    4,
    true,
    '{}'::jsonb
  ),
  (
    'why-us',
    'Dlaczego my?',
    'Nasze atuty',
    'Wybierz sprawdzonego fachowca z wieloletnim doswiadczeniem. Gwarantujemy terminowosc, jakosc i uczciwe ceny.',
    5,
    true,
    '{}'::jsonb
  ),
  (
    'compare',
    'Porownaj metody',
    'Porownanie',
    'Zobacz roznice miedzy tradycyjnymi metodami a nowoczesnymi rozwiazaniami, ktore oferujemy.',
    6,
    true,
    '{}'::jsonb
  ),
  (
    'how-we-work',
    'Jak pracujemy?',
    'Proces',
    'Przejrzysty proces realizacji - od pierwszego kontaktu po odbiór prac. Zawsze wiesz, na jakim etapie jest Twoje zlecenie.',
    7,
    true,
    '{}'::jsonb
  ),
  (
    'service-area',
    'Obszar dzialania',
    'Lokalizacja',
    'Dzialamy na terenie Krakowa i okolicznych miejscowosci. Sprawdz, czy obslugujemy Twoja okolice.',
    8,
    true,
    '{}'::jsonb
  ),
  (
    'faq',
    'Czesto zadawane pytania',
    'FAQ',
    'Odpowiedzi na najczesciej zadawane pytania naszych klientow.',
    9,
    true,
    '{}'::jsonb
  ),
  (
    'contact',
    'Skontaktuj sie z nami',
    'Kontakt',
    'Masz pytanie lub chcesz zamowic usluge? Napisz do nas lub zadzwon - odpowiemy jak najszybciej!',
    10,
    true,
    '{}'::jsonb
  )
ON CONFLICT (section_key) DO NOTHING;
