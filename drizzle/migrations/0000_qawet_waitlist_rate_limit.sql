CREATE TABLE public.qawet_rate_limits (key_hash text PRIMARY KEY, window_started timestamptz NOT NULL DEFAULT now(), attempts integer NOT NULL DEFAULT 1);
GRANT ALL ON public.qawet_rate_limits TO service_role;
ALTER TABLE public.qawet_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.qawet_take_slot(p_key text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE n integer;
BEGIN
DELETE FROM public.qawet_rate_limits WHERE window_started < now() - interval '1 hour';
INSERT INTO public.qawet_rate_limits(key_hash) VALUES(p_key)
ON CONFLICT(key_hash) DO UPDATE SET attempts = public.qawet_rate_limits.attempts + 1
RETURNING attempts INTO n;
RETURN n <= 5;
END;
$$;
REVOKE ALL ON FUNCTION public.qawet_take_slot(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.qawet_take_slot(text) TO service_role;