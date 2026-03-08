-- Update hero section in page_sections table
UPDATE page_sections 
SET 
  title = 'Złota Rączka profesjonalne remonty łazienek',
  subtitle = 'Działamy w Warszawie i okolicach',
  description = 'Zamienimy Twoją łazienkę w luksusowe prywatne spa. Profesjonalne projektowanie, najwyższej jakości materiały i wykończenie pod klucz. Gwarancja na wszystkie prace i dokonamy remontu bez stresu i bałaganu.',
  updated_at = NOW()
WHERE section_key = 'hero';
