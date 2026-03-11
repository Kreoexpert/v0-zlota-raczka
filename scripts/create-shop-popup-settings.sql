-- Create shop_popup_settings table for managing shop popups
CREATE TABLE IF NOT EXISTS shop_popup_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  is_enabled BOOLEAN NOT NULL DEFAULT false,
  title TEXT,
  description TEXT,
  image_url TEXT,
  button_text TEXT DEFAULT 'Przeglądaj produkty',
  button_link TEXT DEFAULT '/sklep',
  show_progress BOOLEAN DEFAULT false,
  progress_value INTEGER DEFAULT 0,
  progress_label TEXT DEFAULT 'Postęp prac',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE shop_popup_settings ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "shop_popup_settings_select_public" ON shop_popup_settings
  FOR SELECT TO public USING (true);

-- Allow authenticated users to update (for admin)
CREATE POLICY "shop_popup_settings_update_auth" ON shop_popup_settings
  FOR UPDATE TO authenticated USING (true);

-- Allow authenticated users to insert (for admin)
CREATE POLICY "shop_popup_settings_insert_auth" ON shop_popup_settings
  FOR INSERT TO authenticated WITH CHECK (true);

-- Insert default row (disabled by default)
INSERT INTO shop_popup_settings (
  is_enabled, 
  title, 
  description, 
  button_text,
  show_progress,
  progress_value,
  progress_label
) VALUES (
  false,
  'Sklep w budowie',
  'Pracujemy nad sklepem, aby dostarczyć Ci najlepsze elektronarzędzia Erbauer. Możesz już przeglądać produkty!',
  'Przeglądaj produkty',
  true,
  75,
  'Postęp prac'
);
