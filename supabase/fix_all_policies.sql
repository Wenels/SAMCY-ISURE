-- ============================================================
-- SAMCY INSURANCE — Complete Policy Reset (Run this ONCE)
-- Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- ── Step 1: Drop ALL existing policies dynamically ─────────
DO $$
DECLARE
  r RECORD;
BEGIN
  FOR r IN
    SELECT policyname, tablename
    FROM pg_policies
    WHERE schemaname = 'public'
    AND tablename IN (
      'quote_requests','contact_messages','site_settings',
      'team_members','testimonials','faqs','services'
    )
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', r.policyname, r.tablename);
  END LOOP;
END $$;

-- ── Step 2: Recreate all policies cleanly ──────────────────

-- quote_requests
CREATE POLICY "anon_insert_quotes"
  ON quote_requests FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "admin_insert_quotes"
  ON quote_requests FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "admin_select_quotes"
  ON quote_requests FOR SELECT TO authenticated USING (true);
CREATE POLICY "admin_update_quotes"
  ON quote_requests FOR UPDATE TO authenticated USING (true);

-- contact_messages
CREATE POLICY "anon_insert_messages"
  ON contact_messages FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "admin_insert_messages"
  ON contact_messages FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "admin_select_messages"
  ON contact_messages FOR SELECT TO authenticated USING (true);
CREATE POLICY "admin_update_messages"
  ON contact_messages FOR UPDATE TO authenticated USING (true);

-- site_settings
CREATE POLICY "anon_read_site_settings"
  ON site_settings FOR SELECT TO anon USING (true);
CREATE POLICY "admin_all_site_settings"
  ON site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- team_members
CREATE POLICY "anon_read_team"
  ON team_members FOR SELECT TO anon USING (true);
CREATE POLICY "admin_all_team"
  ON team_members FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- testimonials
CREATE POLICY "anon_read_testimonials"
  ON testimonials FOR SELECT TO anon USING (true);
CREATE POLICY "admin_all_testimonials"
  ON testimonials FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- faqs
CREATE POLICY "anon_read_faqs"
  ON faqs FOR SELECT TO anon USING (true);
CREATE POLICY "admin_all_faqs"
  ON faqs FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- services
CREATE POLICY "anon_read_services"
  ON services FOR SELECT TO anon USING (true);
CREATE POLICY "admin_all_services"
  ON services FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ── Step 3: Verify — should show 18 policies ───────────────
SELECT tablename, policyname, roles, cmd
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;
