-- Add invoice/billing fields to shop_orders
ALTER TABLE shop_orders
ADD COLUMN IF NOT EXISTS invoice_requested boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS invoice_company_name text,
ADD COLUMN IF NOT EXISTS invoice_nip text,
ADD COLUMN IF NOT EXISTS invoice_address text,
ADD COLUMN IF NOT EXISTS invoice_city text,
ADD COLUMN IF NOT EXISTS invoice_postal_code text;
