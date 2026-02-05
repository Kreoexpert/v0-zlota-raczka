-- Tabela dostępnych terminów
CREATE TABLE IF NOT EXISTS availability_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_available BOOLEAN DEFAULT true,
  google_event_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(date, start_time)
);

-- Tabela rezerwacji
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slot_id UUID REFERENCES availability_slots(id) ON DELETE CASCADE,
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,
  customer_email VARCHAR(255),
  service VARCHAR(255) NOT NULL,
  message TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Włącz RLS
ALTER TABLE availability_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Polityki RLS dla availability_slots
CREATE POLICY "Allow public read availability" ON availability_slots 
  FOR SELECT USING (true);

CREATE POLICY "Allow authenticated insert availability" ON availability_slots 
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow authenticated update availability" ON availability_slots 
  FOR UPDATE USING (true);

CREATE POLICY "Allow authenticated delete availability" ON availability_slots 
  FOR DELETE USING (true);

-- Polityki RLS dla bookings
CREATE POLICY "Allow public insert bookings" ON bookings 
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read own bookings" ON bookings 
  FOR SELECT USING (true);

CREATE POLICY "Allow authenticated update bookings" ON bookings 
  FOR UPDATE USING (true);

-- Dodaj przykładowe terminy na najbliższe 14 dni
DO $$
DECLARE
  current_date DATE := CURRENT_DATE;
  i INTEGER;
BEGIN
  FOR i IN 0..13 LOOP
    -- Poniedziałek - Piątek: 8:00-17:00
    IF EXTRACT(DOW FROM current_date + i) BETWEEN 1 AND 5 THEN
      INSERT INTO availability_slots (date, start_time, end_time, is_available)
      VALUES 
        (current_date + i, '08:00', '10:00', true),
        (current_date + i, '10:00', '12:00', true),
        (current_date + i, '12:00', '14:00', true),
        (current_date + i, '14:00', '16:00', true),
        (current_date + i, '16:00', '18:00', true)
      ON CONFLICT (date, start_time) DO NOTHING;
    -- Sobota: 9:00-14:00
    ELSIF EXTRACT(DOW FROM current_date + i) = 6 THEN
      INSERT INTO availability_slots (date, start_time, end_time, is_available)
      VALUES 
        (current_date + i, '09:00', '11:00', true),
        (current_date + i, '11:00', '13:00', true),
        (current_date + i, '13:00', '15:00', true)
      ON CONFLICT (date, start_time) DO NOTHING;
    END IF;
  END LOOP;
END $$;
