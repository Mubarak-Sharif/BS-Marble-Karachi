ALTER POLICY "Anyone can view profiles" ON public.profiles TO authenticated USING ((select auth.uid()) = id OR public.has_role((select auth.uid()), 'ADMIN'));
ALTER POLICY "Anyone can view roles" ON public.user_roles TO authenticated USING ((select auth.uid()) = user_id OR public.has_role((select auth.uid()), 'ADMIN'));
-- Regression check: anonymous requests cannot read private profiles or roles.
SET LOCAL ROLE anon;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM public.profiles) OR EXISTS (SELECT 1 FROM public.user_roles) THEN
    RAISE EXCEPTION 'Anonymous callers must not read profiles or roles';
  END IF;
END $$;
RESET ROLE;
-- Regression check: a signed-in caller without a matching account sees no rows.
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000000', true);
SET LOCAL ROLE authenticated;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM public.profiles) OR EXISTS (SELECT 1 FROM public.user_roles) THEN
    RAISE EXCEPTION 'Unrelated callers must not read profiles or roles';
  END IF;
END $$;
RESET ROLE;