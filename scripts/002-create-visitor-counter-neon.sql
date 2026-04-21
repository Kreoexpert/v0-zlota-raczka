-- Create visitor counter table (Neon)
-- Connection: NEON_DATABASE_URL

CREATE TABLE IF NOT EXISTS visitor_counter (
  id SERIAL PRIMARY KEY,
  page_path VARCHAR(255) NOT NULL DEFAULT '/',
  visit_count BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(page_path)
);

-- Insert initial counter for homepage
INSERT INTO visitor_counter (page_path, visit_count) 
VALUES ('/', 0)
ON CONFLICT (page_path) DO NOTHING;

-- Create function to increment and return visit count
CREATE OR REPLACE FUNCTION increment_visit_count(p_page_path VARCHAR DEFAULT '/')
RETURNS BIGINT AS $$
DECLARE
  new_count BIGINT;
BEGIN
  INSERT INTO visitor_counter (page_path, visit_count, updated_at)
  VALUES (p_page_path, 1, NOW())
  ON CONFLICT (page_path) 
  DO UPDATE SET 
    visit_count = visitor_counter.visit_count + 1,
    updated_at = NOW()
  RETURNING visit_count INTO new_count;
  
  RETURN new_count;
END;
$$ LANGUAGE plpgsql;
