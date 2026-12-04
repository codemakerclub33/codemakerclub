-- Școli și grupe. Acces doar prin server actions (service role).
-- Copiii și profesorii de la atelier rămân cu scoala_id gol.

CREATE TABLE IF NOT EXISTS public.scoli (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nume TEXT NOT NULL CHECK (char_length(btrim(nume)) BETWEEN 2 AND 120),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS scoli_nume_idx ON public.scoli (lower(btrim(nume)));

CREATE TABLE IF NOT EXISTS public.grupe (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scoala_id UUID NOT NULL REFERENCES public.scoli (id) ON DELETE CASCADE,
  nume TEXT NOT NULL CHECK (char_length(btrim(nume)) BETWEEN 1 AND 80),
  profesor_id UUID REFERENCES public.profile (id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS grupe_scoala_nume_idx
  ON public.grupe (scoala_id, lower(btrim(nume)));
CREATE INDEX IF NOT EXISTS grupe_profesor_idx ON public.grupe (profesor_id);

ALTER TABLE public.profile
  ADD COLUMN IF NOT EXISTS scoala_id UUID REFERENCES public.scoli (id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS profile_scoala_idx ON public.profile (scoala_id);

ALTER TABLE public.cursanti
  ADD COLUMN IF NOT EXISTS scoala_id UUID REFERENCES public.scoli (id) ON DELETE SET NULL;
ALTER TABLE public.cursanti
  ADD COLUMN IF NOT EXISTS grupa_id UUID REFERENCES public.grupe (id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS cursanti_scoala_idx ON public.cursanti (scoala_id);
CREATE INDEX IF NOT EXISTS cursanti_grupa_idx ON public.cursanti (grupa_id);

CREATE OR REPLACE FUNCTION public.sincronizeaza_scoala_copilului()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  v_scoala uuid;
BEGIN
  IF NEW.grupa_id IS NULL THEN
    RETURN NEW;
  END IF;
  SELECT scoala_id INTO v_scoala FROM public.grupe WHERE id = NEW.grupa_id;
  IF v_scoala IS NULL THEN
    RAISE EXCEPTION 'Grupa nu există';
  END IF;
  NEW.scoala_id := v_scoala;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS cursanti_grupa_scoala ON public.cursanti;
CREATE TRIGGER cursanti_grupa_scoala
  BEFORE INSERT OR UPDATE OF grupa_id ON public.cursanti
  FOR EACH ROW
  EXECUTE FUNCTION public.sincronizeaza_scoala_copilului();

REVOKE ALL ON FUNCTION public.sincronizeaza_scoala_copilului() FROM PUBLIC, anon, authenticated;

ALTER TABLE public.scoli ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grupe ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.scoli FROM anon, authenticated;
REVOKE ALL ON public.grupe FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.scoli TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.grupe TO service_role;
