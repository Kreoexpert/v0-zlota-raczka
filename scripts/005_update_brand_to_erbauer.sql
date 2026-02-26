-- Update default brand from Worcraft to Erbauer
ALTER TABLE public.shop_products ALTER COLUMN brand SET DEFAULT 'Erbauer';

-- Update all existing products to Erbauer brand
UPDATE public.shop_products SET brand = 'Erbauer' WHERE brand = 'Worcraft';

-- Update category descriptions to reference Erbauer instead of Worcraft
UPDATE public.shop_categories SET description = REPLACE(description, 'Worcraft', 'Erbauer') WHERE description LIKE '%Worcraft%';
