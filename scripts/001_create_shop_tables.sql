-- Create shop_categories table
CREATE TABLE IF NOT EXISTS public.shop_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.shop_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "shop_categories_select_public" ON public.shop_categories
  FOR SELECT USING (true);
CREATE POLICY "shop_categories_insert_auth" ON public.shop_categories
  FOR INSERT WITH CHECK (true);
CREATE POLICY "shop_categories_update_auth" ON public.shop_categories
  FOR UPDATE USING (true);
CREATE POLICY "shop_categories_delete_auth" ON public.shop_categories
  FOR DELETE USING (true);

-- Create shop_products table
CREATE TABLE IF NOT EXISTS public.shop_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES public.shop_categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  full_description TEXT,
  price NUMERIC NOT NULL,
  original_price NUMERIC,
  images TEXT[] DEFAULT '{}',
  specifications JSONB DEFAULT '{}',
  is_available BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  brand TEXT DEFAULT 'Worcraft',
  model TEXT,
  voltage TEXT,
  power TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.shop_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "shop_products_select_public" ON public.shop_products
  FOR SELECT USING (true);
CREATE POLICY "shop_products_insert_auth" ON public.shop_products
  FOR INSERT WITH CHECK (true);
CREATE POLICY "shop_products_update_auth" ON public.shop_products
  FOR UPDATE USING (true);
CREATE POLICY "shop_products_delete_auth" ON public.shop_products
  FOR DELETE USING (true);

-- Create shop_orders table
CREATE TABLE IF NOT EXISTS public.shop_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE,
  stripe_session_id TEXT,
  stripe_payment_intent TEXT,
  status TEXT DEFAULT 'pending',
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  shipping_address TEXT,
  shipping_city TEXT,
  shipping_postal_code TEXT,
  items JSONB NOT NULL DEFAULT '[]',
  subtotal NUMERIC NOT NULL DEFAULT 0,
  shipping_cost NUMERIC NOT NULL DEFAULT 0,
  total NUMERIC NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.shop_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "shop_orders_select_auth" ON public.shop_orders
  FOR SELECT USING (true);
CREATE POLICY "shop_orders_insert_public" ON public.shop_orders
  FOR INSERT WITH CHECK (true);
CREATE POLICY "shop_orders_update_auth" ON public.shop_orders
  FOR UPDATE USING (true);
