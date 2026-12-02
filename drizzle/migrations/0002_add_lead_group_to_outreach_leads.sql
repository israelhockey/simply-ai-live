ALTER TABLE public.outreach_leads ADD COLUMN IF NOT EXISTS lead_group text NOT NULL DEFAULT 'website';
CREATE INDEX IF NOT EXISTS outreach_leads_lead_group_idx ON public.outreach_leads (lead_group);