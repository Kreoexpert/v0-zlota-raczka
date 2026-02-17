-- Add all Worcraft categories from the product catalog
-- First update existing categories to match exact names
UPDATE public.shop_categories SET name = 'Wiertarki', slug = 'wiertarki', description = 'Wiertarki akumulatorowe i przewodowe Worcraft' WHERE slug = 'wiertarki-wkretarki';
UPDATE public.shop_categories SET name = 'Szlifierki katowe', slug = 'szlifierki-katowe', description = 'Szlifierki katowe akumulatorowe i przewodowe Worcraft' WHERE slug = 'szlifierki-polerki';
UPDATE public.shop_categories SET name = 'Pilarki tarczowe', slug = 'pilarki-tarczowe', description = 'Pilarki tarczowe akumulatorowe i przewodowe Worcraft' WHERE slug = 'pilarki-wyrzynarki';

-- Insert all new categories
INSERT INTO public.shop_categories (name, slug, description, sort_order) VALUES
  ('Wiertarko-wkretarki', 'wiertarko-wkretarki', 'Wiertarko-wkretarki akumulatorowe Worcraft', 2),
  ('Klucze udarowe', 'klucze-udarowe', 'Klucze udarowe akumulatorowe Worcraft', 4),
  ('Zakretarki udarowe', 'zakretarki-udarowe', 'Zakretarki udarowe akumulatorowe Worcraft', 5),
  ('Mlotowiertarki', 'mlotowiertarki', 'Mlotowiertarki akumulatorowe i przewodowe Worcraft', 6),
  ('Wyrzynarki', 'wyrzynarki', 'Wyrzynarki akumulatorowe i przewodowe Worcraft', 7),
  ('Pily szablaste', 'pily-szablaste', 'Pily szablaste akumulatorowe Worcraft', 8),
  ('Ukosnice', 'ukosnice', 'Ukosnice i pilarki ukosowe Worcraft', 10),
  ('Pily stolowe', 'pily-stolowe', 'Pily stolowe Worcraft', 11),
  ('Szlifierki mimosrodowe', 'szlifierki-mimosrodowe', 'Szlifierki mimosrodowe Worcraft', 12),
  ('Szlifierki oscylacyjne', 'szlifierki-oscylacyjne', 'Szlifierki oscylacyjne Worcraft', 13),
  ('Polerki', 'polerki', 'Polerki akumulatorowe i przewodowe Worcraft', 14),
  ('Strugi', 'strugi', 'Strugi elektryczne Worcraft', 15),
  ('Frezarki', 'frezarki', 'Frezarki gorne Worcraft', 16),
  ('Opalarki', 'opalarki', 'Opalarki elektryczne Worcraft', 17),
  ('Szlifierki do gipsu', 'szlifierki-do-gipsu', 'Szlifierki do gipsu i scian Worcraft', 18),
  ('Narzedzia wielofunkcyjne', 'narzedzia-wielofunkcyjne', 'Narzedzia wielofunkcyjne (multi-tool) Worcraft', 19),
  ('Mieszarki', 'mieszarki', 'Mieszarki do zapraw i farb Worcraft', 20),
  ('Odkurzacze', 'odkurzacze', 'Odkurzacze warsztatowe i budowlane Worcraft', 21),
  ('Kompresory', 'kompresory', 'Kompresory Worcraft', 22),
  ('Gwoździarki i zszywacze', 'gwoździarki-zszywacze', 'Gwoździarki i zszywacze akumulatorowe Worcraft', 23),
  ('Nitownice', 'nitownice', 'Nitownice akumulatorowe Worcraft', 24),
  ('Pistolety', 'pistolety', 'Pistolety do kleju i silikonu Worcraft', 25),
  ('Spawarki', 'spawarki', 'Spawarki inwertorowe Worcraft', 26),
  ('Latarki i lampy', 'latarki-lampy', 'Latarki i lampy robocze akumulatorowe Worcraft', 27)
ON CONFLICT (slug) DO NOTHING;
