-- Reparații flux școală: preluare cont părinte, PIN elev, RLS profesor, pauză, backup-ready.
-- Nu schimbă tariful planului (10 lei/copil/lună + TVA 21%, minim 300 + TVA).
-- Nu scrie date de producție în afara schemei.

-- ---------------------------------------------------------------------------
-- M1: secret Auth separat de PIN + limită de încercări în DB
-- ---------------------------------------------------------------------------
ALTER TABLE public.cursanti_pin
  ADD COLUMN IF NOT EXISTS auth_parola TEXT;

COMMENT ON COLUMN public.cursanti_pin.auth_parola IS
  'Parola Auth a elevului, independentă de PIN. Login-ul verifică PIN-ul pe server.';

CREATE TABLE IF NOT EXISTS public.login_incercari (
  cheie TEXT PRIMARY KEY,
  incercari INTEGER NOT NULL DEFAULT 0 CHECK (incercari >= 0),
  fereastra_inceput TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.login_incercari ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.login_incercari FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.login_incercari TO service_role;

-- ---------------------------------------------------------------------------
-- M4: profesorul vede doar profilul lui și pe ale copiilor/părinților asignați
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.profesor_vede_profil(p_profile_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.jwt_rol() = 'profesor'
    AND (
      p_profile_id = auth.uid()
      OR EXISTS (
        SELECT 1
        FROM public.profile p
        JOIN public.profesor_cursanti pc ON pc.cursant_id = p.cursant_id
        WHERE p.id = p_profile_id
          AND p.rol = 'elev'
          AND pc.profesor_id = auth.uid()
      )
      OR EXISTS (
        SELECT 1
        FROM public.parinte_cursanti pac
        JOIN public.profesor_cursanti pc ON pc.cursant_id = pac.cursant_id
        WHERE pac.parinte_id = p_profile_id
          AND pc.profesor_id = auth.uid()
      )
    );
$$;

DROP POLICY IF EXISTS profile_select_own_or_staff ON public.profile;
CREATE POLICY profile_select_own_or_staff ON public.profile
  FOR SELECT TO authenticated
  USING (
    id = auth.uid()
    OR public.is_admin()
    OR public.profesor_vede_profil(id)
    OR (
      public.is_scoala()
      AND scoala_id IS NOT NULL
      AND scoala_id = public.scoala_id_curenta()
    )
  );

DROP POLICY IF EXISTS parinte_cursanti_select ON public.parinte_cursanti;
CREATE POLICY parinte_cursanti_select ON public.parinte_cursanti
  FOR SELECT TO authenticated
  USING (
    public.is_admin()
    OR parinte_id = auth.uid()
    OR public.is_profesor_al(cursant_id)
    OR public.is_scoala_a_copilului(cursant_id)
  );

REVOKE ALL ON FUNCTION public.profesor_vede_profil(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.profesor_vede_profil(UUID) TO authenticated;

-- ---------------------------------------------------------------------------
-- M5: scrierile profesorului trec doar prin server (service role). RLS lasă SELECT.
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS cursanti_write_staff ON public.cursanti;
CREATE POLICY cursanti_write_admin ON public.cursanti
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS inscrieri_write_staff ON public.inscrieri;
CREATE POLICY inscrieri_write_admin ON public.inscrieri
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS progres_write_staff ON public.progres;
CREATE POLICY progres_write_admin ON public.progres
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS abonamente_write_staff ON public.abonamente;
CREATE POLICY abonamente_write_admin ON public.abonamente
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS sedinte_write_staff ON public.sedinte;
CREATE POLICY sedinte_write_admin ON public.sedinte
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS notificari_write_staff ON public.notificari_email;
CREATE POLICY notificari_write_admin ON public.notificari_email
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- M1: elevul nu citește emailul/telefonul părintelui prin API-ul public
-- ---------------------------------------------------------------------------
REVOKE SELECT ON public.cursanti FROM authenticated;
GRANT SELECT (
  id,
  nume,
  prenume,
  username,
  data_nastere,
  data_inscriere,
  activ,
  created_at,
  creat_de,
  scoala_id,
  grupa_id,
  termeni_acceptati_la,
  termeni_versiune,
  termeni_confirmat_de
) ON public.cursanti TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cursanti TO authenticated;
