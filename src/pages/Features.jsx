import { useQuote } from '../App'
import Animate from '../components/Animate'
import { Icon, IconBox } from '../components/Icons'
import { FEATURES } from '../data/constants'

export default function Features() {
  const { openQuote } = useQuote()

  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb page-hero-title">Home → Features</div>
          <h1 className="page-hero-title" style={{ color: '#fff', fontSize: 44, marginBottom: 14 }}>Features That Make Samcy Different</h1>
          <p className="page-hero-sub" style={{ color: 'rgba(255,255,255,0.82)', fontSize: 17, maxWidth: 560, lineHeight: 1.75 }}>
            We focus on making insurance simple, flexible and reliable. These features define how we serve every client across Kenya.
          </p>
        </div>
      </section>

      {/* ── FEATURES GRID ── */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="grid-3">
            {FEATURES.map((feat, i) => (
              <Animate key={i} animation="fade-up" delay={`${(i % 3) * 80}ms`}>
                <div className="card" style={{ height: '100%' }}>
                  <IconBox name={feat.icon} size={52} iconSize={26} style={{ marginBottom: 18 }} />
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: '#0D2B1A', marginBottom: 10 }}>{feat.title}</h3>
                  <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.75 }}>{feat.desc}</p>
                </div>
              </Animate>
            ))}
          </div>

          <Animate animation="fade-up" style={{ textAlign: 'center', marginTop: 56 }}>
            <h3 style={{ fontSize: 24, color: '#0D2B1A', marginBottom: 12 }}>Ready to Experience These Features?</h3>
            <p style={{ color: '#6B7280', marginBottom: 24, maxWidth: 480, margin: '0 auto 24px' }}>Start with a free consultation and get a personalized quote in minutes.</p>
            <button className="btn btn-primary btn-lg" onClick={() => openQuote()}>Get a Free Quote</button>
          </Animate>
        </div>
      </section>

      {/* ── COMPARISON TABLE ── */}
      <section className="section" style={{ background: '#F0F9F4' }}>
        <div className="container">
          <Animate animation="fade-up" className="section-header text-center">
            <h2 className="section-title">Samcy vs. Traditional Insurers</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>See why more Kenyans are switching to Samcy Insurance.</p>
          </Animate>

          <Animate animation="scale-in">
            <div style={{ maxWidth: 760, margin: '0 auto', overflowX: 'auto' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', minWidth: 500, borderRadius: 16, overflow: 'hidden', border: '1px solid #D1FAE5', boxShadow: '0 4px 24px rgba(27,94,59,0.08)' }}>
                <div style={{ padding: '16px 20px', background: '#fff', borderBottom: '1px solid #D1FAE5', fontWeight: 600, color: '#6B7280', fontSize: 14 }}>Feature</div>
                <div style={{ padding: '16px 20px', background: '#1B5E3B', borderBottom: '1px solid rgba(255,255,255,0.15)', fontWeight: 700, color: '#fff', textAlign: 'center', fontSize: 14 }}>Samcy Insurance</div>
                <div style={{ padding: '16px 20px', background: '#F9FAFB', borderBottom: '1px solid #D1FAE5', fontWeight: 600, color: '#6B7280', textAlign: 'center', fontSize: 14 }}>Traditional</div>

                {[
                  ['Free Consultation',  { icon: 'check', color: '#1B5E3B', label: 'Always free' },      { icon: 'x', color: '#DC2626', label: 'Rarely offered' }],
                  ['Claims Speed',       { icon: 'zap',   color: '#1B5E3B', label: '48–72 hours' },      { icon: 'clock', color: '#D97706', label: '2–4 weeks' }],
                  ['WhatsApp Support',   { icon: 'check', color: '#1B5E3B', label: '24/7' },             { icon: 'x', color: '#DC2626', label: 'Not available' }],
                  ['Flexible Premiums',  { icon: 'check', color: '#1B5E3B', label: 'Monthly/quarterly' },{ icon: 'clock', color: '#D97706', label: 'Annual only' }],
                  ['Transparent Terms',  { icon: 'check', color: '#1B5E3B', label: 'Plain language' },   { icon: 'x', color: '#DC2626', label: 'Complex fine print' }],
                  ['Family Discounts',   { icon: 'check', color: '#1B5E3B', label: 'Up to 20%' },        { icon: 'x', color: '#DC2626', label: 'Rarely available' }],
                  ['Digital Policy',     { icon: 'check', color: '#1B5E3B', label: 'Any device' },       { icon: 'clock', color: '#D97706', label: 'Limited' }],
                ].map(([feature, apex, traditional], i) => (
                  <>
                    <div key={`f${i}`} style={{ padding: '14px 20px', background: i % 2 === 0 ? '#F0F9F4' : '#fff', borderBottom: '1px solid #E5E7EB', fontSize: 14, color: '#0D2B1A', fontWeight: 500 }}>{feature}</div>
                    <div key={`a${i}`} style={{ padding: '14px 20px', background: i % 2 === 0 ? 'rgba(27,94,59,0.07)' : 'rgba(27,94,59,0.03)', borderBottom: '1px solid #E5E7EB', textAlign: 'center' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <Icon name={apex.icon} size={14} color={apex.color} strokeWidth={2.5} />
                        <span style={{ fontSize: 13, color: apex.color, fontWeight: 600 }}>{apex.label}</span>
                      </div>
                    </div>
                    <div key={`t${i}`} style={{ padding: '14px 20px', background: i % 2 === 0 ? '#F9FAFB' : '#fff', borderBottom: '1px solid #E5E7EB', textAlign: 'center' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <Icon name={traditional.icon} size={14} color={traditional.color} strokeWidth={2.5} />
                        <span style={{ fontSize: 13, color: '#6B7280' }}>{traditional.label}</span>
                      </div>
                    </div>
                  </>
                ))}
              </div>
            </div>
          </Animate>

          <Animate animation="fade-up" style={{ textAlign: 'center', marginTop: 40 }}>
            <button className="btn btn-primary btn-lg" onClick={() => openQuote()}>Switch to Samcy Today</button>
          </Animate>
        </div>
      </section>
    </div>
  )
}
