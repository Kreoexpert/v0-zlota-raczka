-- Skrypt naprawiający polityki RLS dla tabeli reviews
-- Dodaje polityki pozwalające panelowi admina na zarządzanie opiniami

-- Usuń istniejące polityki dla anon (jeśli istnieją)
DROP POLICY IF EXISTS "reviews_select_all_anon" ON public.reviews;
DROP POLICY IF EXISTS "reviews_update_anon" ON public.reviews;
DROP POLICY IF EXISTS "reviews_delete_anon" ON public.reviews;

-- Anonimowi mogą czytać wszystkie opinie (dla panelu admina)
CREATE POLICY "reviews_select_all_anon" ON public.reviews 
  FOR SELECT TO anon USING (TRUE);

-- Anonimowi mogą aktualizować opinie (dla panelu admina)
CREATE POLICY "reviews_update_anon" ON public.reviews 
  FOR UPDATE TO anon USING (TRUE) WITH CHECK (TRUE);

-- Anonimowi mogą usuwać opinie (dla panelu admina)
CREATE POLICY "reviews_delete_anon" ON public.reviews 
  FOR DELETE TO anon USING (TRUE);
