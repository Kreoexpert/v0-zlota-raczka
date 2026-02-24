-- Fix Polish diacritical marks in page_sections table
-- Also update location from Kraków to Warszawa for local SEO

UPDATE page_sections SET
  title = 'Złota Rączka Warszawa',
  description = 'Profesjonalne usługi remontowo-wykończeniowe w Warszawie i okolicach.'
WHERE section_key = 'hero';

UPDATE page_sections SET
  title = 'Nasze usługi',
  description = 'Oferujemy szeroki zakres usług remontowo-wykończeniowych.'
WHERE section_key = 'services';

UPDATE page_sections SET
  title = 'Remonty łazienek i układanie płytek',
  description = 'Specjalizujemy się w remontach łazienek bez skuwania płytek oraz profesjonalnym układaniu płytek ceramicznych i gresowych.'
WHERE section_key = 'bathroom';

UPDATE page_sections SET
  title = 'Ogrzewanie na podczerwień',
  description = 'Nowoczesne panele grzewcze na podczerwień - energooszczędne i zdrowe ciepło.'
WHERE section_key = 'infrared';

UPDATE page_sections SET
  description = 'Poznaj powody, dla których klienci nam ufają.'
WHERE section_key = 'whyus';

UPDATE page_sections SET
  title = 'Porównaj metody',
  description = 'Zobacz różnice między tradycyjnym remontem a naszym podejściem.'
WHERE section_key = 'compare';

UPDATE page_sections SET
  description = 'Poznaj nasz sprawdzony proces realizacji zleceń.'
WHERE section_key = 'howwework';

UPDATE page_sections SET
  title = 'Obszar działania',
  description = 'Działamy na terenie Warszawy i okolic.'
WHERE section_key = 'servicearea';

UPDATE page_sections SET
  title = 'Często zadawane pytania',
  description = 'Odpowiedzi na najczęściej zadawane pytania.'
WHERE section_key = 'faq';

UPDATE page_sections SET
  description = 'Skontaktuj się z nami, aby umówić wizytę.'
WHERE section_key = 'contact';
