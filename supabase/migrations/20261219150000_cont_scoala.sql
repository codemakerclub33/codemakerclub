-- Cont opțional de școală: un singur cont pe școală, creat de admin.
-- Profesorul vede doar copiii lui. Școala vede doar școala ei.
-- Scrierile de grupă ale școlii trec prin server (service role), ca la admin.

-- Constraint-ul din init se numește profile_rol_check.
ALTER TABLE public.profile DROP CONSTRAINT IF EXISTS profile_rol_check;

ALTER TABLE public.profile
  ADD CONSTRAINT profile_rol_check
  CHECK (rol IN ('admin', 'profesor', 'elev', 'parinte', 'scoala'));

ALTER TABLE public.profile DROP CONSTRAINT IF EXISTS profile_elev_are_cursant;
ALTER TABLE public.profile
  ADD CONSTRAINT profile_elev_are_cursant CHECK (
    (rol = 'elev' AND cursant_id IS NOT NULL)
    OR (rol IN ('admin', 'profesor', 'parinte', 'scoala'))
  );

ALTER TABLE public.profile DROP CONSTRAINT IF EXISTS profile_scoala_are_scoala_id;
ALTER TABLE public.profile
  ADD CONSTRAINT profile_scoala_are_scoala_id CHECK (
    rol <> 'scoala' OR (scoala_id IS NOT NULL AND cursant_id IS NULL)
  );

CREATE UNIQUE INDEX IF NOT EXISTS profile_un_cont_scoala_idx
  ON public.profile (scoala_id)
  WHERE rol = 'scoala';

CREATE OR REPLACE FUNCTION public.jwt_rol()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT COALESCE(auth.jwt() -> 'app_metadata' ->> 'rol', '');
$$;

CREATE OR REPLACE FUNCTION public.is_scoala()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT public.jwt_rol() = 'scoala';
$$;

-- Școala din profil, nu din JWT user_metadata (acela e editabil de utilizator).
CREATE OR REPLACE FUNCTION public.scoala_id_curenta()
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT p.scoala_id
  FROM public.profile p
  WHERE p.id = auth.uid()
    AND p.rol = 'scoala'
  LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.is_scoala_a_copilului(p_cursant_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.cursanti c
    WHERE c.id = p_cursant_id
      AND c.scoala_id IS NOT NULL
      AND c.scoala_id = public.scoala_id_curenta()
  );
$$;

-- Cursanți: admin toți; profesor doar asignați; școală doar copiii școlii ei.
DROP POLICY IF EXISTS cursanti_select ON public.cursanti;
CREATE POLICY cursanti_select ON public.cursanti
  FOR SELECT TO authenticated
  USING (
    public.is_admin()
    OR public.is_profesor_al(id)
    OR public.is_scoala_a_copilului(id)
    OR id = public.elev_cursant_id()
    OR public.is_parinte_al(id)
  );

-- Școala nu scrie cursanți din browser. Mutarea între grupe e doar din server.
DROP POLICY IF EXISTS cursanti_write_staff ON public.cursanti;
CREATE POLICY cursanti_write_staff ON public.cursanti
  FOR ALL TO authenticated
  USING (
    public.is_admin()
    OR public.is_profesor_al(id)
  )
  WITH CHECK (
    public.is_admin()
    OR public.is_profesor_al(id)
    OR public.jwt_rol() = 'profesor'
  );

DROP POLICY IF EXISTS inscrieri_select ON public.inscrieri;
CREATE POLICY inscrieri_select ON public.inscrieri
  FOR SELECT TO authenticated
  USING (
    public.is_admin()
    OR public.is_profesor_al(cursant_id)
    OR public.is_scoala_a_copilului(cursant_id)
    OR cursant_id = public.elev_cursant_id()
    OR public.is_parinte_al(cursant_id)
  );

-- Școala nu citește bifele pe lecții. Procentul se calculează pe server.
DROP POLICY IF EXISTS progres_select ON public.progres;
CREATE POLICY progres_select ON public.progres
  FOR SELECT TO authenticated
  USING (
    public.is_admin()
    OR public.is_profesor_al(cursant_id)
    OR cursant_id = public.elev_cursant_id()
    OR public.is_parinte_al(cursant_id)
  );

DROP POLICY IF EXISTS abonamente_select ON public.abonamente;
CREATE POLICY abonamente_select ON public.abonamente
  FOR SELECT TO authenticated
  USING (
    public.is_admin()
    OR public.is_profesor_al(cursant_id)
    OR public.is_scoala_a_copilului(cursant_id)
    OR public.is_parinte_al(cursant_id)
  );

-- RLS e pe rând: școala nu citește ședințele, deci nici lectie_id și nota.
-- Soldul și istoricul de plăți rămân pe server, fără lecție și fără notă.
DROP POLICY IF EXISTS sedinte_select ON public.sedinte;
CREATE POLICY sedinte_select ON public.sedinte
  FOR SELECT TO authenticated
  USING (
    public.is_admin()
    OR public.is_profesor_al(cursant_id)
    OR public.is_parinte_al(cursant_id)
  );

-- Plata Autodidact se recunoaște după acces_autodidact.plata_id, nu după notă.
CREATE OR REPLACE FUNCTION public.plata_este_autodidact(p_plata_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.acces_autodidact a
      WHERE a.plata_id = p_plata_id
    );
$$;

