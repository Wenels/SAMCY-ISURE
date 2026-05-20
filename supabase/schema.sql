-- ============================================================
-- APEX INSURANCE — Supabase Database Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- 1. QUOTE REQUESTS
-- Stores all quote requests submitted via the "Get a Quote" form
CREATE TABLE IF NOT EXISTS quote_requests (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  insurance_type TEXT NOT NULL,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL,
  phone         TEXT NOT NULL,
  coverage_amount TEXT,
  status        TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'converted', 'closed')),
  notes         TEXT
);

-- 2. CONTACT MESSAGES
-- Stores all messages submitted via the Contact Us form
CREATE TABLE IF NOT EXISTS contact_messages (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  name          TEXT NOT NULL,
  email         TEXT NOT NULL,
  phone         TEXT,
  subject       TEXT,
  message       TEXT NOT NULL,
  status        TEXT DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied', 'archived'))
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Enable RLS on both tables
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to INSERT (submit forms)
CREATE POLICY "Anyone can submit a quote request"
  ON quote_requests FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can submit a contact message"
  ON contact_messages FOR INSERT
  TO anon
  WITH CHECK (true);

-- Only authenticated users (admins) can SELECT, UPDATE, DELETE
CREATE POLICY "Admins can view all quote requests"
  ON quote_requests FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can update quote requests"
  ON quote_requests FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Admins can view all contact messages"
  ON contact_messages FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can update contact messages"
  ON contact_messages FOR UPDATE
  TO authenticated
  USING (true);

-- ============================================================
-- INDEXES for performance
-- ============================================================
CREATE INDEX idx_quote_requests_email ON quote_requests(email);
CREATE INDEX idx_quote_requests_status ON quote_requests(status);
CREATE INDEX idx_quote_requests_created ON quote_requests(created_at DESC);
CREATE INDEX idx_contact_messages_status ON contact_messages(status);
CREATE INDEX idx_contact_messages_created ON contact_messages(created_at DESC);

-- ============================================================
-- SAMPLE DATA (optional — remove in production)
-- ============================================================
-- INSERT INTO quote_requests (insurance_type, name, email, phone, coverage_amount)
-- VALUES ('Life Insurance', 'John Kamau', 'john@example.com', '+254700000001', 'KES 1,000,000 – 5,000,000');
