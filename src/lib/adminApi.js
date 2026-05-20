import { supabase } from './supabase'

// ─── Site Settings ────────────────────────────────────────────────────────────

export async function getSettings() {
  const { data, error } = await supabase.from('site_settings').select('*')
  if (error) throw error
  // Convert array of {key, value} to a plain object
  return Object.fromEntries((data || []).map(({ key, value }) => [key, value]))
}

export async function saveSetting(key, value) {
  const { error } = await supabase
    .from('site_settings')
    .upsert({ key, value, updated_at: new Date().toISOString() })
  if (error) throw error
}

export async function saveSettings(obj) {
  const rows = Object.entries(obj).map(([key, value]) => ({
    key, value, updated_at: new Date().toISOString(),
  }))
  const { error } = await supabase.from('site_settings').upsert(rows)
  if (error) throw error
}

// ─── Team Members ─────────────────────────────────────────────────────────────

export async function getTeam() {
  const { data, error } = await supabase
    .from('team_members').select('*').order('sort_order')
  if (error) throw error
  return data || []
}

export async function saveTeamMember(member) {
  if (member.id) {
    const { error } = await supabase.from('team_members').update(member).eq('id', member.id)
    if (error) throw error
  } else {
    const { error } = await supabase.from('team_members').insert(member)
    if (error) throw error
  }
}

export async function deleteTeamMember(id) {
  const { error } = await supabase.from('team_members').delete().eq('id', id)
  if (error) throw error
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

export async function getTestimonials() {
  const { data, error } = await supabase
    .from('testimonials').select('*').order('sort_order')
  if (error) throw error
  return data || []
}

export async function saveTestimonial(item) {
  if (item.id) {
    const { error } = await supabase.from('testimonials').update(item).eq('id', item.id)
    if (error) throw error
  } else {
    const { error } = await supabase.from('testimonials').insert(item)
    if (error) throw error
  }
}

export async function deleteTestimonial(id) {
  const { error } = await supabase.from('testimonials').delete().eq('id', id)
  if (error) throw error
}

export async function toggleTestimonial(id, active) {
  const { error } = await supabase.from('testimonials').update({ active }).eq('id', id)
  if (error) throw error
}

// ─── FAQs ─────────────────────────────────────────────────────────────────────

export async function getFaqs() {
  const { data, error } = await supabase
    .from('faqs').select('*').order('sort_order')
  if (error) throw error
  return data || []
}

export async function saveFaq(item) {
  if (item.id) {
    const { error } = await supabase.from('faqs').update(item).eq('id', item.id)
    if (error) throw error
  } else {
    const { error } = await supabase.from('faqs').insert(item)
    if (error) throw error
  }
}

export async function deleteFaq(id) {
  const { error } = await supabase.from('faqs').delete().eq('id', id)
  if (error) throw error
}

// ─── Services ─────────────────────────────────────────────────────────────────

export async function getServiceOverrides() {
  const { data, error } = await supabase.from('services').select('*')
  if (error) throw error
  return Object.fromEntries((data || []).map(s => [s.id, s]))
}

export async function saveServiceOverride(id, price, description) {
  const { error } = await supabase.from('services').upsert({
    id, price, description, updated_at: new Date().toISOString(),
  })
  if (error) throw error
}

// ─── Quote Requests ───────────────────────────────────────────────────────────

export async function getQuoteRequests(status = null) {
  let q = supabase
    .from('quote_requests')
    .select('*')
    .order('created_at', { ascending: false })
  if (status) q = q.eq('status', status)
  const { data, error } = await q
  if (error) throw error
  return data || []
}

export async function updateQuoteStatus(id, status, notes = '') {
  const { error } = await supabase
    .from('quote_requests')
    .update({ status, notes })
    .eq('id', id)
  if (error) throw error
}

// ─── Contact Messages ─────────────────────────────────────────────────────────

export async function getMessages(status = null) {
  let q = supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false })
  if (status) q = q.eq('status', status)
  const { data, error } = await q
  if (error) throw error
  return data || []
}

export async function updateMessageStatus(id, status) {
  const { error } = await supabase
    .from('contact_messages')
    .update({ status })
    .eq('id', id)
  if (error) throw error
}

// ─── Dashboard Stats ──────────────────────────────────────────────────────────

export async function getDashboardStats() {
  const [quotes, messages] = await Promise.all([
    supabase.from('quote_requests').select('status, created_at'),
    supabase.from('contact_messages').select('status, created_at'),
  ])

  const now   = new Date()
  const week  = new Date(now - 7 * 24 * 60 * 60 * 1000)
  const qData = quotes.data  || []
  const mData = messages.data || []

  return {
    totalQuotes:      qData.length,
    newQuotes:        qData.filter(q => q.status === 'new').length,
    quotesThisWeek:   qData.filter(q => new Date(q.created_at) > week).length,
    totalMessages:    mData.length,
    unreadMessages:   mData.filter(m => m.status === 'unread').length,
    messagesThisWeek: mData.filter(m => new Date(m.created_at) > week).length,
  }
}
