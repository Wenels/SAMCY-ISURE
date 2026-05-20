import { useState } from 'react'
import { useQuote } from '../App'
import { useSettings } from '../context/SettingsContext'
import Animate from '../components/Animate'
import MapEmbed from '../components/MapEmbed'
import { Icon, IconBox } from '../components/Icons'
import { CONTACT_INFO as DEFAULT_CONTACT } from '../data/constants'
import { submitContactMessage } from '../lib/supabase'

export default function Contact() {
  const { openQuote }  = useQuote()
  const { settings }   = useSettings()
  const [form, setForm]           = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [loading, setLoading]     = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError]         = useState('')

  const contactInfo  = settings?.contactInfo  || DEFAULT_CONTACT
  const mapQuery     = settings?.mapQuery     || 'Kimathi Street Nairobi CBD Kenya'
  const whatsapp     = settings?.whatsappNumber || '254789668042'

  const set = field => e => setForm({ ...form, [field]: e.target.value })
  const canSubmit = form.name.trim() && form.email.trim() && form.message.trim()

  async function handleSubmit(e) {
    e.preventDefault()
    if (!canSubmit) return
    setLoading(true)
    setError('')
    try {
      await submitContactMessage(form)
      setSubmitted(true)
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please try again or call us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-enter">

      {/* ── PAGE HERO ── */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">Home → Contact Us</div>
          <h1 className="page-hero-title" style={{ color: '#fff', fontSize: 44, marginBottom: 14 }}>Contact Samcy Insurance</h1>
          <p className="page-hero-sub" style={{ color: 'rgba(255,255,255,0.82)', fontSize: 17, maxWidth: 560, lineHeight: 1.75 }}>
            We are here to guide you and help you choose the right insurance with confidence.
          </p>
        </div>
      </section>

      {/* ── MAP — right at top ── */}
      <section style={{ background: '#F0F9F4', padding: '48px 24px 0' }}>
        <div className="container">
          <Animate animation="scale-in">
            <MapEmbed height={440} rounded={16} query={mapQuery} />
          </Animate>

          {/* Info strip under map */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', background: '#fff', borderRadius: '0 0 16px 16px', border: '1.5px solid #D1FAE5', borderTop: 'none', overflow: 'hidden' }}>
            {[
              { icon: 'mapPin',  label: 'Address',  value: settings?.raw?.contact_address?.split('\n')[0] || 'Kimathi Street, Nairobi' },
              { icon: 'phone',   label: 'Phone',    value: settings?.raw?.contact_phone1 || '+254 700 000 000' },
              { icon: 'clock',   label: 'Hours',    value: settings?.raw?.contact_hours?.split('\n')[0] || 'Mon–Fri 8am–6pm' },
              { icon: 'whatsapp',label: 'WhatsApp', value: settings?.raw?.contact_whatsapp || '+254 789 668 042' },
            ].map(({ icon, label, value }, i) => (
              <div key={label} style={{ padding: '16px 20px', borderRight: i < 3 ? '1px solid #D1FAE5' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: '#F0F9F4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon name={icon} size={16} color="#1B5E3B" strokeWidth={1.75} />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 2 }}>{label}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#0D2B1A' }}>{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DETAILS + FORM ── */}
      <section className="section" style={{ background: '#F0F9F4' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 28, marginBottom: 56 }}>

            {/* Left: contact details */}
            <Animate animation="fade-left">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="card">
                  <h3 style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 19, marginBottom: 6 }}>Contact Details</h3>
                  <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 22 }}>Ready to help with insurance guidance, policy information and customer support.</p>

                  {contactInfo.map(({ icon, label, value }) => (
                    <div key={label} style={{ display: 'flex', gap: 14, marginBottom: 18 }}>
                      <div style={{ width: 38, height: 38, borderRadius: 10, background: '#F0F9F4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon name={icon} size={17} color="#1B5E3B" strokeWidth={1.75} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: '#0D2B1A', fontSize: 14, marginBottom: 2 }}>{label}</div>
                        <div style={{ color: '#6B7280', fontSize: 14, whiteSpace: 'pre-line', lineHeight: 1.65 }}>{value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="whatsapp-btn">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 4 }}>
                    <Icon name="whatsapp" size={22} color="#fff" strokeWidth={1.75} />
                    <span style={{ fontWeight: 700, color: '#fff', fontSize: 15 }}>Chat on WhatsApp</span>
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, textAlign: 'center' }}>Reply in &lt;2hrs during business hours</div>
                </a>

                {/* Quick quote */}
                <div style={{ background: '#fff', borderRadius: 12, padding: 20, textAlign: 'center', border: '1.5px solid #D1FAE5' }}>
                  <IconBox name="zap" size={48} iconSize={22} style={{ margin: '0 auto 12px' }} />
                  <div style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 15, marginBottom: 6 }}>Need a Quote Fast?</div>
                  <p style={{ color: '#6B7280', fontSize: 13, marginBottom: 14 }}>Use our quick quote form for a response within 24 hours.</p>
                  <button className="btn btn-primary btn-sm" onClick={() => openQuote()}>Get a Quote</button>
                </div>
              </div>
            </Animate>

            {/* Right: message form */}
            <Animate animation="fade-right">
              <div className="card">
                <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#0D2B1A', fontSize: 22, marginBottom: 6 }}>Send Us a Message</h3>
                <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 26 }}>
                  We respond to all messages within <strong style={{ color: '#1B5E3B' }}>24 hours</strong>. Fields marked * are required.
                </p>

                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '48px 0', animation: 'slideUp .3s ease' }}>
                    <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#F0F9F4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                      <Icon name="checkCircle" size={40} color="#1B5E3B" strokeWidth={1.5} />
                    </div>
                    <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#0D2B1A', fontSize: 24, marginBottom: 10 }}>Message Received!</h3>
                    <p style={{ color: '#6B7280', lineHeight: 1.75 }}>
                      Thank you <strong>{form.name}</strong>! We'll respond to <strong>{form.email}</strong> within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 14, marginBottom: 14 }}>
                      <div className="form-group">
                        <label className="form-label">Full Name *</label>
                        <input className="form-input" placeholder="Your full name" value={form.name} onChange={set('name')} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email Address *</label>
                        <input className="form-input" type="email" placeholder="your@email.com" value={form.email} onChange={set('email')} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input className="form-input" placeholder="+254 7XX XXX XXX" value={form.phone} onChange={set('phone')} />
                      </div>
                    </div>
                    <div className="form-group" style={{ marginBottom: 14 }}>
                      <label className="form-label">Subject</label>
                      <input className="form-input" placeholder="e.g. Health Insurance Enquiry" value={form.subject} onChange={set('subject')} />
                    </div>
                    <div className="form-group" style={{ marginBottom: 22 }}>
                      <label className="form-label">Message *</label>
                      <textarea className="form-textarea" style={{ minHeight: 140 }} placeholder="Tell us how we can help you..." value={form.message} onChange={set('message')} required />
                    </div>
                    {error && <div className="error-box">{error}</div>}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#9CA3AF', fontSize: 13 }}>
                        <Icon name="lock" size={13} color="#9CA3AF" strokeWidth={2} />
                        Your data is secure and never shared.
                      </div>
                      <button type="submit" className="btn btn-primary" disabled={!canSubmit || loading} style={{ opacity: canSubmit && !loading ? 1 : 0.5 }}>
                        {loading
                          ? <><span className="spinner" /> Sending...</>
                          : <>Send Message <Icon name="arrowRight" size={15} color="#fff" strokeWidth={2} /></>
                        }
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Animate>
          </div>

          {/* ── BOTTOM 3 CARDS ── */}
          <div className="grid-3">
            {[
              { icon: 'zap',       title: 'Quick Response',        desc: 'All messages answered within 24 hours. WhatsApp queries get a reply in under 2 hours during business hours.' },
              { icon: 'briefcase', title: 'Professional Guidance', desc: 'Trained advisors provide clear, jargon-free guidance so you can make informed, confident insurance decisions.' },
              { icon: 'handshake', title: 'Reliable Support',      desc: 'Whether you need help with policy details, claims or new cover — we are here throughout your entire journey.' },
            ].map((c, i) => (
              <Animate key={i} animation="fade-up" delay={`${i * 100}ms`}>
                <div className="card" style={{ textAlign: 'center', height: '100%' }}>
                  <IconBox name={c.icon} size={52} iconSize={24} style={{ margin: '0 auto 14px' }} />
                  <h3 style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 16, marginBottom: 10 }}>{c.title}</h3>
                  <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.7 }}>{c.desc}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
