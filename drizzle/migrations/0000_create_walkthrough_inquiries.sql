CREATE TABLE public.walkthrough_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  brokerage text,
  listing_location text,
  notes text,
  status text NOT NULL DEFAULT 'new',
  source_page text,
  campaign text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.walkthrough_inquiries TO authenticated;
GRANT ALL ON public.walkthrough_inquiries TO service_role;

ALTER TABLE public.walkthrough_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view walkthrough inquiries"
  ON public.walkthrough_inquiries
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update walkthrough inquiries"
  ON public.walkthrough_inquiries
  FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER t_walkthrough_inquiries_updated
  BEFORE UPDATE ON public.walkthrough_inquiries
  EXECUTE FUNCTION set_updated_at();