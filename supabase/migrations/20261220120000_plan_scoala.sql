-- Planul de școală: mod de facturare, îngheț lunar, plată unică, pauză manuală.
-- Școlile existente rămân pe atelier, inclusiv Code Maker Club Focșani și Scoala Test 1.
-- Nu șterge date. Lunile vechi rămân dacă modul se schimbă.

ALTER TABLE public.scoli
  ADD COLUMN IF NOT EXISTS mod_facturare TEXT NOT NULL DEFAULT 'atelier';

ALTER TABLE public.scoli
  DROP CONSTRAINT IF EXISTS scoli_mod_facturare_check;
ALTER TABLE public.scoli
  ADD CONSTRAINT scoli_mod_facturare_check
  CHECK (mod_facturare IN ('atelier', 'plan'));

ALTER TABLE public.scoli
  ADD COLUMN IF NOT EXISTS plan_din DATE;

ALTER TABLE public.scoli
  ADD COLUMN IF NOT EXISTS inghet_manual_luna TEXT;

ALTER TABLE public.scoli
  DROP CONSTRAINT IF EXISTS scoli_inghet_manual_luna_check;
ALTER TABLE public.scoli
  ADD CONSTRAINT scoli_inghet_manual_luna_check
  CHECK (inghet_manual_luna IS NULL OR inghet_manual_luna ~ '^[0-9]{4}-[0-9]{2}$');

ALTER TABLE public.scoli
  ADD COLUMN IF NOT EXISTS pauza_cursuri BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.scoli
  ADD COLUMN IF NOT EXISTS pauza_cursuri_la TIMESTAMPTZ;

COMMENT ON COLUMN public.scoli.mod_facturare IS
  'atelier = pachete pe copil; plan = 10 lei/copil/lună + TVA, minim 300 lei + TVA';
COMMENT ON COLUMN public.scoli.pauza_cursuri IS
  'Pauză manuală pusă de admin dacă școala pe plan nu a plătit. Nu pornește la scadență.';

CREATE TABLE IF NOT EXISTS public.scoli_luni_plan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scoala_id UUID NOT NULL REFERENCES public.scoli (id) ON DELETE CASCADE,
  an INTEGER NOT NULL CHECK (an BETWEEN 2020 AND 2100),
  luna INTEGER NOT NULL CHECK (luna BETWEEN 1 AND 12),
  data_inghet DATE NOT NULL,
  copii INTEGER NOT NULL CHECK (copii >= 0),
  net NUMERIC(12, 2) NOT NULL CHECK (net >= 0),
  tva NUMERIC(12, 2) NOT NULL CHECK (tva >= 0),
  total NUMERIC(12, 2) NOT NULL CHECK (total >= 0),
  stare TEXT NOT NULL DEFAULT 'scadenta' CHECK (stare IN ('scadenta', 'platita')),
  plata_data DATE,
  plata_suma NUMERIC(12, 2),
  plata_metoda TEXT CHECK (plata_metoda IS NULL OR plata_metoda IN ('cash', 'transfer', 'card')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (scoala_id, an, luna),
  CHECK (
    (stare = 'scadenta' AND plata_data IS NULL AND plata_suma IS NULL AND plata_metoda IS NULL)
    OR (stare = 'platita' AND plata_data IS NOT NULL AND plata_suma IS NOT NULL AND plata_metoda IS NOT NULL)
  )
);

CREATE INDEX IF NOT EXISTS scoli_luni_plan_scoala_idx
  ON public.scoli_luni_plan (scoala_id, an DESC, luna DESC);

ALTER TABLE public.scoli_luni_plan ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.scoli_luni_plan FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.scoli_luni_plan TO service_role;

-- Școala citește tot rândul ei din scoli (inclusiv modul și pauza), prin policy-ul existent.
