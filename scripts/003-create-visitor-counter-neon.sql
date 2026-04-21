-- Create visitor counter table for Neon
CREATE TABLE IF NOT EXISTS visitor_counter (
  id SERIAL PRIMARY KEY,
  page_path VARCHAR(255) NOT NULL UNIQUE,
  visit_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert initial record for homepage
INSERT INTO visitor_counter (page_path, visit_count)
VALUES ('/', 0)
ON CONFLICT (page_path) DO NOTHING;
