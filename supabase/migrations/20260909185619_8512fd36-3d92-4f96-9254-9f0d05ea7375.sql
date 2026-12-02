CREATE TABLE public.outreach_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business text NOT NULL,
  category text,
  market text,
  website text,
  email text,
  phone text,
  opportunity_score integer,
  fit_score integer,
  contactability_score integer,
  total_score integer,
  wave text,
  observation text,
  outreach_hook text,
  email_angle text,
  status text NOT NULL DEFAULT 'Not contacted',
  last_contacted timestamptz,
  response text,
  source_url text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.outreach_leads TO authenticated;
GRANT ALL ON public.outreach_leads TO service_role;

ALTER TABLE public.outreach_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins manage outreach leads"
ON public.outreach_leads FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE TRIGGER t_outreach_leads_updated
BEFORE UPDATE ON public.outreach_leads
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE INDEX idx_outreach_leads_total ON public.outreach_leads (total_score DESC);