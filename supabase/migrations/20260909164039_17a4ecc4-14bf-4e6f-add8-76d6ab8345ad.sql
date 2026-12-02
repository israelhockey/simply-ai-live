DELETE FROM public.class_sessions
WHERE starts_at > now()
  AND class_id = (SELECT id FROM public.classes WHERE slug = 'five-things-with-ai-today');

INSERT INTO public.class_sessions (
  class_id, starts_at, event_timezone, language, format, capacity, seats_taken,
  price_cents, currency, status, registration_cutoff_hours
)
SELECT c.id,
       ((d::date::text || ' 23:00')::timestamp AT TIME ZONE 'Asia/Jerusalem'),
       'Asia/Jerusalem', c.language, c.format, c.capacity, 0,
       c.base_price_cents, c.currency, 'scheduled', 2
FROM generate_series(date '2026-09-09', date '2026-09-30', interval '1 day') AS d
JOIN public.classes c ON c.slug = 'five-things-with-ai-today'
WHERE EXTRACT(DOW FROM d::date) = 3;