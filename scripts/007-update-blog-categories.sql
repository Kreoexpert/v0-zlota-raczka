-- Update blog_posts category constraint to include new categories
-- First drop the old constraint
ALTER TABLE public.blog_posts DROP CONSTRAINT IF EXISTS blog_posts_category_check;

-- Add new constraint with updated categories
ALTER TABLE public.blog_posts 
ADD CONSTRAINT blog_posts_category_check 
CHECK (category IN ('poradnik', 'aktualnosci', 'porady', 'realizacje', 'hydraulika', 'elektryka', 'remonty', 'ogrzewanie'));

-- Update any existing posts with old categories to a valid new category
UPDATE public.blog_posts 
SET category = 'porady' 
WHERE category NOT IN ('poradnik', 'aktualnosci', 'porady', 'realizacje', 'hydraulika', 'elektryka', 'remonty', 'ogrzewanie');
