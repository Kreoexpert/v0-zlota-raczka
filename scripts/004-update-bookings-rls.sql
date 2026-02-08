-- Allow anyone to read booking times for availability checking
-- This lets the terminy page check which time slots are already booked
DROP POLICY IF EXISTS "Allow public read booking times" ON bookings;
CREATE POLICY "Allow public read booking times" ON bookings
  FOR SELECT
  USING (true);
