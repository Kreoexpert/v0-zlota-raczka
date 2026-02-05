-- =====================================================
-- TABELE DLA BLOGA, OPINII, KLIENTÓW I PROGRAMU LOJALNOŚCIOWEGO
-- =====================================================

-- =====================================================
-- 1. PROFILE UŻYTKOWNIKÓW (STREFA KLIENTA)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  postal_code TEXT,
  loyalty_points INTEGER DEFAULT 0,
  total_spent DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE USING (auth.uid() = id);

-- Trigger do automatycznego tworzenia profilu po rejestracji
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, phone)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', NULL),
    COALESCE(NEW.raw_user_meta_data ->> 'phone', NULL)
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- =====================================================
-- 2. ZLECENIA KLIENTÓW (HISTORIA ZLECEŃ)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  order_number TEXT UNIQUE NOT NULL,
  service_type TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'nowe' CHECK (status IN ('nowe', 'w_realizacji', 'zakonczone', 'anulowane')),
  scheduled_date DATE,
  scheduled_time TEXT,
  address TEXT,
  city TEXT,
  price DECIMAL(10,2),
  loyalty_points_earned INTEGER DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_orders_user_id ON public.orders(user_id);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_orders_created_at ON public.orders(created_at DESC);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "orders_select_own" ON public.orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "orders_insert_own" ON public.orders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "orders_update_own" ON public.orders FOR UPDATE USING (auth.uid() = user_id);

-- Funkcja do generowania numeru zlecenia
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
  NEW.order_number := 'ZR-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_order_number ON public.orders;
CREATE TRIGGER set_order_number
  BEFORE INSERT ON public.orders
  FOR EACH ROW
  WHEN (NEW.order_number IS NULL)
  EXECUTE FUNCTION generate_order_number();

-- =====================================================
-- 3. BLOG / PORADNIK
-- =====================================================
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image TEXT,
  category TEXT DEFAULT 'poradnik' CHECK (category IN ('poradnik', 'aktualnosci', 'porady', 'realizacje')),
  tags TEXT[],
  author TEXT DEFAULT 'Złota Rączka',
  is_published BOOLEAN DEFAULT FALSE,
  views_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  published_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_blog_posts_slug ON public.blog_posts(slug);
CREATE INDEX idx_blog_posts_category ON public.blog_posts(category);
CREATE INDEX idx_blog_posts_published ON public.blog_posts(is_published, published_at DESC);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

-- Każdy może czytać opublikowane posty
CREATE POLICY "blog_posts_select_published" ON public.blog_posts 
  FOR SELECT USING (is_published = TRUE);

-- Tylko zalogowani użytkownicy (admin) mogą zarządzać postami
CREATE POLICY "blog_posts_all_authenticated" ON public.blog_posts 
  FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

-- =====================================================
-- 4. OPINIE / RECENZJE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  order_id UUID REFERENCES public.orders(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL,
  author_email TEXT,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT,
  content TEXT NOT NULL,
  service_type TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  is_approved BOOLEAN DEFAULT FALSE,
  is_featured BOOLEAN DEFAULT FALSE,
  admin_response TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_reviews_approved ON public.reviews(is_approved, created_at DESC);
CREATE INDEX idx_reviews_featured ON public.reviews(is_featured);
CREATE INDEX idx_reviews_rating ON public.reviews(rating);
CREATE INDEX idx_reviews_user_id ON public.reviews(user_id);

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Każdy może czytać zatwierdzone opinie (publiczne)
CREATE POLICY "reviews_select_approved" ON public.reviews 
  FOR SELECT USING (is_approved = TRUE);

-- Anonimowi mogą dodawać opinie
CREATE POLICY "reviews_insert_anon" ON public.reviews 
  FOR INSERT TO anon WITH CHECK (TRUE);

-- Zalogowani mogą dodawać opinie
CREATE POLICY "reviews_insert_authenticated" ON public.reviews 
  FOR INSERT TO authenticated WITH CHECK (TRUE);

-- Użytkownicy mogą widzieć swoje opinie
CREATE POLICY "reviews_select_own" ON public.reviews 
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- Admin może wszystko (authenticated users)
CREATE POLICY "reviews_all_admin" ON public.reviews 
  FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

-- Anonimowi mogą czytać wszystkie opinie (dla panelu admina)
CREATE POLICY "reviews_select_all_anon" ON public.reviews 
  FOR SELECT TO anon USING (TRUE);

-- Anonimowi mogą aktualizować opinie (dla panelu admina)
CREATE POLICY "reviews_update_anon" ON public.reviews 
  FOR UPDATE TO anon USING (TRUE) WITH CHECK (TRUE);

-- Anonimowi mogą usuwać opinie (dla panelu admina)
CREATE POLICY "reviews_delete_anon" ON public.reviews 
  FOR DELETE TO anon USING (TRUE);

-- =====================================================
-- 5. PROGRAM LOJALNOŚCIOWY - HISTORIA PUNKTÓW
-- =====================================================
CREATE TABLE IF NOT EXISTS public.loyalty_transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  order_id UUID REFERENCES public.orders(id) ON DELETE SET NULL,
  points INTEGER NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('earned', 'redeemed', 'bonus', 'expired')),
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_loyalty_transactions_user_id ON public.loyalty_transactions(user_id);
CREATE INDEX idx_loyalty_transactions_type ON public.loyalty_transactions(type);

