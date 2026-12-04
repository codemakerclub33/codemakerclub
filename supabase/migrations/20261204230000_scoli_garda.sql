-- Școala și grupa unui copil se schimbă doar din server (service role), nu direct din browser.
-- Fără asta, un profesor ar putea muta un copil într-o grupă din altă școală prin API.

CREATE OR REPLACE FUNCTION public.garda_scoala_copilului()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  -- service_role / conexiuni de server nu au utilizator în JWT
  IF auth.uid() IS NULL THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    IF NEW.scoala_id IS NOT NULL OR NEW.grupa_id IS NOT NULL THEN
      RAISE EXCEPTION 'Școala și grupa se setează doar din pagina Școli.';
    END IF;
  ELSIF NEW.scoala_id IS DISTINCT FROM OLD.scoala_id
     OR NEW.grupa_id IS DISTINCT FROM OLD.grupa_id THEN
    RAISE EXCEPTION 'Școala și grupa se schimbă doar din pagina Școli.';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS cursanti_a_garda_scoala ON public.cursanti;
CREATE TRIGGER cursanti_a_garda_scoala
  BEFORE INSERT OR UPDATE ON public.cursanti
  FOR EACH ROW
  EXECUTE FUNCTION public.garda_scoala_copilului();

REVOKE ALL ON FUNCTION public.garda_scoala_copilului() FROM PUBLIC, anon, authenticated;
