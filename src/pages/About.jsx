import { Link } from 'react-router-dom'
import { useQuote } from '../App'
import { useSettings } from '../context/SettingsContext'
import Animate from '../components/Animate'
import { Icon, IconBox } from '../components/Icons'
import { TEAM as DEFAULT_TEAM, TESTIMONIALS as DEFAULT_TESTIMONIALS } from '../data/constants'

const STEPS = [
  { num: '1', title: 'Accessible Solutions',  desc: 'Making insurance easier to access through clear guidance, responsive service and customer-focused support.' },
  { num: '2', title: 'Affordable Coverage',   desc: 'Practical options that help individuals, families and businesses protect what matters most.' },
  { num: '3', title: 'Reliable Service',       desc: 'Dependable support and transparent processes so every client makes decisions with full confidence.' },
  { num: '4', title: 'Long-Term Trust',        desc: 'Building lasting relationships through professional advice and solutions clients can depend on.' },
]

export default function About() {
  const { openQuote }  = useQuote()
  const { settings }   = useSettings()

  const story1       = settings?.aboutStory1   || 'SAMCY INSURANCE was founded with a single mission: to provide accessible, affordable and reliable insurance services that genuinely safeguard individuals, families and businesses against life\'s uncertainties.'
  const story2       = settings?.aboutStory2   || 'We believe insurance should be simple to understand, flexible enough to match real needs and dependable when it matters most.'
  const story3       = settings?.aboutStory3   || 'Our goal is to build long-term trust by making the insurance journey easier, more transparent and more valuable for every customer we serve.'
  const aboutStats   = settings?.aboutStats    || { clients: '5,000+', claims: 'KES 200M+', satisfaction: '98%', years: '10+' }
  const team         = settings?.team          || DEFAULT_TEAM
  const testimonials = settings?.testimonials  || DEFAULT_TESTIMONIALS

  return (
    <div className="page-enter">

      {/* ── HERO ── */}
      <section style={{ background: 'linear-gradient(135deg,#0D3D25,#1B5E3B)', padding: '80px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -60, right: -60, width: 260, height: 260, borderRadius: '50%', background: 'rgba(244,185,66,0.06)', pointerEvents: 'none' }} />
        <div className="container">
          <div className="breadcrumb page-hero-title">Home → About Us</div>
          <h1 className="page-hero-title" style={{ color: '#fff', fontSize: 46, marginBottom: 16 }}>Our Story & Mission</h1>
          <p className="page-hero-sub" style={{ color: 'rgba(255,255,255,0.82)', fontSize: 18, maxWidth: 580, margin: '0 auto', lineHeight: 1.75 }}>
            Founded in Nairobi, Samcy Insurance was built on one belief: every Kenyan deserves access to honest, practical and affordable insurance.
          </p>
        </div>
      </section>

      {/* ── STORY + STEPS ── */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 60, alignItems: 'start' }}>
            <Animate animation="fade-left">
              <div className="badge badge-green" style={{ marginBottom: 16 }}>Our Foundation</div>
              <h2 className="section-title">Our Policy to Customers</h2>
              {[story1, story2, story3].filter(Boolean).map((para, i) => (
                <p key={i} style={{ color: '#4B5563', lineHeight: 1.85, marginBottom: 16, fontSize: 15 }}>{para}</p>
              ))}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 24 }}>
                {[
                  [aboutStats.clients,      'Clients Protected'],
                  [aboutStats.claims,       'Claims Paid Out'],
                  [aboutStats.satisfaction, 'Client Satisfaction'],
                  [aboutStats.years,        'Years of Service'],
                ].map(([n, l]) => (
                  <Animate key={l} animation="scale-in">
                    <div style={{ background: '#F0F9F4', borderRadius: 12, padding: '16px 14px', textAlign: 'center' }}>
                      <div style={{ fontFamily: "'Playfair Display',serif", color: '#1B5E3B', fontSize: 22, fontWeight: 800 }}>{n}</div>
                      <div style={{ color: '#6B7280', fontSize: 12, marginTop: 4 }}>{l}</div>
                    </div>
                  </Animate>
                ))}
              </div>
            </Animate>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {STEPS.map((step, i) => (
                <Animate key={step.num} animation="fade-up" delay={`${i * 100}ms`}>
                  <div className="card">
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#1B5E3B', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 15, marginBottom: 12 }}>{step.num}</div>
                    <h3 style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 15, marginBottom: 8 }}>{step.title}</h3>
                    <p style={{ color: '#6B7280', fontSize: 13, lineHeight: 1.7 }}>{step.desc}</p>
                  </div>
                </Animate>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section" style={{ background: '#F0F9F4' }}>
        <div className="container">
          <Animate animation="fade-up" className="section-header text-center">
            <h2 className="section-title">Why Choose Samcy Insurance?</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Built around helping clients find practical insurance with clarity and confidence.</p>
          </Animate>
          <div className="grid-3">
            {[
              { icon: 'message',   title: 'Free Consultancy',         desc: 'Professional guidance to help you understand your options and choose coverage that matches your real needs — with zero pressure.' },
              { icon: 'lock',      title: 'Safe & Secure Processes',  desc: 'Our processes are straightforward, transparent and trustworthy from the first inquiry right through to claims settlement.' },
              { icon: 'phone',     title: '24/7 Support',             desc: 'We are committed to being available whenever you need assistance. Phone, WhatsApp and email — always open, always responsive.' },
            ].map((item, i) => (
              <Animate key={i} animation="fade-up" delay={`${i * 100}ms`}>
                <div className="card" style={{ textAlign: 'center', height: '100%' }}>
                  <IconBox name={item.icon} size={56} iconSize={26} style={{ margin: '0 auto 18px' }} />
                  <h3 style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 18, marginBottom: 10 }}>{item.title}</h3>
                  <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.75 }}>{item.desc}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE PROTECT ── */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Animate animation="fade-up" className="section-header text-center">
            <h2 className="section-title">What We Help You Protect</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>From individuals to families to businesses — coverage for every stage of life.</p>
          </Animate>
          <div className="grid-4">
            {[
              { icon: 'users',      title: 'Life & Family',      desc: 'Protection options that help plan for loved ones and ensure peace of mind for the years ahead.' },
              { icon: 'savings',    title: 'Savings & Goals',     desc: 'Insurance solutions that support personal goals, disciplined saving and future financial planning.' },
              { icon: 'heartPulse', title: 'Health & Wellbeing',  desc: 'Coverage for healthcare needs and unexpected medical situations — inpatient, outpatient and more.' },
              { icon: 'plane',      title: 'Travel & Business',   desc: 'Solutions that protect during travel, work activities and enterprise or business operations.' },
            ].map((item, i) => (
              <Animate key={i} animation="scale-in" delay={`${i * 80}ms`}>
                <div className="card" style={{ textAlign: 'center', height: '100%' }}>
                  <IconBox name={item.icon} size={52} iconSize={24} style={{ margin: '0 auto 16px' }} />
                  <h3 style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 16, marginBottom: 10 }}>{item.title}</h3>
                  <p style={{ color: '#6B7280', fontSize: 13, lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="section" style={{ background: '#F0F9F4' }}>
        <div className="container">
          <Animate animation="fade-up" className="section-header text-center">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Experienced professionals dedicated to finding the right solution for you.</p>
          </Animate>
          <div className="grid-4">
            {team.map((member, i) => (
              <Animate key={member.id || i} animation="fade-up" delay={`${i * 80}ms`}>
                <div className="card" style={{ textAlign: 'center' }}>
                  <div className="avatar" style={{ width: 72, height: 72, fontSize: 24, margin: '0 auto 16px' }}>{member.initials}</div>
                  <h3 style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 17, marginBottom: 6 }}>{member.name}</h3>
                  <div style={{ color: '#2E7D52', fontSize: 14, fontWeight: 600 }}>{member.role}</div>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Animate animation="fade-up" className="section-header text-center">
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Real feedback from real Kenyans — not self-quotes.</p>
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
                    <div className="avatar" style={{ width: 42, height: 42, fontSize: 17 }}>{t.name[0]}</div>
                    <div>
                      <div style={{ fontWeight: 700, color: '#0D2B1A' }}>{t.name}</div>
                      <div style={{ color: '#9CA3AF', fontSize: 13 }}>{t.location}</div>
                    </div>
                  </div>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: '#F4B942', padding: '72px 24px', textAlign: 'center' }}>
        <div className="container">
          <Animate animation="scale-in">
            <h2 style={{ fontSize: 36, color: '#0D3D25', marginBottom: 14 }}>Ready to Join Our Family?</h2>
            <p style={{ color: '#3D5A00', fontSize: 16, marginBottom: 28, maxWidth: 500, margin: '0 auto 28px' }}>Talk to one of our experts today — free consultation, no obligations, no pressure.</p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-lg" onClick={() => openQuote()}>Get a Free Quote</button>
              <Link to="/contact" className="btn btn-outline btn-lg">Contact Us</Link>
            </div>
          </Animate>
        </div>
      </section>
    </div>
  )
}