ALTER TABLE public.loyalty_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "loyalty_select_own" ON public.loyalty_transactions 
  FOR SELECT USING (auth.uid() = user_id);

-- =====================================================
-- 6. NAGRODY / KUPONY LOJALNOŚCIOWE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.loyalty_rewards (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  points_required INTEGER NOT NULL,
  discount_type TEXT CHECK (discount_type IN ('percentage', 'fixed')),
  discount_value DECIMAL(10,2),
  is_active BOOLEAN DEFAULT TRUE,
  valid_until TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.loyalty_rewards ENABLE ROW LEVEL SECURITY;

CREATE POLICY "loyalty_rewards_select_all" ON public.loyalty_rewards 
  FOR SELECT USING (is_active = TRUE);

-- =====================================================
-- 7. WYKORZYSTANE NAGRODY PRZEZ UŻYTKOWNIKÓW
-- =====================================================
CREATE TABLE IF NOT EXISTS public.user_rewards (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  reward_id UUID REFERENCES public.loyalty_rewards(id) ON DELETE SET NULL,
  code TEXT UNIQUE NOT NULL,
  is_used BOOLEAN DEFAULT FALSE,
  used_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_user_rewards_user_id ON public.user_rewards(user_id);
CREATE INDEX idx_user_rewards_code ON public.user_rewards(code);

ALTER TABLE public.user_rewards ENABLE ROW LEVEL SECURITY;

CREATE POLICY "user_rewards_select_own" ON public.user_rewards 
  FOR SELECT USING (auth.uid() = user_id);

-- =====================================================
-- 8. FUNKCJA DO AKTUALIZACJI PUNKTÓW LOJALNOŚCIOWYCH
-- =====================================================
CREATE OR REPLACE FUNCTION update_loyalty_points()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.type = 'earned' OR NEW.type = 'bonus' THEN
    UPDATE public.profiles 
    SET loyalty_points = loyalty_points + NEW.points,
        updated_at = NOW()
    WHERE id = NEW.user_id;
  ELSIF NEW.type = 'redeemed' OR NEW.type = 'expired' THEN
    UPDATE public.profiles 
    SET loyalty_points = GREATEST(0, loyalty_points - ABS(NEW.points)),
        updated_at = NOW()
    WHERE id = NEW.user_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_loyalty_transaction ON public.loyalty_transactions;
CREATE TRIGGER on_loyalty_transaction
  AFTER INSERT ON public.loyalty_transactions
  FOR EACH ROW
  EXECUTE FUNCTION update_loyalty_points();

-- =====================================================
-- 9. FUNKCJA DO GENEROWANIA KODU NAGRODY
-- =====================================================
CREATE OR REPLACE FUNCTION generate_reward_code()
RETURNS TRIGGER AS $$
BEGIN
  NEW.code := 'ZR-' || UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 8));
  NEW.expires_at := COALESCE(NEW.expires_at, NOW() + INTERVAL '30 days');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_reward_code ON public.user_rewards;
CREATE TRIGGER set_reward_code
  BEFORE INSERT ON public.user_rewards
  FOR EACH ROW
  WHEN (NEW.code IS NULL)
  EXECUTE FUNCTION generate_reward_code();

-- =====================================================
-- 10. PRZYKŁADOWE NAGRODY LOJALNOŚCIOWE
-- =====================================================
INSERT INTO public.loyalty_rewards (name, description, points_required, discount_type, discount_value) VALUES
  ('5% rabatu', 'Zniżka 5% na następną usługę', 100, 'percentage', 5),
  ('10% rabatu', 'Zniżka 10% na następną usługę', 200, 'percentage', 10),
  ('50 zł zniżki', 'Rabat 50 zł na usługę powyżej 200 zł', 300, 'fixed', 50),
  ('15% rabatu', 'Zniżka 15% na dowolną usługę', 400, 'percentage', 15),
  ('100 zł zniżki', 'Rabat 100 zł na usługę powyżej 400 zł', 500, 'fixed', 100),
  ('Darmowa wizyta serwisowa', 'Bezpłatna wizyta diagnostyczna', 600, 'fixed', 150)
