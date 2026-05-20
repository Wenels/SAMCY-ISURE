import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icons'
import { supabase } from '../lib/supabase'
import {
  getSettings, saveSettings,
  getTeam, saveTeamMember, deleteTeamMember,
  getTestimonials, saveTestimonial, deleteTestimonial, toggleTestimonial,
  getFaqs, saveFaq, deleteFaq,
  getServiceOverrides, saveServiceOverride,
  getQuoteRequests, updateQuoteStatus,
  getMessages, updateMessageStatus,
  getDashboardStats,
} from '../lib/adminApi'
import { SERVICES as DEFAULT_SERVICES } from '../data/constants'

// ── Styles ──────────────────────────────────────────────────────────────────
const A = {
  sidebar: { width: 240, background: '#0D3D25', minHeight: '100vh', padding: '24px 0', flexShrink: 0, position: 'sticky', top: 0, display: 'flex', flexDirection: 'column' },
  content: { flex: 1, background: '#F8FAF9', minHeight: '100vh', overflowX: 'hidden' },
  header:  { background: '#fff', borderBottom: '1px solid #D1FAE5', padding: '16px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  body:    { padding: '28px' },
  sideTab: (active) => ({ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 20px', cursor: 'pointer', background: active ? 'rgba(244,185,66,0.15)' : 'transparent', borderLeft: active ? '3px solid #F4B942' : '3px solid transparent', color: active ? '#F4B942' : 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: active ? 600 : 400, transition: 'all 0.18s', userSelect: 'none', fontFamily: "'DM Sans',sans-serif" }),
  card:  { background: '#fff', borderRadius: 12, padding: 24, border: '1px solid #D1FAE5', boxShadow: '0 1px 8px rgba(27,94,59,0.06)', marginBottom: 20 },
  card2: { background: '#fff', borderRadius: 12, padding: 20, border: '1px solid #D1FAE5', marginBottom: 12 },
  label: { display: 'block', fontSize: 13, fontWeight: 500, color: '#374151', marginBottom: 5 },
  input: { width: '100%', padding: '10px 14px', borderRadius: 8, border: '1.5px solid #D1FAE5', fontSize: 14, fontFamily: "'DM Sans',sans-serif", color: '#0D2B1A', outline: 'none', boxSizing: 'border-box', background: '#fff' },
  textarea: { width: '100%', padding: '10px 14px', borderRadius: 8, border: '1.5px solid #D1FAE5', fontSize: 14, fontFamily: "'DM Sans',sans-serif", color: '#0D2B1A', outline: 'none', boxSizing: 'border-box', resize: 'vertical', minHeight: 80, background: '#fff' },
  select: { width: '100%', padding: '9px 14px', borderRadius: 8, border: '1.5px solid #D1FAE5', fontSize: 14, fontFamily: "'DM Sans',sans-serif", color: '#0D2B1A', outline: 'none', boxSizing: 'border-box', background: '#fff' },
  btn:  (color='#1B5E3B') => ({ background: color, color: '#fff', border: 'none', padding: '9px 20px', borderRadius: 8, cursor: 'pointer', fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans',sans-serif", display: 'inline-flex', alignItems: 'center', gap: 6 }),
  btnO: { background: 'transparent', color: '#1B5E3B', border: '1.5px solid #1B5E3B', padding: '8px 18px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans',sans-serif", display: 'inline-flex', alignItems: 'center', gap: 6 },
  btnD: { background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA', padding: '7px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500, fontFamily: "'DM Sans',sans-serif", display: 'inline-flex', alignItems: 'center', gap: 6 },
  th: { padding: '10px 14px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: 0.5, borderBottom: '1px solid #E5E7EB', background: '#F9FAFB' },
  td: { padding: '12px 14px', fontSize: 14, color: '#374151', borderBottom: '1px solid #F3F4F6', verticalAlign: 'middle' },
  badge: (color, bg) => ({ display: 'inline-block', padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, color, background: bg }),
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
  grid3: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 },
}

const TABS = [
  { id: 'dashboard',    icon: 'barChart',   label: 'Dashboard' },
  { id: 'brand',        icon: 'building',   label: 'Brand & Company' },
  { id: 'contact',      icon: 'phone',      label: 'Contact Info' },
  { id: 'stats',        icon: 'trendingUp', label: 'Statistics' },
  { id: 'team',         icon: 'users',      label: 'Team Members' },
  { id: 'testimonials', icon: 'star',       label: 'Testimonials' },
  { id: 'services',     icon: 'shield',     label: 'Services' },
  { id: 'faqs',         icon: 'helpCircle', label: 'FAQs' },
  { id: 'quotes',       icon: 'clipboard',  label: 'Quote Requests' },
  { id: 'messages',     icon: 'inbox',      label: 'Messages' },
]

// ── Helper components ────────────────────────────────────────────────────────
function Toast({ msg, type = 'success', onClose }) {
  useEffect(() => { if (msg) { const t = setTimeout(onClose, 3500); return () => clearTimeout(t) } }, [msg])
  if (!msg) return null
  return (
    <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999, background: type === 'success' ? '#1B5E3B' : '#DC2626', color: '#fff', padding: '14px 22px', borderRadius: 10, fontSize: 14, fontWeight: 600, boxShadow: '0 4px 20px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: 10, fontFamily: "'DM Sans',sans-serif", animation: 'slideUp .25s ease' }}>
      <Icon name={type === 'success' ? 'checkCircle' : 'xCircle'} size={16} color="#fff" strokeWidth={2} />
      {msg}
    </div>
  )
}

function Spinner() {
  return <span style={{ width: 16, height: 16, border: '2.5px solid rgba(255,255,255,.3)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin .7s linear infinite' }} />
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, color: '#0D2B1A', marginBottom: 4 }}>{children}</h2>
      {sub && <p style={{ color: '#6B7280', fontSize: 14 }}>{sub}</p>}
    </div>
  )
}

function StatusBadge({ status }) {
  const map = { new: ['#1B5E3B','#F0F9F4'], contacted: ['#D97706','#FEF3C7'], converted: ['#2563EB','#EFF6FF'], closed: ['#6B7280','#F3F4F6'], unread: ['#1B5E3B','#F0F9F4'], read: ['#6B7280','#F3F4F6'], replied: ['#2563EB','#EFF6FF'], archived: ['#9CA3AF','#F9FAFB'] }
  const [color, bg] = map[status] || ['#6B7280','#F3F4F6']
  return <span style={A.badge(color, bg)}>{status}</span>
}

function ConfirmModal({ msg, onConfirm, onCancel }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.45)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 14, padding: 28, maxWidth: 380, width: '100%', fontFamily: "'DM Sans',sans-serif" }}>
        <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#FEF2F2', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
          <Icon name="xCircle" size={24} color="#DC2626" strokeWidth={1.75} />
        </div>
        <h3 style={{ fontSize: 18, color: '#0D2B1A', marginBottom: 10 }}>Are you sure?</h3>
        <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 22 }}>{msg}</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={A.btnO} onClick={onCancel}>Cancel</button>
          <button style={A.btn('#DC2626')} onClick={onConfirm}>
            <Icon name="trash" size={14} color="#fff" strokeWidth={2} /> Delete
          </button>
        </div>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════
