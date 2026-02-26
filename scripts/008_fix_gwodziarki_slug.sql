-- Fix slug for gwodziarki category to match the code
UPDATE shop_categories
SET slug = 'gwodziarki-i-narzedzia-wielofunkcyjne'
WHERE slug = 'gwodziarki-i-zszywacze';
