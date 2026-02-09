-- Drop old category constraint and add updated one with all categories
ALTER TABLE blog_posts DROP CONSTRAINT IF EXISTS blog_posts_category_check;

ALTER TABLE blog_posts ADD CONSTRAINT blog_posts_category_check
  CHECK (category IN ('poradnik', 'aktualnosci', 'porady', 'realizacje', 'hydraulika', 'elektryka', 'remonty', 'ogrzewanie'));
