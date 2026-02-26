-- Replace all old categories with new Erbauer categories
-- First delete all existing categories
DELETE FROM public.shop_categories;

-- Insert new Erbauer categories
INSERT INTO public.shop_categories (name, slug, description, sort_order) VALUES
  ('Akumulatory i ladowarki', 'akumulatory-i-ladowarki', 'Akumulatory i ladowarki Erbauer EXT 18V', 1),
  ('Wiertarki', 'wiertarki', 'Wiertarki akumulatorowe i udarowe Erbauer', 2),
  ('Zakretarki', 'zakretarki', 'Zakretarki udarowe Erbauer', 3),
  ('Szlifierki', 'szlifierki', 'Szlifierki katowe i mimosrodowe Erbauer', 4),
  ('Pilarki i ukosnice', 'pilarki-i-ukosnice', 'Pilarki tarczowe i ukosnice Erbauer', 5),
  ('Pily i wyrzynarki', 'pily-i-wyrzynarki', 'Pily szablaste i wyrzynarki Erbauer', 6),
  ('Gwozdziarki i zszywacze', 'gwozdziarki-i-zszywacze', 'Gwozdziarki i zszywacze akumulatorowe Erbauer', 7),
  ('Rozne', 'rozne', 'Pozostale narzedzia i akcesoria Erbauer', 8);
