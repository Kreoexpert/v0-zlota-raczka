-- Add panels section to page_sections if it doesn't exist
-- First, shift sort_order for all sections that come after bathroom (sort_order > 3)
UPDATE page_sections
SET sort_order = sort_order + 1,
    updated_at = now()
WHERE sort_order >= 4
  AND section_key != 'panels';

-- Insert the panels section
INSERT INTO page_sections (id, section_key, title, subtitle, description, is_visible, sort_order, updated_at)
VALUES (
  gen_random_uuid(),
  'panels',
  'Panele podłogowe, ścienne i okładziny',
  'Podłogi i ściany',
  'Układamy panele podłogowe i ścienne oraz montujemy nowoczesne okładziny ścienne do łazienek, kuchni i pomieszczeń mieszkalnych. Doradzamy w wyborze materiału i technologii montażu.',
  true,
  4,
  now()
)
ON CONFLICT (section_key) DO NOTHING;

-- Update the bathroom section title and description
UPDATE page_sections
SET title = 'Remonty łazienek',
    subtitle = 'Kompleksowe remonty',
    description = 'Wykonujemy kompleksowe remonty łazienek - od prac instalacyjnych hydraulicznych i elektrycznych, przez układanie gresu i płytek, aż po pełne wykończenie. Oferujemy również szybkie metamorfozy łazienek bez skuwania płytek.',
    updated_at = now()
WHERE section_key = 'bathroom';
