import { Link } from 'react-router-dom'
import { useQuote } from '../App'
import { useSettings } from '../context/SettingsContext'
import { useScrollAnimation, useCountUp } from '../hooks/useScrollAnimation'
import Animate from '../components/Animate'
import MapEmbed from '../components/MapEmbed'
import { Icon, IconBox } from '../components/Icons'
import { SERVICES as DEFAULT_SERVICES, STATS as DEFAULT_STATS, TESTIMONIALS as DEFAULT_TESTIMONIALS } from '../data/constants'

function StatItem({ value, label }) {
  const { ref, isVisible } = useScrollAnimation()
  const numeric = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0
  const suffix  = value.replace(/[0-9,]/g, '')
  const count   = useCountUp(numeric, 1600, isVisible)
  const display = numeric > 999 ? count.toLocaleString() + suffix : count + suffix
  return (
    <div ref={ref} className="stat-item">
      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 800, color: '#0D3D25' }}>
        {isVisible ? display : value}
      </div>
      <div style={{ fontSize: 13, color: '#3D5A00', fontWeight: 600 }}>{label}</div>
    </div>
  )
}

export default function Home() {
  const { openQuote } = useQuote()
  const { settings }  = useSettings()

  const heroBadge    = settings?.heroBadge    || "Kenya's Trusted Insurance Partner"
  const stats        = settings?.stats        || DEFAULT_STATS
  const services     = settings?.services     || DEFAULT_SERVICES
  const testimonials = settings?.testimonials || DEFAULT_TESTIMONIALS
  const mapQuery     = settings?.mapQuery     || 'Kimathi Street Nairobi CBD Kenya'

  const whyList = [
    { icon: 'message',    text: 'Free consultation before you buy' },
    { icon: 'zap',        text: 'Claims processed in 48–72 hours' },
    { icon: 'shield',     text: '7 types of insurance coverage' },
    { icon: 'creditCard', text: 'Premiums from KES 800/month' },
    { icon: 'phone',      text: '24/7 WhatsApp & phone support' },
    { icon: 'lock',       text: 'No hidden charges, ever' },
  ]

  return (
    <div className="page-enter">

      {/* ── HERO ── */}
      <section
        className="hero"
        style={{
          background: `
            linear-gradient(135deg,rgba(13,61,37,.91) 0%,rgba(27,94,59,.84) 50%,rgba(46,125,82,.76) 100%),
            url('https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1920&q=85') center/cover no-repeat`,
        }}
      >
        <div className="container hero-content" style={{ display: 'flex', alignItems: 'center', gap: 60, flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 400px' }}>
            <div className="badge badge-gold hero-badge" style={{ marginBottom: 20, display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Icon name="shield" size={14} color="#F4B942" strokeWidth={2} />
              {heroBadge}
            </div>
            <h1 className="hero-title hero-h1" style={{ color: '#fff', lineHeight: 1.15, marginBottom: 22 }}>
              Protection That Grows <span style={{ color: '#F4B942' }}>With You</span>
            </h1>
            <p className="hero-subtitle" style={{ color: 'rgba(255,255,255,0.82)', fontSize: 18, lineHeight: 1.75, marginBottom: 36, maxWidth: 460 }}>
              Samcy Insurance offers simple, flexible and reliable coverage for individuals, families and businesses across Kenya.
            </p>
            <div className="hero-ctas" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <button className="btn btn-gold btn-lg btn-pulse" onClick={() => openQuote()}>Get a Free Quote</button>
              <Link to="/services" className="btn btn-ghost btn-lg">Our Services</Link>
            </div>
          </div>

          <div className="hero-card" style={{ flex: '1 1 300px', maxWidth: 360 }}>
            <div className="hero-card-inner" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', borderRadius: 20, padding: 28, border: '1px solid rgba(255,255,255,0.18)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#F4B942', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 18 }}>Why Choose Samcy?</div>
              <div className="check-list">
                {whyList.map(({ icon, text }) => (
                  <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 22, height: 22, borderRadius: 6, background: 'rgba(244,185,66,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon name={icon} size={13} color="#F4B942" strokeWidth={2} />
                    </div>
                    <span style={{ color: 'rgba(255,255,255,0.88)', fontSize: 14 }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="stats-bar">
        <div className="container stats-grid">
          {stats.map(({ value, label }) => <StatItem key={label} value={value} label={label} />)}
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section className="section" style={{ background: '#F0F9F4' }}>
        <div className="container">
          <Animate animation="fade-up" className="section-header text-center">
            <h2 className="section-title">What We Cover</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Comprehensive insurance for every stage of life — personal, family and business.</p>
          </Animate>
          <div className="grid-3">
            {services.slice(0, 6).map((s, i) => (
              <Animate key={s.id} animation="fade-up" delay={`${i * 80}ms`}>
                <Link to="/services" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                  <div className="card" style={{ height: '100%' }}>
                    <IconBox name={s.icon} size={52} iconSize={26} style={{ marginBottom: 16 }} />
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#0D2B1A', marginBottom: 8 }}>{s.title}</h3>
                    <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.6, marginBottom: 12 }}>{(s.description || s.desc || '').slice(0, 82)}...</p>
                    <div style={{ color: '#1B5E3B', fontWeight: 700, fontSize: 13 }}>{s.price}</div>
                  </div>
                </Link>
              </Animate>
            ))}
          </div>
          <Animate animation="fade-up" style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/services" className="btn btn-primary btn-lg">View All 7 Services</Link>
          </Animate>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 60, alignItems: 'center' }}>
            <Animate animation="fade-left">
              <div className="badge badge-green" style={{ marginBottom: 16 }}>Why Samcy Insurance</div>
              <h2 className="section-title">Built Around You,<br />Not Around Profit</h2>
              <p style={{ color: '#4B5563', lineHeight: 1.85, marginBottom: 28, fontSize: 16 }}>Every client has different needs. Our service is centred on listening first, advising clearly and supporting you throughout the entire insurance journey.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                {[
                  'Free consultation with every new client',
                  'No confusing jargon — plain language always',
                  'Claims team available 24/7 via WhatsApp',
                  'Flexible payment plans for every budget',
                  'Personalized coverage, not cookie-cutter packages',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#F0F9F4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon name="check" size={11} color="#1B5E3B" strokeWidth={3} />
                    </div>
                    <span style={{ color: '#4B5563', fontSize: 15 }}>{item}</span>
                  </div>
                ))}
              </div>
              <button className="btn btn-primary btn-lg" onClick={() => openQuote()}>Get Your Free Quote</button>
            </Animate>

            <div className="why-cards-grid">
              {[
                { icon: 'message',    title: 'Free Consultancy',  desc: 'Expert guidance before you commit. Zero sales pressure.', delay: '0ms' },
                { icon: 'zap',        title: 'Fast Claims',        desc: 'Standard claims resolved in 48–72 hours. Emergencies faster.', delay: '80ms' },
                { icon: 'lock',       title: 'Transparent Terms', desc: 'No hidden fees. Clear policy terms in plain language.', delay: '160ms' },
                { icon: 'smartphone', title: 'WhatsApp Support',  desc: 'Submit claims and get help directly on WhatsApp, anytime.', delay: '240ms' },
              ].map(item => (
                <Animate key={item.title} animation="scale-in" delay={item.delay}>
                  <div className="card" style={{ textAlign: 'center' }}>
                    <IconBox name={item.icon} size={48} iconSize={22} style={{ margin: '0 auto 14px' }} />
                    <div style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 15, marginBottom: 8 }}>{item.title}</div>
                    <p style={{ color: '#6B7280', fontSize: 13, lineHeight: 1.6 }}>{item.desc}</p>
                  </div>
                </Animate>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section" style={{ background: '#F0F9F4' }}>
        <div className="container">
          <Animate animation="fade-up" className="section-header text-center">
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Real stories from real Kenyans who trust Samcy Insurance.</p>
          </Animate>
          <div className="grid-3">
            {testimonials.map((t, i) => (
              <Animate key={t.id || i} animation="fade-up" delay={`${i * 100}ms`}>
                <div className="card" style={{ height: '100%' }}>
                  <div style={{ display: 'flex', gap: 3, marginBottom: 14 }}>
                    {Array.from({ length: t.rating || 5 }).map((_, j) => (
                      <Icon key={j} name="star" size={16} color="#F4B942" strokeWidth={1.5} filled />
                    ))}
                  </div>
                  <p style={{ color: '#4B5563', lineHeight: 1.75, fontSize: 15, fontStyle: 'italic', marginBottom: 20 }}>"{t.text}"</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="avatar" style={{ width: 44, height: 44, fontSize: 18 }}>{t.name[0]}</div>
                    <div>
                      <div style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 15 }}>{t.name}</div>
                      <div style={{ color: '#9CA3AF', fontSize: 13 }}>{t.location}</div>
                    </div>
                  </div>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <section className="section" style={{ background: '#fff', paddingBottom: 0 }}>
        <div className="container">
          <Animate animation="fade-up" className="section-header text-center">
            <h2 className="section-title">Visit Us in Nairobi</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Come meet our team in person. We're located in the heart of Nairobi CBD.</p>
          </Animate>
          <Animate animation="scale-in">
            <MapEmbed height={400} rounded={16} query={mapQuery} />
          </Animate>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', background: '#F0F9F4', borderRadius: '0 0 16px 16px', border: '1.5px solid #D1FAE5', borderTop: 'none', overflow: 'hidden' }}>
            {[
              { icon: 'mapPin',  label: 'Address',  value: settings?.raw?.contact_address?.split('\n')[0] || 'Kimathi Street, Nairobi' },
              { icon: 'phone',   label: 'Phone',    value: settings?.raw?.contact_phone1 || '+254 700 000 000' },
              { icon: 'clock',   label: 'Hours',    value: settings?.raw?.contact_hours?.split('\n')[0] || 'Mon–Fri 8am–6pm' },
              { icon: 'parking', label: 'Parking',  value: 'Available on Kenyatta Avenue' },
            ].map(({ icon, label, value }, i, arr) => (
              <div key={label} style={{ padding: '16px 18px', borderRight: i < arr.length - 1 ? '1px solid #D1FAE5' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid #D1FAE5' }}>
                  <Icon name={icon} size={16} color="#1B5E3B" strokeWidth={1.75} />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 2 }}>{label}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#0D2B1A' }}>{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner">
        <div className="container">
          <Animate animation="fade-up">
            <h2 style={{ color: '#fff', fontSize: 38, marginBottom: 14 }}>Ready to Get Protected?</h2>
            <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 18, marginBottom: 32 }}>Get a free personalized quote in under 5 minutes. No obligations, no pressure.</p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-gold btn-lg" onClick={() => openQuote()}>Get a Free Quote</button>
              <Link to="/contact" className="btn btn-ghost btn-lg">Talk to an Agent</Link>
            </div>
          </Animate>
        </div>
      </section>
    </div>
  )
}
