-- Add preferred_date and preferred_time columns to bookings table
ALTER TABLE bookings 
ADD COLUMN IF NOT EXISTS preferred_date DATE,
ADD COLUMN IF NOT EXISTS preferred_time TEXT;

-- Make slot_id optional (nullable)
ALTER TABLE bookings 
ALTER COLUMN slot_id DROP NOT NULL;

-- Update RLS policy to allow inserts with new fields
DROP POLICY IF EXISTS "Anyone can insert bookings" ON bookings;
CREATE POLICY "Anyone can insert bookings" ON bookings
  FOR INSERT
  WITH CHECK (true);
