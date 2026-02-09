-- =====================================================
-- FIX: Naprawienie polityk RLS dla blog_posts
-- Problem: posty nie zapisuja sie i nie wyswietlaja w adminie
-- Rozwiazanie: usuwamy stare polityki i tworzymy nowe
-- =====================================================

-- Usun wszystkie istniejace polityki
DROP POLICY IF EXISTS "blog_posts_select_published" ON public.blog_posts;
DROP POLICY IF EXISTS "blog_posts_all_authenticated" ON public.blog_posts;
DROP POLICY IF EXISTS "blog_posts_delete_anon" ON public.blog_posts;
DROP POLICY IF EXISTS "blog_posts_insert_anon" ON public.blog_posts;
DROP POLICY IF EXISTS "blog_posts_select_all_anon" ON public.blog_posts;
DROP POLICY IF EXISTS "blog_posts_update_anon" ON public.blog_posts;

-- Upewnij sie ze RLS jest wlaczone
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

-- Nowa prosta polityka: kazdy moze czytac wszystkie posty
CREATE POLICY "blog_posts_select_all" ON public.blog_posts 
  FOR SELECT USING (TRUE);

-- Kazdy moze dodawac posty (panel admina uzywa anon klucza)
CREATE POLICY "blog_posts_insert_all" ON public.blog_posts 
  FOR INSERT WITH CHECK (TRUE);

-- Kazdy moze aktualizowac posty
CREATE POLICY "blog_posts_update_all" ON public.blog_posts 
  FOR UPDATE USING (TRUE) WITH CHECK (TRUE);

-- Kazdy moze usuwac posty
CREATE POLICY "blog_posts_delete_all" ON public.blog_posts 
  FOR DELETE USING (TRUE);