ON CONFLICT DO NOTHING;

-- =====================================================
-- 11. PRZYKŁADOWE POSTY BLOGOWE
-- =====================================================
INSERT INTO public.blog_posts (slug, title, excerpt, content, category, tags, is_published, published_at) VALUES
  (
    'jak-uniknac-awarii-hydraulicznych-w-zimie',
    'Jak uniknąć awarii hydraulicznych w zimie?',
    'Poznaj 5 prostych sposobów na zabezpieczenie instalacji wodnej przed mrozem.',
    E'# Jak uniknąć awarii hydraulicznych w zimie?\n\nZima to okres, w którym instalacje wodne są szczególnie narażone na uszkodzenia. Oto 5 kluczowych kroków:\n\n## 1. Izolacja rur\nZabezpiecz rury w nieogrzewanych pomieszczeniach specjalną pianką izolacyjną.\n\n## 2. Utrzymuj temperaturę\nNie obniżaj temperatury w domu poniżej 15°C, nawet gdy wyjeżdżasz.\n\n## 3. Odkręcaj krany zewnętrzne\nPrzed zimą odetnij dopływ wody do kranów zewnętrznych i spuść z nich wodę.\n\n## 4. Sprawdź uszczelnienia\nUpewnij się, że wszystkie połączenia są szczelne.\n\n## 5. Regularne przeglądy\nZamów profesjonalny przegląd instalacji przed sezonem zimowym.\n\n**Potrzebujesz pomocy? Skontaktuj się z nami!**',
    'poradnik',
    ARRAY['hydraulika', 'zima', 'porady', 'awarie'],
    TRUE,
    NOW() - INTERVAL '5 days'
  ),
  (
    'montaz-mebli-ikea-porady',
    'Montaż mebli IKEA - 7 porad od profesjonalisty',
    'Dowiedz się jak sprawnie i bezpiecznie zmontować meble z IKEA.',
    E'# Montaż mebli IKEA - porady od profesjonalisty\n\nMontaż mebli z IKEA może być prosty, jeśli zastosujesz się do kilku zasad:\n\n## 1. Sprawdź zawartość paczki\nPrzed rozpoczęciem upewnij się, że masz wszystkie elementy.\n\n## 2. Przygotuj narzędzia\nPotrzebujesz: wkrętarki, młotka, poziomnicy i taśmy mierniczej.\n\n## 3. Nie dokręcaj śrub do końca\nNa początku wszystkie śruby dokręcaj tylko lekko - finalne dokręcenie na końcu.\n\n## 4. Pracuj na miękkiej powierzchni\nChroń podłogę i elementy mebli przed zarysowaniami.\n\n## 5. Nie spiesz się\nPośpiech to główna przyczyna błędów przy montażu.\n\n## 6. Przymocuj do ściany\nSzafy i regały zawsze mocuj do ściany dla bezpieczeństwa.\n\n## 7. Skorzystaj z pomocy\nPrzy większych meblach poproś kogoś o pomoc.\n\n**Nie masz czasu? Zamów profesjonalny montaż!**',
    'poradnik',
    ARRAY['montaż', 'meble', 'IKEA', 'porady'],
    TRUE,
    NOW() - INTERVAL '3 days'
  ),
  (
    'jak-wybrac-dobrego-elektryka',
    'Jak wybrać dobrego elektryka? Na co zwrócić uwagę?',
    'Praktyczny przewodnik po wyborze rzetelnego specjalisty od instalacji elektrycznych.',
    E'# Jak wybrać dobrego elektryka?\n\nWybór odpowiedniego elektryka to kluczowa decyzja dla bezpieczeństwa Twojego domu.\n\n## Certyfikaty i uprawnienia\nSprawdź, czy elektryk posiada aktualne uprawnienia SEP.\n\n## Doświadczenie\nPytaj o doświadczenie w podobnych projektach.\n\n## Opinie klientów\nCzytaj recenzje i proś o referencje.\n\n## Wycena na piśmie\nZawsze żądaj pisemnej wyceny przed rozpoczęciem prac.\n\n## Gwarancja\nUpewnij się, że otrzymasz gwarancję na wykonane prace.\n\n## Ubezpieczenie\nProfesjonalista powinien mieć ubezpieczenie OC.\n\n**W Złotej Rączce spełniamy wszystkie te kryteria!**',
    'porady',
    ARRAY['elektryka', 'porady', 'bezpieczeństwo', 'wybór fachowca'],
    TRUE,
    NOW() - INTERVAL '1 day'
  )
ON CONFLICT (slug) DO NOTHING;
