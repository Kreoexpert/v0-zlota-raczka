-- Remove old Worcraft categories and insert Erbauer categories
DELETE FROM shop_categories;

INSERT INTO shop_categories (name, slug, description, sort_order) VALUES
  ('akumulatory i ladowarki', 'akumulatory-i-ladowarki', 'Akumulatory i ladowarki Erbauer EXT 18V', 1),
  ('wiertarki', 'wiertarki', 'Wiertarki akumulatorowe Erbauer', 2),
  ('zakretarki', 'zakretarki', 'Zakretarki udarowe i klucze Erbauer', 3),
  ('szlifierki', 'szlifierki', 'Szlifierki katowe i oscylacyjne Erbauer', 4),
  ('pilarki i ukosnice', 'pilarki-i-ukosnice', 'Pilarki tarczowe i ukosnice Erbauer', 5),
  ('pily i wyrzynarki', 'pily-i-wyrzynarki', 'Pily szablaste i wyrzynarki Erbauer', 6),
  ('gwodziarki i zszywacze', 'gwodziarki-i-zszywacze', 'Gwodziarki i zszywacze Erbauer', 7),
  ('rozne', 'rozne', 'Inne narzedzia i akcesoria Erbauer', 8);
