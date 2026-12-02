CREATE TABLE public.demo_clicks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES public.outreach_leads(id) ON DELETE SET NULL,
  demo text NOT NULL,
  campaign text,
  user_agent text,
  referer text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX demo_clicks_lead_id_idx ON public.demo_clicks (lead_id);

GRANT SELECT ON public.demo_clicks TO authenticated;
GRANT ALL ON public.demo_clicks TO service_role;

ALTER TABLE public.demo_clicks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read demo clicks"
ON public.demo_clicks FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'));