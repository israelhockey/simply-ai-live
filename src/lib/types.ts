export interface ClassRow {
  id: string;
  slug: string;
  title: string;
  outcome: string;
  description: string;
  category: string;
  level: string;
  format: string;
  duration_minutes: number;
  language: string;
  base_price_cents: number;
  currency: string;
  is_free: boolean;
  capacity: number;
  replay_included: boolean;
  replay_policy: string | null;
  image_url: string | null;
  learn_points: string[];
  agenda: string[];
  audience: string[];
  requirements: string[];
  questions_policy: string | null;
  cancellation_policy: string | null;
  seo_title: string | null;
  seo_description: string | null;
  sort_order: number;
}

export interface SessionRow {
  id: string;
  class_id: string;
  starts_at: string;
  event_timezone: string;
  language: string;
  format: string;
  capacity: number;
  seats_taken: number;
  price_cents: number;
  currency: string;
  venue_name: string | null;
  venue_address: string | null;
  status: string;
  registration_cutoff_hours: number;
}

export interface ClassWithSessions extends ClassRow {
  sessions: SessionRow[];
}

export interface ResourceRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  cover_image_url: string | null;
  audience: string | null;
  category: string | null;
  status: string;
  file_url: string | null;
}

export interface ToolRow {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  description: string;
  best_for: string | null;
  outcome_group: string;
  difficulty: string;
  has_free_plan: boolean;
  starting_price: string | null;
  advantages: string[];
  limitations: string[];
  used_in_class: boolean;
  public_url: string | null;
  is_affiliate: boolean;
  disclosure_text: string | null;
}

export interface TestimonialRow {
  id: string;
  name: string;
  photo_url: string | null;
  location: string | null;
  class_attended: string | null;
  quote: string;
  featured: boolean;
}

export type PublicSettings = Record<string, string | number | boolean | null>;
