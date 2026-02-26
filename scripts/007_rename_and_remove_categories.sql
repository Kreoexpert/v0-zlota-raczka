-- Remove "rozne" category
DELETE FROM shop_categories WHERE slug = 'rozne';

-- Rename "gwodziarki i zszywacze" to "gwodziarki i narzedzia wielofunkcyjne"
UPDATE shop_categories
SET name = 'gwoździarki i narzędzia wielofunkcyjne'
WHERE slug = 'gwodziarki-i-zszywacze';
