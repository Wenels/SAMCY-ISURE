-- ============================================================
-- SAMCY INSURANCE — Admin Schema Extension
-- Run this AFTER schema.sql in Supabase SQL Editor
-- ============================================================

-- 1. SITE SETTINGS (key-value store for brand/contact/stats)
CREATE TABLE IF NOT EXISTS site_settings (
  key         TEXT PRIMARY KEY,
  value       TEXT,
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 2. TEAM MEMBERS
CREATE TABLE IF NOT EXISTS team_members (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT NOT NULL,
  role        TEXT NOT NULL,
  initials    TEXT NOT NULL,
  sort_order  INTEGER DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 3. TESTIMONIALS
CREATE TABLE IF NOT EXISTS testimonials (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT NOT NULL,
  location    TEXT NOT NULL,
  text        TEXT NOT NULL,
  rating      INTEGER DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  active      BOOLEAN DEFAULT true,
  sort_order  INTEGER DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 4. FAQS
CREATE TABLE IF NOT EXISTS faqs (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  question    TEXT NOT NULL,
  answer      TEXT NOT NULL,
  sort_order  INTEGER DEFAULT 0,
  active      BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 5. SERVICES (overrides for price/description only)
CREATE TABLE IF NOT EXISTS services (
  id          TEXT PRIMARY KEY,
  price       TEXT,
  description TEXT,
  active      BOOLEAN DEFAULT true,
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE site_settings  ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members   ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials   ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs           ENABLE ROW LEVEL SECURITY;
ALTER TABLE services       ENABLE ROW LEVEL SECURITY;

-- Public can read all (needed for the frontend to load dynamic content)
CREATE POLICY "Public can read site_settings"  ON site_settings  FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read team_members"   ON team_members   FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read testimonials"   ON testimonials   FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read faqs"           ON faqs           FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read services"       ON services       FOR SELECT TO anon USING (true);

-- Authenticated (admin) can do everything
CREATE POLICY "Admin full access site_settings"  ON site_settings  FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full access team_members"   ON team_members   FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full access testimonials"   ON testimonials   FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full access faqs"           ON faqs           FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full access services"       ON services       FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ============================================================
-- DEFAULT SEED DATA (matches current constants.js)
-- Run this to pre-fill the tables so admin sees data immediately
-- ============================================================

-- Brand settings defaults
INSERT INTO site_settings (key, value) VALUES
  ('brand_name',        'SAMCY Insurance'),
  ('brand_tagline',     'Making insurance simple, flexible and reliable for every Kenyan.'),
  ('brand_ira_number',  'IRA-A123456'),
  ('hero_badge',        '🛡️ Kenya''s Trusted Insurance Partner'),
  ('about_story_1',     'SAMCY INSURANCE was founded with a single mission: to provide accessible, affordable and reliable insurance services that genuinely safeguard individuals, families and businesses against life''s uncertainties.'),
  ('about_story_2',     'We believe insurance should be simple to understand, flexible enough to match real needs and dependable when it matters most. We work closely with every client to find the right protection — not the most expensive one.'),
  ('about_story_3',     'Our goal is to build long-term trust by making the insurance journey easier, more transparent and more valuable for every customer we serve.'),
  ('contact_address',   'Samcy House, 4th Floor\nKimathi Street, Nairobi CBD'),
  ('contact_phone1',    '+254 700 000 000'),
  ('contact_phone2',    '020 810 0450'),
  ('contact_email',     'info@samcyinsurance.co.ke'),
  ('contact_whatsapp',  '+254 789 668 042'),
  ('contact_hours',     'Mon–Fri: 8:00am – 6:00pm\nSaturday: 9:00am – 1:00pm\nSunday: Closed'),
  ('map_query',         'Kimathi Street Nairobi CBD Kenya'),
  ('stat_1_value',      '5,000+'),
  ('stat_1_label',      'Happy Clients'),
  ('stat_2_value',      '7'),
  ('stat_2_label',      'Insurance Products'),
  ('stat_3_value',      '98%'),
  ('stat_3_label',      'Satisfaction Rate'),
  ('stat_4_value',      '48hrs'),
  ('stat_4_label',      'Claims Processing'),
  ('stat_5_value',      '10+'),
  ('stat_5_label',      'Years Experience'),
  ('about_stat_clients',  '5,000+'),
  ('about_stat_claims',   'KES 200M+'),
  ('about_stat_satisfaction', '98%'),
  ('about_stat_years',    '10+')
ON CONFLICT (key) DO NOTHING;

-- Team members defaults
INSERT INTO team_members (name, role, initials, sort_order) VALUES
  ('James Mwangi',  'CEO & Founder',       'JM', 1),
  ('Sarah Njeri',   'Head of Operations',   'SN', 2),
  ('David Ochieng', 'Chief Actuary',        'DO', 3),
  ('Grace Wambui',  'Customer Relations',   'GW', 4)
ON CONFLICT DO NOTHING;

-- Testimonials defaults
INSERT INTO testimonials (name, location, text, rating, sort_order) VALUES
  ('Mary Kamau',    'Nairobi', 'Samcy Insurance helped me find the perfect education policy for my children. The team was patient and explained everything clearly. Truly professional service.', 5, 1),
  ('Peter Otieno',  'Kisumu',  'When I had a health emergency, they processed my claim within 48 hours. Outstanding support — I''ll never go anywhere else.', 5, 2),
  ('Fatuma Hassan', 'Mombasa', 'The free consultancy helped me understand what I actually needed. I saved money and got better coverage. Highly recommend Samcy Insurance.', 5, 3)
ON CONFLICT DO NOTHING;

-- FAQs defaults
INSERT INTO faqs (question, answer, sort_order) VALUES
  ('How do I get a quote?',                  'Click ''Get a Quote'' on any page, fill in your details and select your preferred insurance type. Our team will respond within 24 hours with a personalized proposal.', 1),
  ('Can I switch policies later?',           'Yes. You can upgrade, downgrade or switch between policies at any renewal period. Our team guides you through the process with no hidden charges.', 2),
  ('How are claims processed?',              'Standard claims are processed within 48–72 hours. Emergency medical claims are fast-tracked. You can submit via WhatsApp, email or in person.', 3),
  ('Are there discounts for families?',      'Yes! We offer family bundle discounts of up to 20% when you insure multiple family members. Ask about our Family Protection packages.', 4),
  ('What documents do I need to get started?', 'A valid National ID or Passport, KRA PIN certificate, and a recent passport photo. Additional documents may be required depending on the policy.', 5),
  ('Is my personal data safe with Samcy?',   'Absolutely. We use industry-standard encryption and never share your personal data with third parties without your consent.', 6)
ON CONFLICT DO NOTHING;
