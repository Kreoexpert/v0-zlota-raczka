-- Seed shop categories
INSERT INTO public.shop_categories (name, slug, description, sort_order) VALUES
  ('Wiertarki i wkretarki', 'wiertarki-wkretarki', 'Wiertarki udarowe, wkretarki akumulatorowe i przewodowe marki Worcraft', 1),
  ('Szlifierki i polerki', 'szlifierki-polerki', 'Szlifierki katowe, oscylacyjne, polerki i narzedzia do szlifowania', 2),
  ('Pilarki i wyrzynarki', 'pilarki-wyrzynarki', 'Pilarki tarczowe, wyrzynarki, pilarki szablaste do drewna i metalu', 3)
ON CONFLICT (slug) DO NOTHING;

-- Seed products: Wiertarki i wkretarki
INSERT INTO public.shop_products (category_id, name, slug, description, full_description, price, original_price, specifications, is_available, is_featured, model, voltage, power) VALUES
(
  (SELECT id FROM public.shop_categories WHERE slug = 'wiertarki-wkretarki'),
  'Worcraft CHD-S20Li Wkretarka akumulatorowa 20V',
  'worcraft-chd-s20li',
  'Kompaktowa wkretarka akumulatorowa 20V z akumulatorem Li-Ion 2.0Ah. Idealna do prac montazowych.',
  'Worcraft CHD-S20Li to niezawodna wkretarka akumulatorowa z serii 20V Li-Ion. Wyposarzona w bezudarowy uchwyt szybkomocujacy 10mm, 2-biegowa skrzynia biegow i regulacja momentu obrotowego w 18+1 pozycjach. Ergonomiczny uchwyt z miekka nakladka gumowa zapewnia komfort pracy. W zestawie: akumulator 2.0Ah, ladowarka szybka, walizka transportowa.',
  279.00,
  329.00,
  '{"Napiecie": "20V", "Akumulator": "Li-Ion 2.0Ah", "Uchwyt": "10mm szybkomocujacy", "Biegi": "2", "Moment obrotowy": "35Nm", "Obroty": "0-400 / 0-1500 obr/min", "Waga": "1.3 kg", "W zestawie": "akumulator, ladowarka, walizka"}',
  true,
  true,
  'CHD-S20Li',
  '20V',
  '35Nm'
),
(
  (SELECT id FROM public.shop_categories WHERE slug = 'wiertarki-wkretarki'),
  'Worcraft CHD-20V Wiertarko-wkretarka udarowa',
  'worcraft-chd-20v-udarowa',
  'Wiertarko-wkretarka udarowa 20V z akumulatorem 4.0Ah. Do wiercenia w betonie, metalu i drewnie.',
  'Worcraft CHD-20V to potezna wiertarko-wkretarka udarowa z serii ONE FOR ALL 20V. Tryb udarowy pozwala na wiercenie w betonie i cegle. 3-funkcyjna: wiercenie, wiercenie z udarem, wkrecanie. Uchwyt metalowy 13mm. Akumulator 4.0Ah zapewnia dlugi czas pracy. W zestawie: akumulator 4.0Ah, ladowarka, zestaw bitow, walizka.',
  449.00,
  NULL,
  '{"Napiecie": "20V", "Akumulator": "Li-Ion 4.0Ah", "Uchwyt": "13mm metalowy", "Biegi": "2", "Moment obrotowy": "50Nm", "Obroty": "0-450 / 0-1700 obr/min", "Udary": "0-6800 / 0-25500 ud/min", "Waga": "1.8 kg", "W zestawie": "akumulator 4.0Ah, ladowarka, bity, walizka"}',
  true,
  true,
  'CHD-20V',
  '20V',
  '50Nm'
),
(
  (SELECT id FROM public.shop_categories WHERE slug = 'wiertarki-wkretarki'),
  'Worcraft CID-S20Li Wkretarka udarowa',
  'worcraft-cid-s20li',
  'Wkretarka udarowa 20V z momentem 160Nm. Idealna do ciezkich prac montazowych i demontazowych.',
  'Worcraft CID-S20Li to wkretarka udarowa o wysokim momencie obrotowym 160Nm. Bezszczotkowy mechanizm udarowy zapewnia efektywne wkrecanie nawet w najtwardszych materialach. Kompaktowa budowa i mala waga sprawiaja, ze jest wygodna w dlugotrwalym uzyciu. W zestawie: akumulator 2.0Ah, ladowarka.',
  329.00,
  NULL,
  '{"Napiecie": "20V", "Akumulator": "Li-Ion 2.0Ah", "Uchwyt": "1/4 cal hex", "Moment obrotowy": "160Nm", "Obroty": "0-2800 obr/min", "Udary": "0-3600 ud/min", "Waga": "1.1 kg", "W zestawie": "akumulator 2.0Ah, ladowarka"}',
  true,
  false,
  'CID-S20Li',
  '20V',
  '160Nm'
)
ON CONFLICT (slug) DO NOTHING;

