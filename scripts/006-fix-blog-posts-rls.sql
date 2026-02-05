-- =====================================================
-- FIX: Dodanie polityk RLS dla blog_posts dla anon
-- Pozwala panelowi admina na zarządzanie postami
-- =====================================================

-- Anonimowi mogą czytać wszystkie posty (dla panelu admina)
CREATE POLICY "blog_posts_select_all_anon" ON public.blog_posts 
  FOR SELECT TO anon USING (TRUE);

-- Anonimowi mogą dodawać posty (dla panelu admina)
CREATE POLICY "blog_posts_insert_anon" ON public.blog_posts 
  FOR INSERT TO anon WITH CHECK (TRUE);

-- Anonimowi mogą aktualizować posty (dla panelu admina)
CREATE POLICY "blog_posts_update_anon" ON public.blog_posts 
  FOR UPDATE TO anon USING (TRUE) WITH CHECK (TRUE);

-- Anonimowi mogą usuwać posty (dla panelu admina)
CREATE POLICY "blog_posts_delete_anon" ON public.blog_posts 
  FOR DELETE TO anon USING (TRUE);
