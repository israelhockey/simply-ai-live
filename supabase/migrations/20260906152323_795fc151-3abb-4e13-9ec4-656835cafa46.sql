CREATE TABLE public.web_design_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  business_name text NOT NULL,
  business_description text,
  style_preference text,
  has_assets text,
  notes text,
  addons jsonb NOT NULL DEFAULT '[]'::jsonb,
  amount_cents integer NOT NULL DEFAULT 25000,
  currency text NOT NULL DEFAULT 'USD',
  status text NOT NULL DEFAULT 'new',
  payment_status text NOT NULL DEFAULT 'unpaid',
  source_page text,
  campaign text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.web_design_orders TO authenticated;
GRANT ALL ON public.web_design_orders TO service_role;

ALTER TABLE public.web_design_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins manage web design orders"
ON public.web_design_orders
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE TRIGGER t_web_design_orders_updated
BEFORE UPDATE ON public.web_design_orders
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();