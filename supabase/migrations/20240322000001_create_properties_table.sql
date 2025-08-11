CREATE TABLE IF NOT EXISTS public.properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  currency_type text NOT NULL CHECK (currency_type IN ('DOP', 'USD')),
  listing_price decimal(15,2),
  acquisition_price decimal(15,2),
  plot_number text,
  property_type text NOT NULL CHECK (property_type IN ('Land', 'House', 'Apartment Building', 'Condo', 'Commercial', 'Industrial', 'Mixed-Use', 'Hotel/Resort')),
  property_status text NOT NULL CHECK (property_status IN ('interested', 'in_progress', 'owned', 'Stored')),
  image_urls text[],
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS properties_user_id_idx ON public.properties(user_id);

alter publication supabase_realtime add table properties;

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER properties_updated_at
  BEFORE UPDATE ON public.properties
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();
