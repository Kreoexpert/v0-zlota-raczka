-- Add images column to shop_products (array of image URLs)
ALTER TABLE shop_products
ADD COLUMN IF NOT EXISTS images text[] DEFAULT '{}';