// LOGIN PAGE — Uses Supabase Auth (email + password)
// ══════════════════════════════════════════════════════════════════
function LoginPage({ onLogin }) {
  const [email,   setEmail]   = useState('')
  const [pw,      setPw]      = useState('')
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const [showPw,  setShowPw]  = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (!email || !pw) return setError('Please enter your email and password.')
    setLoading(true)
    setError('')
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: pw,
      })
      if (authError) throw authError
      if (data.session) onLogin()
    } catch (err) {
      console.error('Login error:', err)
      setError(
        err.message === 'Invalid login credentials'
          ? 'Incorrect email or password. Please try again.'
          : err.message || 'Login failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#0D3D25,#1B5E3B)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, fontFamily: "'DM Sans',sans-serif" }}>
      <div style={{ background: '#fff', borderRadius: 20, padding: '40px 36px', width: '100%', maxWidth: 400, boxShadow: '0 20px 60px rgba(0,0,0,.3)' }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: 'linear-gradient(135deg,#1B5E3B,#2E7D52)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
            <Icon name="key" size={28} color="#F4B942" strokeWidth={1.75} />
          </div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, color: '#0D2B1A', marginBottom: 4 }}>Admin Panel</h1>
          <p style={{ color: '#6B7280', fontSize: 14 }}>Samcy Insurance — Authorised Staff Only</p>
        </div>

        {/* Form */}
        <form onSubmit={submit}>
          <div style={{ marginBottom: 16 }}>
            <label style={A.label}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}>
                <Icon name="mail" size={16} color="#9CA3AF" strokeWidth={1.75} />
              </div>
              <input
                type="email"
                style={{ ...A.input, paddingLeft: 38, fontSize: 15 }}
                value={email}
                onChange={e => { setEmail(e.target.value); setError('') }}
                placeholder="admin@samcyinsurance.co.ke"
                autoComplete="email"
                autoFocus
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={A.label}>Password</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}>
                <Icon name="lock" size={16} color="#9CA3AF" strokeWidth={1.75} />
              </div>
              <input
                type={showPw ? 'text' : 'password'}
                style={{ ...A.input, paddingLeft: 38, paddingRight: 42, fontSize: 15 }}
                value={pw}
                onChange={e => { setPw(e.target.value); setError('') }}
                placeholder="Your password"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', padding: 4 }}
              >
                <Icon name={showPw ? 'eyeOff' : 'eye'} size={16} color="#9CA3AF" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, padding: '10px 14px', color: '#DC2626', fontSize: 13, marginBottom: 16, display: 'flex', gap: 8, alignItems: 'center' }}>
              <Icon name="xCircle" size={14} color="#DC2626" strokeWidth={2} />
              {error}
            </div>
          )}

          <button
            type="submit"
            style={{ ...A.btn(), width: '100%', justifyContent: 'center', padding: '13px 0', fontSize: 15 }}
            disabled={loading}
          >
            {loading ? <Spinner /> : <Icon name="arrowRight" size={16} color="#fff" strokeWidth={2} />}
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Help text */}
        <div style={{ marginTop: 24, padding: '14px 16px', background: '#F0F9F4', borderRadius: 10, border: '1px solid #D1FAE5' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <Icon name="helpCircle" size={15} color="#1B5E3B" strokeWidth={2} style={{ marginTop: 1, flexShrink: 0 }} />
            <div style={{ fontSize: 12, color: '#4B5563', lineHeight: 1.6 }}>
              <strong style={{ color: '#0D2B1A' }}>First time?</strong> Create an admin user in your{' '}
              <strong>Supabase Dashboard</strong> → Authentication → Users → Add User.
              Use that email and password to log in here.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════
// TAB: DASHBOARD
// ══════════════════════════════════════════════════════════════════
function TabDashboard() {
  const [stats,   setStats]   = useState(null)
  const [quotes,  setQuotes]  = useState([])
  const [msgs,    setMsgs]    = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getDashboardStats(), getQuoteRequests(), getMessages()])
      .then(([s, q, m]) => { setStats(s); setQuotes(q.slice(0, 6)); setMsgs(m.slice(0, 6)) })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#6B7280' }}>Loading dashboard...</div>

  const statCards = [
    { label: 'Total Quote Requests', value: stats?.totalQuotes,      iconName: 'clipboard',  color: '#1B5E3B' },
    { label: 'New (Unread) Quotes',  value: stats?.newQuotes,        iconName: 'bell',       color: '#D97706' },
    { label: 'Quotes This Week',     value: stats?.quotesThisWeek,   iconName: 'trendingUp', color: '#2563EB' },
    { label: 'Total Messages',       value: stats?.totalMessages,    iconName: 'inbox',      color: '#7C3AED' },
    { label: 'Unread Messages',      value: stats?.unreadMessages,   iconName: 'mail',       color: '#DC2626' },
    { label: 'Messages This Week',   value: stats?.messagesThisWeek, iconName: 'zap',        color: '#0891B2' },
  ]

  return (
    <div>
      <SectionTitle sub="Overview of your website activity">Dashboard</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 16, marginBottom: 28 }}>
        {statCards.map(({ label, value, iconName, color }) => (
          <div key={label} style={{ background: '#fff', border: '1px solid #D1FAE5', borderRadius: 12, padding: '18px 20px', boxShadow: '0 1px 6px rgba(27,94,59,.06)' }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
              <Icon name={iconName} size={20} color={color} strokeWidth={1.75} />
            </div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 800, color }}>{value ?? '–'}</div>
            <div style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      {[
        { title: 'Recent Quote Requests',   data: quotes, cols: ['Name','Insurance','Phone','Date','Status'] },
        { title: 'Recent Contact Messages', data: msgs,   cols: ['Name','Subject','Email','Date','Status'] },
      ].map(({ title, data, cols }) => (
        <div key={title} style={A.card}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#0D2B1A', marginBottom: 16 }}>{title}</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead><tr>{cols.map(h => <th key={h} style={A.th}>{h}</th>)}</tr></thead>
              <tbody>
                {data.length === 0
                  ? <tr><td colSpan={5} style={{ ...A.td, textAlign: 'center', color: '#9CA3AF', padding: 28 }}>No records yet</td></tr>
                  : data.map(row => (
                    <tr key={row.id}>
                      <td style={A.td}><strong>{row.name}</strong><br/><span style={{ color: '#9CA3AF', fontSize: 12 }}>{row.email}</span></td>
                      <td style={A.td}>{row.insurance_type || row.subject || '—'}</td>
                      <td style={A.td}>{row.phone || row.email}</td>
                      <td style={A.td}>{new Date(row.created_at).toLocaleDateString()}</td>
                      <td style={A.td}><StatusBadge status={row.status} /></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════
// TAB: BRAND
// ══════════════════════════════════════════════════════════════════
function TabBrand({ toast }) {
  const [data, setData]     = useState({ brand_name:'', brand_tagline:'', brand_ira_number:'', hero_badge:'', about_story_1:'', about_story_2:'', about_story_3:'', about_stat_clients:'', about_stat_claims:'', about_stat_satisfaction:'', about_stat_years:'' })
  const [saving, setSaving] = useState(false)

  useEffect(() => { getSettings().then(s => setData(prev => ({ ...prev, ...s }))) }, [])
  const set = k => e => setData(d => ({ ...d, [k]: e.target.value }))

  async function save() {
    setSaving(true)
    try { await saveSettings(data); toast('Brand settings saved!') }
    catch (err) { console.error(err); toast('Save failed — check Supabase auth', 'error') }
    finally { setSaving(false) }
  }

  return (
    <div>
      <SectionTitle sub="Edit your company name, tagline, registration and story">Brand & Company</SectionTitle>
      <div style={A.card}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0D2B1A', marginBottom: 18 }}>Company Identity</h3>
        <div style={A.grid2}>
          <div><label style={A.label}>Company Name</label><input style={A.input} value={data.brand_name} onChange={set('brand_name')} placeholder="SAMCY Insurance" /></div>
          <div><label style={A.label}>IRA Registration Number</label><input style={A.input} value={data.brand_ira_number} onChange={set('brand_ira_number')} placeholder="IRA-A123456" /></div>
        </div>
        <div style={{ marginTop: 14 }}><label style={A.label}>Company Tagline (Footer)</label><input style={A.input} value={data.brand_tagline} onChange={set('brand_tagline')} /></div>
        <div style={{ marginTop: 14 }}><label style={A.label}>Hero Badge Text (Homepage)</label><input style={A.input} value={data.hero_badge} onChange={set('hero_badge')} placeholder="Kenya's Trusted Insurance Partner" /></div>
      </div>
      <div style={A.card}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0D2B1A', marginBottom: 18 }}>About Page — Company Story</h3>
        {[['about_story_1','Paragraph 1 (Mission Statement)'],['about_story_2','Paragraph 2 (Core Belief)'],['about_story_3','Paragraph 3 (Goal)']].map(([key, label]) => (
          <div key={key} style={{ marginBottom: 14 }}><label style={A.label}>{label}</label><textarea style={A.textarea} value={data[key]} onChange={set(key)} /></div>
        ))}
      </div>
      <div style={A.card}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0D2B1A', marginBottom: 18 }}>About Page — Social Proof Numbers</h3>
        <div style={A.grid2}>
          {[['about_stat_clients','Clients Protected'],['about_stat_claims','Claims Paid Out'],['about_stat_satisfaction','Client Satisfaction'],['about_stat_years','Years of Service']].map(([key, label]) => (
            <div key={key}><label style={A.label}>{label}</label><input style={A.input} value={data[key]} onChange={set(key)} placeholder="5,000+" /></div>
          ))}
        </div>
      </div>
      <button style={A.btn()} onClick={save} disabled={saving}>
        {saving ? <Spinner /> : <Icon name="save" size={14} color="#fff" strokeWidth={2} />} Save Brand Settings
      </button>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════
// TAB: CONTACT
// ══════════════════════════════════════════════════════════════════
function TabContact({ toast }) {
  const [data, setData]     = useState({ contact_address:'', contact_phone1:'', contact_phone2:'', contact_email:'', contact_whatsapp:'', contact_hours:'', map_query:'' })
  const [saving, setSaving] = useState(false)

  useEffect(() => { getSettings().then(s => setData(prev => ({ ...prev, ...s }))) }, [])
  const set = k => e => setData(d => ({ ...d, [k]: e.target.value }))

  async function save() {
    setSaving(true)
    try { await saveSettings(data); toast('Contact info saved!') }
    catch (err) { console.error(err); toast('Save failed — check Supabase auth', 'error') }
    finally { setSaving(false) }
  }

  return (
    <div>
      <SectionTitle sub="Update your address, phone numbers, email and map location">Contact Information</SectionTitle>
      <div style={A.card}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0D2B1A', marginBottom: 18 }}>Office Details</h3>
        <div style={{ marginBottom: 14 }}><label style={A.label}>Office Address</label><textarea style={{ ...A.textarea, minHeight: 60 }} value={data.contact_address} onChange={set('contact_address')} /></div>
        <div style={A.grid2}>
          <div><label style={A.label}>Phone Number 1</label><input style={A.input} value={data.contact_phone1} onChange={set('contact_phone1')} placeholder="+254 700 000 000" /></div>
          <div><label style={A.label}>Phone Number 2 (optional)</label><input style={A.input} value={data.contact_phone2} onChange={set('contact_phone2')} placeholder="020 810 0450" /></div>
        </div>
      </div>
      <div style={A.card}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0D2B1A', marginBottom: 18 }}>Digital Contact</h3>
        <div style={A.grid2}>
          <div><label style={A.label}>Email Address</label><input style={A.input} type="email" value={data.contact_email} onChange={set('contact_email')} /></div>
          <div><label style={A.label}>WhatsApp Number</label><input style={A.input} value={data.contact_whatsapp} onChange={set('contact_whatsapp')} placeholder="+254 789 668 042" /></div>
        </div>
      </div>
      <div style={A.card}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0D2B1A', marginBottom: 18 }}>Working Hours</h3>
        <textarea style={{ ...A.textarea, minHeight: 80 }} value={data.contact_hours} onChange={set('contact_hours')} placeholder="Mon–Fri: 8:00am – 6:00pm&#10;Saturday: 9:00am – 1:00pm&#10;Sunday: Closed" />
      </div>
      <div style={A.card}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0D2B1A', marginBottom: 6 }}>Map Address Query</h3>
        <p style={{ color: '#6B7280', fontSize: 13, marginBottom: 12 }}>This is what the embedded map searches for. Test it at <strong>maps.google.com</strong> first.</p>
        <input style={A.input} value={data.map_query} onChange={set('map_query')} placeholder="Kimathi Street Nairobi CBD Kenya" />
      </div>
      <button style={A.btn()} onClick={save} disabled={saving}>
        {saving ? <Spinner /> : <Icon name="save" size={14} color="#fff" strokeWidth={2} />} Save Contact Info
      </button>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════
// TAB: STATISTICS
// ══════════════════════════════════════════════════════════════════
function TabStats({ toast }) {
  const [data, setData]     = useState({ stat_1_value:'5,000+', stat_1_label:'Happy Clients', stat_2_value:'7', stat_2_label:'Insurance Products', stat_3_value:'98%', stat_3_label:'Satisfaction Rate', stat_4_value:'48hrs', stat_4_label:'Claims Processing', stat_5_value:'10+', stat_5_label:'Years Experience' })
  const [saving, setSaving] = useState(false)

  useEffect(() => { getSettings().then(s => setData(prev => ({ ...prev, ...s }))) }, [])
  const set = k => e => setData(d => ({ ...d, [k]: e.target.value }))

  async function save() {
    setSaving(true)
    try { await saveSettings(data); toast('Statistics saved!') }
    catch (err) { console.error(err); toast('Save failed — check Supabase auth', 'error') }
    finally { setSaving(false) }
  }

  return (
    <div>
      <SectionTitle sub="Edit the animated numbers shown on the homepage stats bar">Statistics</SectionTitle>
      <div style={A.card}>
        {[1,2,3,4,5].map(n => (
          <div key={n} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 12, marginBottom: 14, alignItems: 'end' }}>
            <div><label style={A.label}>Stat {n} Value</label><input style={A.input} value={data[`stat_${n}_value`]} onChange={set(`stat_${n}_value`)} /></div>
            <div><label style={A.label}>Stat {n} Label</label><input style={A.input} value={data[`stat_${n}_label`]} onChange={set(`stat_${n}_label`)} /></div>
          </div>
        ))}
      </div>
      <button style={A.btn()} onClick={save} disabled={saving}>
        {saving ? <Spinner /> : <Icon name="save" size={14} color="#fff" strokeWidth={2} />} Save Statistics
      </button>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════
// TAB: TEAM
// ══════════════════════════════════════════════════════════════════
function TabTeam({ toast }) {
  const [team, setTeam]       = useState([])
  const [editing, setEditing] = useState(null)
  const [saving, setSaving]   = useState(false)
  const [confirm, setConfirm] = useState(null)

  const load = () => getTeam().then(setTeam)
  useEffect(() => { load() }, [])
  const blank = { name:'', role:'', initials:'', sort_order: team.length + 1 }

  async function save() {
    if (!editing.name || !editing.role || !editing.initials) return toast('Please fill all fields', 'error')
    setSaving(true)
    try { await saveTeamMember(editing); toast(editing.id ? 'Member updated!' : 'Member added!'); setEditing(null); load() }
    catch (err) { console.error(err); toast('Save failed', 'error') }
    finally { setSaving(false) }
  }

  async function del(id) {
    try { await deleteTeamMember(id); toast('Member deleted'); load() }
    catch (err) { console.error(err); toast('Delete failed', 'error') }
    setConfirm(null)
  }

  return (
    <div>
      <SectionTitle sub="Add, edit or remove team members shown on the About page">Team Members</SectionTitle>
      {confirm && <ConfirmModal msg={`Delete ${confirm.name}?`} onConfirm={() => del(confirm.id)} onCancel={() => setConfirm(null)} />}
      {editing && (
        <div style={{ ...A.card, border: '2px solid #1B5E3B', marginBottom: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0D2B1A', marginBottom: 16 }}>{editing.id ? 'Edit Member' : 'Add New Member'}</h3>
          <div style={A.grid3}>
            <div><label style={A.label}>Full Name *</label><input style={A.input} value={editing.name} onChange={e => setEditing(s => ({ ...s, name: e.target.value }))} placeholder="James Mwangi" /></div>
            <div><label style={A.label}>Role / Title *</label><input style={A.input} value={editing.role} onChange={e => setEditing(s => ({ ...s, role: e.target.value }))} placeholder="CEO & Founder" /></div>
            <div><label style={A.label}>Initials (2–3 letters) *</label><input style={A.input} maxLength={3} value={editing.initials} onChange={e => setEditing(s => ({ ...s, initials: e.target.value.toUpperCase() }))} placeholder="JM" /></div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <button style={A.btn()} onClick={save} disabled={saving}>{saving ? <Spinner /> : <Icon name="save" size={14} color="#fff" strokeWidth={2} />} Save</button>
            <button style={A.btnO} onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </div>
      )}
      <div style={{ marginBottom: 16, textAlign: 'right' }}>
        <button style={A.btn()} onClick={() => setEditing(blank)}>
          <Icon name="plus" size={14} color="#fff" strokeWidth={2.5} /> Add Team Member
        </button>
      </div>
      <div style={A.card}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr>{['Avatar','Name','Role','Actions'].map(h => <th key={h} style={A.th}>{h}</th>)}</tr></thead>
          <tbody>
            {team.length === 0
              ? <tr><td colSpan={4} style={{ ...A.td, textAlign: 'center', color: '#9CA3AF', padding: 32 }}>No team members yet.</td></tr>
              : team.map(m => (
                <tr key={m.id}>
                  <td style={A.td}><div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,#1B5E3B,#2E7D52)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 14 }}>{m.initials}</div></td>
                  <td style={{ ...A.td, fontWeight: 600 }}>{m.name}</td>
                  <td style={A.td}>{m.role}</td>
                  <td style={A.td}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button style={A.btnO} onClick={() => setEditing(m)}><Icon name="edit" size={13} color="#1B5E3B" strokeWidth={2} /> Edit</button>
                      <button style={A.btnD} onClick={() => setConfirm(m)}><Icon name="trash" size={13} color="#DC2626" strokeWidth={2} /> Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════
// TAB: TESTIMONIALS
// ══════════════════════════════════════════════════════════════════
function TabTestimonials({ toast }) {
  const [items, setItems]     = useState([])
  const [editing, setEditing] = useState(null)
  const [saving, setSaving]   = useState(false)
  const [confirm, setConfirm] = useState(null)

  const load = () => getTestimonials().then(setItems)
  useEffect(() => { load() }, [])
  const blank = { name:'', location:'', text:'', rating:5, active:true, sort_order: items.length + 1 }

  async function save() {
    if (!editing.name || !editing.text) return toast('Name and review text are required', 'error')
    setSaving(true)
    try { await saveTestimonial(editing); toast(editing.id ? 'Updated!' : 'Added!'); setEditing(null); load() }
    catch (err) { console.error(err); toast('Save failed', 'error') }
    finally { setSaving(false) }
  }

  async function toggle(id, active) {
    try { await toggleTestimonial(id, !active); load() }
    catch (err) { console.error(err); toast('Failed', 'error') }
  }

  async function del(id) {
    try { await deleteTestimonial(id); toast('Deleted'); load() }
    catch (err) { console.error(err); toast('Delete failed', 'error') }
    setConfirm(null)
  }

  return (
    <div>
      <SectionTitle sub="Manage client testimonials shown across the website">Testimonials</SectionTitle>
      {confirm && <ConfirmModal msg={`Delete ${confirm.name}'s testimonial?`} onConfirm={() => del(confirm.id)} onCancel={() => setConfirm(null)} />}
      {editing && (
        <div style={{ ...A.card, border: '2px solid #1B5E3B', marginBottom: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0D2B1A', marginBottom: 16 }}>{editing.id ? 'Edit Testimonial' : 'Add Testimonial'}</h3>
          <div style={A.grid3}>
            <div><label style={A.label}>Client Name *</label><input style={A.input} value={editing.name} onChange={e => setEditing(s => ({ ...s, name: e.target.value }))} placeholder="Mary Kamau" /></div>
            <div><label style={A.label}>Location</label><input style={A.input} value={editing.location} onChange={e => setEditing(s => ({ ...s, location: e.target.value }))} placeholder="Nairobi" /></div>
            <div><label style={A.label}>Star Rating</label><select style={A.select} value={editing.rating} onChange={e => setEditing(s => ({ ...s, rating: Number(e.target.value) }))}>{[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}</select></div>
          </div>
          <div style={{ marginTop: 14 }}><label style={A.label}>Review Text *</label><textarea style={A.textarea} value={editing.text} onChange={e => setEditing(s => ({ ...s, text: e.target.value }))} /></div>
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <button style={A.btn()} onClick={save} disabled={saving}>{saving ? <Spinner /> : <Icon name="save" size={14} color="#fff" strokeWidth={2} />} Save</button>
            <button style={A.btnO} onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </div>
      )}
      <div style={{ marginBottom: 16, textAlign: 'right' }}>
        <button style={A.btn()} onClick={() => setEditing(blank)}>
          <Icon name="plus" size={14} color="#fff" strokeWidth={2.5} /> Add Testimonial
        </button>
      </div>
      {items.map(t => (
        <div key={t.id} style={{ ...A.card2, opacity: t.active ? 1 : 0.55, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
              <strong style={{ fontSize: 15, color: '#0D2B1A' }}>{t.name}</strong>
              <span style={{ color: '#9CA3AF', fontSize: 13 }}>{t.location}</span>
              <div style={{ display: 'flex', gap: 2 }}>{Array.from({ length: t.rating }).map((_,j) => <Icon key={j} name="star" size={13} color="#F4B942" strokeWidth={1.5} filled />)}</div>
              <span style={A.badge(t.active ? '#1B5E3B' : '#6B7280', t.active ? '#F0F9F4' : '#F3F4F6')}>{t.active ? 'Active' : 'Hidden'}</span>
            </div>
            <p style={{ color: '#4B5563', fontSize: 14, lineHeight: 1.6 }}>"{t.text}"</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
            <button style={A.btnO} onClick={() => toggle(t.id, t.active)}><Icon name={t.active ? 'eyeOff' : 'eye'} size={13} color="#1B5E3B" strokeWidth={2} /> {t.active ? 'Hide' : 'Show'}</button>
            <button style={A.btnO} onClick={() => setEditing(t)}><Icon name="edit" size={13} color="#1B5E3B" strokeWidth={2} /></button>
            <button style={A.btnD} onClick={() => setConfirm(t)}><Icon name="trash" size={13} color="#DC2626" strokeWidth={2} /></button>
          </div>
        </div>
      ))}
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════
// TAB: SERVICES
// ══════════════════════════════════════════════════════════════════
function TabServices({ toast }) {
  const [overrides, setOverrides] = useState({})
  const [saving, setSaving]       = useState(null)

  useEffect(() => { getServiceOverrides().then(setOverrides) }, [])
  const update = (id, field, val) => setOverrides(prev => ({ ...prev, [id]: { ...prev[id], [field]: val, id } }))

  async function save(id) {
    setSaving(id)
    try {
      const o = overrides[id] || {}
      await saveServiceOverride(id, o.price, o.description)
      toast('Service updated!')
    } catch (err) { console.error(err); toast('Save failed', 'error') }
    finally { setSaving(null) }
  }

  return (
    <div>
      <SectionTitle sub="Edit the price and description for each insurance service">Services Pricing & Descriptions</SectionTitle>
      <div style={{ background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 8, padding: '12px 16px', marginBottom: 24, fontSize: 14, color: '#92400E', display: 'flex', gap: 8, alignItems: 'center' }}>
        <Icon name="helpCircle" size={16} color="#92400E" strokeWidth={2} />
        Leave a field blank to keep the default from the code. Only fill what you want to override.
      </div>
      {DEFAULT_SERVICES.map(s => {
        const o = overrides[s.id] || {}
        return (
          <div key={s.id} style={A.card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: '#F0F9F4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={s.icon} size={22} color="#1B5E3B" strokeWidth={1.75} />
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#0D2B1A' }}>{s.title}</h3>
                <span style={{ fontSize: 12, color: '#9CA3AF' }}>Default price: {s.price}</span>
              </div>
            </div>
            <div style={A.grid2}>
              <div><label style={A.label}>Price Override</label><input style={A.input} value={o.price || ''} onChange={e => update(s.id, 'price', e.target.value)} placeholder={s.price} /></div>
              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button style={{ ...A.btn(), width: '100%', justifyContent: 'center' }} onClick={() => save(s.id)} disabled={saving === s.id}>
                  {saving === s.id ? <Spinner /> : <Icon name="save" size={14} color="#fff" strokeWidth={2} />} Save
                </button>
              </div>
            </div>
            <div style={{ marginTop: 12 }}><label style={A.label}>Description Override</label><textarea style={{ ...A.textarea, minHeight: 60 }} value={o.description || ''} onChange={e => update(s.id, 'description', e.target.value)} placeholder={s.desc} /></div>
          </div>
        )
      })}
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════
// TAB: FAQs
// ══════════════════════════════════════════════════════════════════
function TabFaqs({ toast }) {
  const [items, setItems]     = useState([])
  const [editing, setEditing] = useState(null)
  const [saving, setSaving]   = useState(false)
  const [confirm, setConfirm] = useState(null)

  const load = () => getFaqs().then(setItems)
  useEffect(() => { load() }, [])
  const blank = { question:'', answer:'', active:true, sort_order: items.length + 1 }

  async function save() {
    if (!editing.question || !editing.answer) return toast('Question and answer are required', 'error')
    setSaving(true)
    try { await saveFaq(editing); toast(editing.id ? 'FAQ updated!' : 'FAQ added!'); setEditing(null); load() }
    catch (err) { console.error(err); toast('Save failed', 'error') }
    finally { setSaving(false) }
  }

  async function del(id) {
    try { await deleteFaq(id); toast('FAQ deleted'); load() }
    catch (err) { console.error(err); toast('Delete failed', 'error') }
    setConfirm(null)
  }

  return (
    <div>
      <SectionTitle sub="Manage the FAQ accordion on the Policies page">Frequently Asked Questions</SectionTitle>
      {confirm && <ConfirmModal msg="Delete this FAQ?" onConfirm={() => del(confirm)} onCancel={() => setConfirm(null)} />}
      {editing && (
        <div style={{ ...A.card, border: '2px solid #1B5E3B', marginBottom: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0D2B1A', marginBottom: 16 }}>{editing.id ? 'Edit FAQ' : 'Add FAQ'}</h3>
          <div style={{ marginBottom: 14 }}><label style={A.label}>Question *</label><input style={A.input} value={editing.question} onChange={e => setEditing(s => ({ ...s, question: e.target.value }))} placeholder="How do I get a quote?" /></div>
          <div style={{ marginBottom: 14 }}><label style={A.label}>Answer *</label><textarea style={A.textarea} value={editing.answer} onChange={e => setEditing(s => ({ ...s, answer: e.target.value }))} /></div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button style={A.btn()} onClick={save} disabled={saving}>{saving ? <Spinner /> : <Icon name="save" size={14} color="#fff" strokeWidth={2} />} Save</button>
            <button style={A.btnO} onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </div>
      )}
      <div style={{ marginBottom: 16, textAlign: 'right' }}>
        <button style={A.btn()} onClick={() => setEditing(blank)}>
          <Icon name="plus" size={14} color="#fff" strokeWidth={2.5} /> Add FAQ
        </button>
      </div>
      {items.map((f, i) => (
        <div key={f.id} style={{ ...A.card2, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 14, marginBottom: 4 }}>
              <span style={{ color: '#9CA3AF', marginRight: 8 }}>#{i + 1}</span>{f.question}
            </div>
            <p style={{ color: '#6B7280', fontSize: 13, lineHeight: 1.6 }}>{f.answer}</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
            <button style={A.btnO} onClick={() => setEditing(f)}><Icon name="edit" size={13} color="#1B5E3B" strokeWidth={2} /></button>
            <button style={A.btnD} onClick={() => setConfirm(f.id)}><Icon name="trash" size={13} color="#DC2626" strokeWidth={2} /></button>
          </div>
        </div>
      ))}
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════
// TAB: QUOTES
// ══════════════════════════════════════════════════════════════════
function TabQuotes({ toast }) {
  const [quotes, setQuotes]     = useState([])
  const [filter, setFilter]     = useState('')
  const [selected, setSelected] = useState(null)
  const [loading, setLoading]   = useState(true)

  const load = () => { setLoading(true); getQuoteRequests(filter || null).then(setQuotes).finally(() => setLoading(false)) }
  useEffect(() => { load() }, [filter])

  async function updateStatus(id, status) {
    try { await updateQuoteStatus(id, status); toast('Status updated!'); setSelected(prev => prev ? { ...prev, status } : null); load() }
    catch (err) { console.error(err); toast('Update failed', 'error') }
  }

  return (
    <div>
      <SectionTitle sub="View and manage all quote form submissions">Quote Requests</SectionTitle>
      {selected && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.45)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: 28, maxWidth: 480, width: '100%', fontFamily: "'DM Sans',sans-serif" }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <h3 style={{ fontSize: 18, color: '#0D2B1A' }}>Quote Request Details</h3>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><Icon name="x" size={20} color="#9CA3AF" strokeWidth={2.5} /></button>
            </div>
            {[['Name',selected.name],['Email',selected.email],['Phone',selected.phone],['Insurance Type',selected.insurance_type],['Coverage Amount',selected.coverage_amount||'—'],['Submitted',new Date(selected.created_at).toLocaleString()]].map(([k,v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #F3F4F6', fontSize: 14 }}>
                <span style={{ color: '#6B7280' }}>{k}</span><span style={{ fontWeight: 600, color: '#0D2B1A' }}>{v}</span>
              </div>
            ))}
            <div style={{ marginTop: 20 }}><label style={A.label}>Update Status</label>
              <select style={A.select} value={selected.status} onChange={e => updateStatus(selected.id, e.target.value)}>
                {['new','contacted','converted','closed'].map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>)}
              </select>
            </div>
            <button style={{ ...A.btn(), marginTop: 16, width: '100%', justifyContent: 'center' }} onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['', 'new', 'contacted', 'converted', 'closed'].map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{ padding: '7px 16px', borderRadius: 20, border: '1.5px solid', fontSize: 13, cursor: 'pointer', fontWeight: filter === s ? 700 : 400, background: filter === s ? '#1B5E3B' : '#fff', color: filter === s ? '#fff' : '#4B5563', borderColor: filter === s ? '#1B5E3B' : '#D1FAE5', fontFamily: "'DM Sans',sans-serif" }}>
            {s || 'All'}
          </button>
        ))}
      </div>
      <div style={A.card}>
        {loading ? <div style={{ textAlign: 'center', padding: 32, color: '#9CA3AF' }}>Loading...</div> : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr>{['Name','Insurance','Phone','Coverage','Date','Status',''].map(h => <th key={h} style={A.th}>{h}</th>)}</tr></thead>
              <tbody>
                {quotes.length === 0
                  ? <tr><td colSpan={7} style={{ ...A.td, textAlign: 'center', color: '#9CA3AF', padding: 36 }}>No quote requests found</td></tr>
                  : quotes.map(q => (
                    <tr key={q.id} style={{ cursor: 'pointer' }} onClick={() => setSelected(q)}>
                      <td style={A.td}><strong>{q.name}</strong><br/><span style={{ color: '#9CA3AF', fontSize: 12 }}>{q.email}</span></td>
                      <td style={A.td}>{q.insurance_type}</td>
                      <td style={A.td}>{q.phone}</td>
                      <td style={A.td}>{q.coverage_amount||'—'}</td>
                      <td style={A.td}>{new Date(q.created_at).toLocaleDateString()}</td>
                      <td style={A.td}><StatusBadge status={q.status} /></td>
                      <td style={A.td}><div style={{ display:'flex', alignItems:'center', gap:4, color:'#1B5E3B', fontSize:13 }}><Icon name="eye" size={13} color="#1B5E3B" strokeWidth={2} /> View</div></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════
// TAB: MESSAGES
// ══════════════════════════════════════════════════════════════════
function TabMessages({ toast }) {
  const [msgs, setMsgs]         = useState([])
  const [filter, setFilter]     = useState('')
  const [selected, setSelected] = useState(null)
  const [loading, setLoading]   = useState(true)

  const load = () => { setLoading(true); getMessages(filter || null).then(setMsgs).finally(() => setLoading(false)) }
  useEffect(() => { load() }, [filter])

  async function updateStatus(id, status) {
    try { await updateMessageStatus(id, status); toast('Status updated!'); setSelected(prev => prev ? { ...prev, status } : null); load() }
    catch (err) { console.error(err); toast('Update failed', 'error') }
  }

  return (
    <div>
      <SectionTitle sub="View and manage all contact form messages">Contact Messages</SectionTitle>
      {selected && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.45)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: 28, maxWidth: 520, width: '100%', fontFamily: "'DM Sans',sans-serif" }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <h3 style={{ fontSize: 18, color: '#0D2B1A' }}>Message from {selected.name}</h3>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><Icon name="x" size={20} color="#9CA3AF" strokeWidth={2.5} /></button>
            </div>
            {[['From',selected.name],['Email',selected.email],['Phone',selected.phone||'—'],['Subject',selected.subject||'—'],['Date',new Date(selected.created_at).toLocaleString()]].map(([k,v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid #F3F4F6', fontSize: 14 }}>
                <span style={{ color: '#6B7280' }}>{k}</span><span style={{ fontWeight: 600, color: '#0D2B1A' }}>{v}</span>
              </div>
            ))}
            <div style={{ background: '#F9FAFB', borderRadius: 8, padding: 14, marginTop: 12, fontSize: 14, lineHeight: 1.75, color: '#374151' }}>{selected.message}</div>
            <div style={{ marginTop: 16 }}><label style={A.label}>Update Status</label>
              <select style={A.select} value={selected.status} onChange={e => updateStatus(selected.id, e.target.value)}>
                {['unread','read','replied','archived'].map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <a href={`mailto:${selected.email}?subject=Re: ${selected.subject||'Your enquiry'}`} style={{ ...A.btn(), textDecoration: 'none', flex: 1, justifyContent: 'center' }}>
                <Icon name="mail" size={14} color="#fff" strokeWidth={2} /> Reply by Email
              </a>
              <button style={A.btnO} onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['', 'unread', 'read', 'replied', 'archived'].map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{ padding: '7px 16px', borderRadius: 20, border: '1.5px solid', fontSize: 13, cursor: 'pointer', fontWeight: filter === s ? 700 : 400, background: filter === s ? '#1B5E3B' : '#fff', color: filter === s ? '#fff' : '#4B5563', borderColor: filter === s ? '#1B5E3B' : '#D1FAE5', fontFamily: "'DM Sans',sans-serif" }}>
            {s || 'All'}
          </button>
        ))}
      </div>
      <div style={A.card}>
        {loading ? <div style={{ textAlign: 'center', padding: 32, color: '#9CA3AF' }}>Loading...</div> : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr>{['Name','Subject','Email','Date','Status',''].map(h => <th key={h} style={A.th}>{h}</th>)}</tr></thead>
              <tbody>
                {msgs.length === 0
                  ? <tr><td colSpan={6} style={{ ...A.td, textAlign: 'center', color: '#9CA3AF', padding: 36 }}>No messages found</td></tr>
                  : msgs.map(m => (
                    <tr key={m.id} style={{ cursor: 'pointer' }} onClick={() => setSelected(m)}>
                      <td style={{ ...A.td, fontWeight: 600 }}>{m.name}</td>
                      <td style={A.td}>{m.subject||'—'}</td>
                      <td style={A.td}>{m.email}</td>
                      <td style={A.td}>{new Date(m.created_at).toLocaleDateString()}</td>
                      <td style={A.td}><StatusBadge status={m.status} /></td>
                      <td style={A.td}><div style={{ display:'flex', alignItems:'center', gap:4, color:'#1B5E3B', fontSize:13 }}><Icon name="eye" size={13} color="#1B5E3B" strokeWidth={2} /> Read</div></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════
// MAIN ADMIN APP
// ══════════════════════════════════════════════════════════════════
export default function Admin() {
  const navigate  = useNavigate()
  const [authed,  setAuthed]  = useState(false)
  const [tab,     setTab]     = useState('dashboard')
  const [toast,   setToast]   = useState({ msg: '', type: 'success' })
  const [checking, setChecking] = useState(true)   // checking existing session on mount

  // ── Check existing Supabase session on load ──────────────────
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setAuthed(!!session)
      setChecking(false)
    })

    // Listen for auth changes (login / logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthed(!!session)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function logout() {
    await supabase.auth.signOut()
    setAuthed(false)
  }

  const showToast = (msg, type = 'success') => setToast({ msg, type })

  // Still checking session
  if (checking) {
    return (
      <div style={{ minHeight: '100vh', background: '#F8FAF9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', fontFamily: "'DM Sans',sans-serif", color: '#6B7280' }}>
          <div style={{ width: 40, height: 40, border: '3px solid #D1FAE5', borderTopColor: '#1B5E3B', borderRadius: '50%', animation: 'spin .7s linear infinite', margin: '0 auto 16px' }} />
          Checking session...
        </div>
      </div>
    )
  }

  if (!authed) return <LoginPage onLogin={() => setAuthed(true)} />

  const activeTab = TABS.find(t => t.id === tab)
  const tabProps  = { toast: showToast }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'DM Sans',sans-serif" }}>
      <Toast msg={toast.msg} type={toast.type} onClose={() => setToast({ msg: '' })} />

      {/* ── Sidebar ── */}
      <aside style={A.sidebar}>
        <div style={{ padding: '0 20px 24px', borderBottom: '1px solid rgba(255,255,255,.1)', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: '#F4B942', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display',serif", fontWeight: 800, color: '#0D3D25', fontSize: 18 }}>A</div>
            <div>
              <div style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontWeight: 700, fontSize: 15, lineHeight: 1.1 }}>SAMCY</div>
              <div style={{ color: '#F4B942', fontSize: 10, fontWeight: 600, letterSpacing: 1.5, textTransform: 'uppercase' }}>Admin Panel</div>
            </div>
          </div>
        </div>

        <nav style={{ flex: 1 }}>
          {TABS.map(t => (
            <div key={t.id} style={A.sideTab(tab === t.id)} onClick={() => setTab(t.id)}>
              <Icon name={t.icon} size={16} color={tab === t.id ? '#F4B942' : 'rgba(255,255,255,0.7)'} strokeWidth={tab === t.id ? 2 : 1.75} />
              <span>{t.label}</span>
            </div>
          ))}
        </nav>

        <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,.1)', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button onClick={() => navigate('/')} style={{ ...A.btnO, justifyContent: 'center', color: 'rgba(255,255,255,.7)', borderColor: 'rgba(255,255,255,.2)', fontSize: 13 }}>
            <Icon name="arrowRight" size={13} color="rgba(255,255,255,.7)" strokeWidth={2} />
            View Website
          </button>
          <button onClick={logout} style={{ background: 'rgba(255,255,255,.08)', color: 'rgba(255,255,255,.6)', border: 'none', padding: '9px 0', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontFamily: "'DM Sans',sans-serif", display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <Icon name="logOut" size={14} color="rgba(255,255,255,.6)" strokeWidth={2} />
            Logout
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <div style={A.content}>
        <div style={A.header}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {activeTab && <Icon name={activeTab.icon} size={20} color="#1B5E3B" strokeWidth={1.75} />}
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, color: '#0D2B1A' }}>{activeTab?.label}</h1>
          </div>
          <div style={{ fontSize: 13, color: '#9CA3AF' }}>
            {new Date().toLocaleDateString('en-KE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>

        <div style={A.body}>
          {tab === 'dashboard'    && <TabDashboard />}
          {tab === 'brand'        && <TabBrand        {...tabProps} />}
          {tab === 'contact'      && <TabContact      {...tabProps} />}
          {tab === 'stats'        && <TabStats        {...tabProps} />}
          {tab === 'team'         && <TabTeam         {...tabProps} />}
          {tab === 'testimonials' && <TabTestimonials {...tabProps} />}
          {tab === 'services'     && <TabServices     {...tabProps} />}
          {tab === 'faqs'         && <TabFaqs         {...tabProps} />}
          {tab === 'quotes'       && <TabQuotes       {...tabProps} />}
          {tab === 'messages'     && <TabMessages     {...tabProps} />}
        </div>
      </div>
    </div>
  )
}