DROP POLICY IF EXISTS plati_select ON public.plati;
CREATE POLICY plati_select ON public.plati
  FOR SELECT TO authenticated
  USING (
    public.is_admin()
    OR public.is_parinte_al(cursant_id)
    OR (
      public.is_scoala_a_copilului(cursant_id)
      AND NOT public.plata_este_autodidact(id)
      AND (nota IS NULL OR nota NOT LIKE 'Autodidact%')
    )
  );

-- Școala nu modifică plăți.
DROP POLICY IF EXISTS plati_write_admin ON public.plati;
CREATE POLICY plati_write_admin ON public.plati
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS profile_select_own_or_staff ON public.profile;
CREATE POLICY profile_select_own_or_staff ON public.profile
  FOR SELECT TO authenticated
  USING (
    id = auth.uid()
    OR public.is_staff()
    OR (
      public.is_scoala()
      AND scoala_id IS NOT NULL
      AND scoala_id = public.scoala_id_curenta()
    )
  );

DROP POLICY IF EXISTS profesor_cursanti_select ON public.profesor_cursanti;
CREATE POLICY profesor_cursanti_select ON public.profesor_cursanti
  FOR SELECT TO authenticated
  USING (
    public.is_admin()
    OR profesor_id = auth.uid()
    OR (
      public.is_scoala()
      AND public.is_scoala_a_copilului(cursant_id)
    )
  );

-- Școli și grupe: până acum doar service role. Școala citește doar școala ei.
GRANT SELECT ON public.scoli TO authenticated;
GRANT SELECT ON public.grupe TO authenticated;

DROP POLICY IF EXISTS scoli_select_scoala ON public.scoli;
CREATE POLICY scoli_select_scoala ON public.scoli
  FOR SELECT TO authenticated
  USING (public.is_admin() OR id = public.scoala_id_curenta());

DROP POLICY IF EXISTS grupe_select_scoala ON public.grupe;
CREATE POLICY grupe_select_scoala ON public.grupe
  FOR SELECT TO authenticated
  USING (
    public.is_admin()
    OR scoala_id = public.scoala_id_curenta()
    OR (public.jwt_rol() = 'profesor' AND profesor_id = auth.uid())
  );

-- Școala nu vede accesurile Autodidact. Profesorul rămâne pe citirea din server.
DROP POLICY IF EXISTS acces_autodidact_select ON public.acces_autodidact;
CREATE POLICY acces_autodidact_select ON public.acces_autodidact
  FOR SELECT TO authenticated
  USING (public.is_admin() OR public.is_parinte_al(cursant_id));

-- Mutarea unui copil între grupe: grupa și profesorii se schimbă împreună.
CREATE OR REPLACE FUNCTION public.scoala_muta_copil_in_grupa(
  p_scoala_id UUID,
  p_cursant_id UUID,
  p_grupa_id UUID
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
  v_copil_scoala UUID;
  v_grupa_scoala UUID;
  v_profesor UUID;
  v_updated INT;
BEGIN
  IF p_scoala_id IS NULL OR p_cursant_id IS NULL OR p_grupa_id IS NULL THEN
    RAISE EXCEPTION 'Date invalide';
  END IF;

  SELECT c.scoala_id INTO v_copil_scoala
  FROM public.cursanti c
  WHERE c.id = p_cursant_id
  FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Copilul nu a fost găsit';
  END IF;
  IF v_copil_scoala IS DISTINCT FROM p_scoala_id THEN
    RAISE EXCEPTION 'Copilul nu aparține școlii';
  END IF;

  SELECT g.scoala_id, g.profesor_id INTO v_grupa_scoala, v_profesor
  FROM public.grupe g
  WHERE g.id = p_grupa_id
  FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Grupa nu a fost găsită';
  END IF;
  IF v_grupa_scoala IS DISTINCT FROM p_scoala_id THEN
    RAISE EXCEPTION 'Grupa nu aparține școlii';
  END IF;

  UPDATE public.cursanti
  SET grupa_id = p_grupa_id,
      scoala_id = p_scoala_id
  WHERE id = p_cursant_id
    AND scoala_id = p_scoala_id;
  GET DIAGNOSTICS v_updated = ROW_COUNT;
  IF v_updated <> 1 THEN
    RAISE EXCEPTION 'Mutarea copilului a eșuat';
  END IF;

  DELETE FROM public.profesor_cursanti pc
  USING public.profile p
  WHERE pc.cursant_id = p_cursant_id
    AND pc.profesor_id = p.id
    AND p.rol = 'profesor'
    AND p.scoala_id = p_scoala_id
    AND (v_profesor IS NULL OR pc.profesor_id <> v_profesor);

  IF v_profesor IS NOT NULL THEN
    INSERT INTO public.profesor_cursanti (profesor_id, cursant_id)
    VALUES (v_profesor, p_cursant_id)
    ON CONFLICT (profesor_id, cursant_id) DO NOTHING;
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.scoala_id_curenta() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_scoala_a_copilului(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.scoala_muta_copil_in_grupa(UUID, UUID, UUID) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.plata_este_autodidact(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_scoala() TO authenticated;
GRANT EXECUTE ON FUNCTION public.scoala_id_curenta() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_scoala_a_copilului(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.plata_este_autodidact(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.scoala_muta_copil_in_grupa(UUID, UUID, UUID) TO service_role;
