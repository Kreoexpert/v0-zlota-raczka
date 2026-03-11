-- Add InPost paczkomat data columns to shop_orders
ALTER TABLE shop_orders
ADD COLUMN IF NOT EXISTS inpost_point_name TEXT,
ADD COLUMN IF NOT EXISTS inpost_point_address TEXT,
ADD COLUMN IF NOT EXISTS inpost_point_city TEXT,
ADD COLUMN IF NOT EXISTS shipping_option_id TEXT,
ADD COLUMN IF NOT EXISTS shipping_option_name TEXT;

-- Add comment to explain the columns
COMMENT ON COLUMN shop_orders.inpost_point_name IS 'Nazwa paczkomatu InPost (np. WAW123M)';
COMMENT ON COLUMN shop_orders.inpost_point_address IS 'Adres paczkomatu InPost';
COMMENT ON COLUMN shop_orders.inpost_point_city IS 'Miasto paczkomatu InPost';
COMMENT ON COLUMN shop_orders.shipping_option_id IS 'ID opcji wysylki (np. inpost-pp-mala)';
COMMENT ON COLUMN shop_orders.shipping_option_name IS 'Nazwa opcji wysylki (np. Paczkomat-Paczkomat Mala)';
