DELETE FROM public.class_sessions
WHERE starts_at > now()
  AND class_id IN (
    SELECT id FROM public.classes WHERE slug IN (
      'chatgpt-for-absolute-beginners',
      'ai-for-everyday-life',
      'ai-for-small-business',
      'build-your-first-website-with-ai'
    )
  );

INSERT INTO public.class_sessions (
  class_id, starts_at, event_timezone, language, format, capacity, seats_taken,
  price_cents, currency, status, registration_cutoff_hours
)
SELECT c.id,
       ((d::date::text || ' ' || s.t)::timestamp AT TIME ZONE 'Asia/Jerusalem'),
       'Asia/Jerusalem', c.language, c.format, c.capacity, 0,
       c.base_price_cents, c.currency, 'scheduled', 2
FROM generate_series(date '2026-09-10', date '2026-09-30', interval '1 day') AS d
CROSS JOIN (VALUES
  ('chatgpt-for-absolute-beginners', 0, '17:00'),
  ('chatgpt-for-absolute-beginners', 2, '21:00'),
  ('ai-for-everyday-life', 1, '17:00'),
  ('ai-for-everyday-life', 3, '21:00'),
  ('ai-for-small-business', 4, '17:00'),
  ('ai-for-small-business', 6, '21:00'),
  ('build-your-first-website-with-ai', 5, '17:00'),
  ('build-your-first-website-with-ai', 5, '21:00')
) AS s(slug, dow, t)
JOIN public.classes c ON c.slug = s.slug
WHERE EXTRACT(DOW FROM d::date) = s.dow;