-- Seed products: Szlifierki i polerki
INSERT INTO public.shop_products (category_id, name, slug, description, full_description, price, original_price, specifications, is_available, is_featured, model, voltage, power) VALUES
(
  (SELECT id FROM public.shop_categories WHERE slug = 'szlifierki-polerki'),
  'Worcraft CAG-S20Li Szlifierka katowa 20V 125mm',
  'worcraft-cag-s20li-125',
  'Akumulatorowa szlifierka katowa 125mm 20V. Do ciecia i szlifowania metalu, kamienia i ceramiki.',
  'Worcraft CAG-S20Li to akumulatorowa szlifierka katowa z tarcza 125mm z serii 20V Li-Ion. Mocny silnik bezobslugowy zapewnia obroty 8500 obr/min. Wlacznik bezpieczenstwa zapobiega przypadkowemu uruchomieniu. Boczna raczka montowana z lewej lub prawej strony. Idealna do ciecia i szlifowania metalu, kamienia, plyt ceramicznych.',
  359.00,
  399.00,
  '{"Napiecie": "20V", "Akumulator": "Li-Ion 4.0Ah", "Srednica tarczy": "125mm", "Obroty": "8500 obr/min", "Wrzeciono": "M14", "Waga": "2.1 kg", "W zestawie": "akumulator 4.0Ah, ladowarka, oslona, raczka boczna, klucz"}',
  true,
  true,
  'CAG-S20Li',
  '20V',
  '8500 obr/min'
),
(
  (SELECT id FROM public.shop_categories WHERE slug = 'szlifierki-polerki'),
  'Worcraft AG-230 Szlifierka katowa 230mm 2400W',
  'worcraft-ag-230-2400w',
  'Profesjonalna szlifierka katowa 230mm o mocy 2400W. Do ciezkich prac ciecia i szlifowania.',
  'Worcraft AG-230 to profesjonalna szlifierka katowa z tarcza 230mm i silnikiem 2400W. Idealny wybor do ciezkich prac budowlanych - ciecie stalowych profili, pretow zbrojeniowych, plytek klinkierowych. Miekki start (soft start) chroni instalacje elektryczna i przedluza zywotnosc narzedzia. Regulacja obrotow pozwala dostosowac predkosc do materialu.',
  389.00,
  NULL,
  '{"Moc": "2400W", "Napiecie": "230V AC", "Srednica tarczy": "230mm", "Obroty": "6000 obr/min", "Wrzeciono": "M14", "Miekki start": "Tak", "Waga": "5.6 kg", "W zestawie": "oslona, raczka boczna, klucz"}',
  true,
  false,
  'AG-230',
  '230V',
  '2400W'
),
(
  (SELECT id FROM public.shop_categories WHERE slug = 'szlifierki-polerki'),
  'Worcraft COS-S20Li Szlifierka oscylacyjna 20V',
  'worcraft-cos-s20li',
  'Akumulatorowa szlifierka oscylacyjna 20V do szlifowania drewna i wykanczan.',
  'Worcraft COS-S20Li to akumulatorowa szlifierka oscylacyjna z podkadka szlifierska 140x100mm. Oscylacja 11000 osc/min zapewnia szybkie i dokladne szlifowanie powierzchni drewnianych i lakierowanych. System odpylania z workiem zbiera pyl. Idealna do prac wykanczeniowych i renowacyjnych.',
  249.00,
  NULL,
  '{"Napiecie": "20V", "Akumulator": "Li-Ion 2.0Ah", "Podkladka": "140x100mm", "Oscylacja": "11000 osc/min", "Odpylanie": "worek na pyl", "Waga": "1.4 kg", "W zestawie": "akumulator 2.0Ah, ladowarka, papier scierny x3, worek"}',
  true,
  false,
  'COS-S20Li',
  '20V',
  '11000 osc/min'
)
ON CONFLICT (slug) DO NOTHING;

