-- Add Apaczka shipping fields to shop_orders
ALTER TABLE shop_orders ADD COLUMN IF NOT EXISTS apaczka_order_id TEXT;
ALTER TABLE shop_orders ADD COLUMN IF NOT EXISTS apaczka_waybill_number TEXT;
ALTER TABLE shop_orders ADD COLUMN IF NOT EXISTS apaczka_tracking_url TEXT;
ALTER TABLE shop_orders ADD COLUMN IF NOT EXISTS apaczka_status TEXT;
ALTER TABLE shop_orders ADD COLUMN IF NOT EXISTS apaczka_service_id TEXT;
ALTER TABLE shop_orders ADD COLUMN IF NOT EXISTS package_weight NUMERIC(6,2);
ALTER TABLE shop_orders ADD COLUMN IF NOT EXISTS package_length NUMERIC(6,2);
ALTER TABLE shop_orders ADD COLUMN IF NOT EXISTS package_width NUMERIC(6,2);
ALTER TABLE shop_orders ADD COLUMN IF NOT EXISTS package_height NUMERIC(6,2);
