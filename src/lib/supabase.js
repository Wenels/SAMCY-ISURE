import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    '❌ Supabase credentials missing!\n' +
    'Copy .env.example to .env and fill in your Supabase URL and Anon Key.\n' +
    'Get them from: https://supabase.com → Your Project → Settings → API'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ── Quote Requests ──────────────────────────────────────────────────────────
export async function submitQuoteRequest({ insurance_type, name, email, phone, coverage_amount }) {
  const { error } = await supabase
    .from('quote_requests')
    .insert([{ insurance_type, name, email, phone, coverage_amount }])
  // ✅ No .select() — anon role can INSERT but not SELECT quote_requests
  if (error) throw error
}

// ── Contact Messages ─────────────────────────────────────────────────────────
export async function submitContactMessage({ name, email, phone, subject, message }) {
  const { error } = await supabase
    .from('contact_messages')
    .insert([{ name, email, phone, subject, message }])
  // ✅ No .select() — anon role can INSERT but not SELECT contact_messages
  if (error) throw error
}