-- Seed products: Pilarki i wyrzynarki
INSERT INTO public.shop_products (category_id, name, slug, description, full_description, price, original_price, specifications, is_available, is_featured, model, voltage, power) VALUES
(
  (SELECT id FROM public.shop_categories WHERE slug = 'pilarki-wyrzynarki'),
  'Worcraft CCS-S20Li Pilarka tarczowa 20V 165mm',
  'worcraft-ccs-s20li-165',
  'Akumulatorowa pilarka tarczowa 20V z tarcza 165mm. Do ciecia drewna, plyty, laminatu.',
  'Worcraft CCS-S20Li to akumulatorowa pilarka tarczowa z tarcza 165mm. Maksymalna glebokosc ciecia 54mm przy 90 stopniach i 36mm przy 45 stopniach. Prowadnica laserowa wskazuje linie ciecia. Silnik bezszczotkowy zapewnia wysoka wydajnosc i dlugi czas pracy na jednym ladowaniu. Szybka wymiana tarczy bez narzedzi.',
  499.00,
  549.00,
  '{"Napiecie": "20V", "Akumulator": "Li-Ion 4.0Ah", "Srednica tarczy": "165mm", "Glebokosc ciecia 90°": "54mm", "Glebokosc ciecia 45°": "36mm", "Obroty": "4500 obr/min", "Laser": "Tak", "Waga": "3.2 kg", "W zestawie": "akumulator 4.0Ah, ladowarka, tarcza, prowadnica, walizka"}',
  true,
  true,
  'CCS-S20Li',
  '20V',
  '4500 obr/min'
),
(
  (SELECT id FROM public.shop_categories WHERE slug = 'pilarki-wyrzynarki'),
  'Worcraft CJS-S20Li Wyrzynarka 20V',
  'worcraft-cjs-s20li',
  'Akumulatorowa wyrzynarka 20V z regulacja obrotow. Do precyzyjnego ciecia drewna, metalu i plastiku.',
  'Worcraft CJS-S20Li to akumulatorowa wyrzynarka z serii 20V Li-Ion. Regulacja obrotow 0-2500 suw/min pozwala dostosowac predkosc do materialu. 4-stopniowy wahadlowy ruch pilki zapewnia szybkie ciecie drewna do 67mm grubosci. Szybka wymiana brzeszczotow bez narzedzi (system SDS). Podstawa stalowa z mozliwoscia pochylenia do 45 stopni.',
  349.00,
  NULL,
  '{"Napiecie": "20V", "Akumulator": "Li-Ion 2.0Ah", "Suwy": "0-2500 suw/min", "Ciecie drewna": "do 67mm", "Ciecie metalu": "do 8mm", "Wahadlo": "4-stopniowe", "Wymiana brzeszczotu": "SDS bez narzedzi", "Waga": "2.0 kg", "W zestawie": "akumulator 2.0Ah, ladowarka, brzeszczoty x3"}',
  true,
  false,
  'CJS-S20Li',
  '20V',
  '2500 suw/min'
),
(
  (SELECT id FROM public.shop_categories WHERE slug = 'pilarki-wyrzynarki'),
  'Worcraft CRS-S20Li Pilarka szablasta 20V',
  'worcraft-crs-s20li',
  'Akumulatorowa pilarka szablasta 20V. Do ciecia drewna, metalu, rur, galezi.',
  'Worcraft CRS-S20Li to wszechstronna akumulatorowa pilarka szablasta. Regulacja obrotow 0-3000 suw/min. Skok pilki 22mm zapewnia agresywne ciecie. Idealna do prac rozbiorowych, ciecia rur, galezi drzew, profili metalowych. System szybkiej wymiany brzeszczotow. Obrotowa glowica pozwala na ciecie w roznych pozycjach.',
  399.00,
  449.00,
  '{"Napiecie": "20V", "Akumulator": "Li-Ion 4.0Ah", "Suwy": "0-3000 suw/min", "Skok pilki": "22mm", "Ciecie drewna": "do 150mm", "Ciecie metalu": "do 10mm", "Wymiana brzeszczotu": "szybka bez narzedzi", "Waga": "2.5 kg", "W zestawie": "akumulator 4.0Ah, ladowarka, brzeszczoty x2"}',
  true,
  false,
  'CRS-S20Li',
  '20V',
  '3000 suw/min'
)
ON CONFLICT (slug) DO NOTHING;
