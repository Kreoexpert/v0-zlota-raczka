-- Fix the bathroom section subtitle from "LAZIENKI" to "ŁAZIENKI"
-- Also update any other subtitles that may have missing diacritics

UPDATE page_sections SET
  subtitle = 'Łazienki'
WHERE section_key = 'bathroom' AND (subtitle = 'LAZIENKI' OR subtitle = 'Lazienki' OR subtitle = 'lazienki');

-- Also ensure the bathroom description includes the full text with diacritics
UPDATE page_sections SET
  description = 'Specjalizujemy się w remontach łazienek bez skuwania płytek oraz profesjonalnym układaniu płytek ceramicznych i gresowych. Pracujemy precyzyjnie, estetycznie i zgodnie ze sztuką budowlaną. Czas realizacji od 5 do 14 dni w zależności od powierzchni.'
WHERE section_key = 'bathroom';
