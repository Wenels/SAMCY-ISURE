import { useState } from 'react'
import { useQuote } from '../App'
import { useSettings } from '../context/SettingsContext'
import Animate from '../components/Animate'
import { Icon, IconBox } from '../components/Icons'
import { POLICIES, FAQS as DEFAULT_FAQS } from '../data/constants'

export default function Policies() {
  const { openQuote } = useQuote()
  const { settings }  = useSettings()
  const [openFaq, setOpenFaq] = useState(null)

  const faqs = settings?.faqs || DEFAULT_FAQS

  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb page-hero-title">Home → Policies</div>
          <h1 className="page-hero-title" style={{ color: '#fff', fontSize: 44, marginBottom: 14 }}>Our Listed Policies</h1>
          <p className="page-hero-sub" style={{ color: 'rgba(255,255,255,0.82)', fontSize: 17, maxWidth: 560, lineHeight: 1.75 }}>
            Carefully selected policies designed to support your financial journey — future planning, savings and education.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container">

          {/* ── POLICY CARDS ── */}
          <div className="grid-3" style={{ marginBottom: 88 }}>
            {POLICIES.map((p, i) => (
              <Animate key={i} animation="fade-up" delay={`${i * 100}ms`}>
                <div className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
                  {/* Coloured header with SVG icon */}
                  <div style={{ background: `linear-gradient(135deg,${p.color},#2E7D52)`, borderRadius: 12, padding: '28px 24px', textAlign: 'center', marginBottom: 22, position: 'relative' }}>
                    <span style={{ position: 'absolute', top: 12, right: 12, background: '#F4B942', color: '#0D3D25', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20 }}>
                      {p.tag}
                    </span>
                    <div style={{ width: 64, height: 64, borderRadius: 18, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                      <Icon name={p.icon} size={32} color="#fff" strokeWidth={1.5} />
                    </div>
                    <h3 style={{ color: '#fff', fontSize: 22, fontFamily: "'Playfair Display',serif" }}>{p.title}</h3>
                    <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, marginTop: 4 }}>{p.price}</div>
                  </div>

                  <p style={{ color: '#4B5563', fontSize: 15, lineHeight: 1.75, marginBottom: 18, flex: 1 }}>{p.desc}</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 22 }}>
                    {p.features.map(feat => (
                      <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#F0F9F4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Icon name="check" size={10} color="#1B5E3B" strokeWidth={3} />
                        </div>
                        <span style={{ fontSize: 14, color: '#4B5563' }}>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <button className="btn btn-primary btn-full" onClick={() => openQuote(p.title)}>Get a Quote</button>
                </div>
              </Animate>
            ))}
          </div>

          {/* ── WHY THESE MATTER ── */}
          <Animate animation="fade-up" className="section-header text-center">
            <h2 className="section-title">Why These Policies Matter</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Built around real Kenyan needs — not generic templates.</p>
          </Animate>
          <div className="grid-3" style={{ marginBottom: 88 }}>
            {[
              { icon: 'calendar',   title: 'Future Planning',        desc: 'Supports planning for personal and financial milestones — education, homeownership, retirement and beyond.' },
              { icon: 'shield',     title: 'Practical Protection',   desc: 'Designed to be useful and relevant to real Kenyan needs. Every policy addresses what families actually face.' },
              { icon: 'userCheck',  title: 'Professional Guidance',  desc: "Clear, jargon-free advice. Our advisors work for you — not for commission targets or sales quotas." },
            ].map((c, i) => (
              <Animate key={i} animation="scale-in" delay={`${i * 100}ms`}>
                <div className="card" style={{ textAlign: 'center', height: '100%' }}>
                  <IconBox name={c.icon} size={56} iconSize={26} style={{ margin: '0 auto 18px' }} />
                  <h3 style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 17, marginBottom: 10 }}>{c.title}</h3>
                  <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.75 }}>{c.desc}</p>
                </div>
              </Animate>
            ))}
          </div>

          {/* ── FAQ ── */}
          <Animate animation="fade-up" className="section-header text-center">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Everything you need to know before getting started.</p>
          </Animate>

          <div style={{ maxWidth: 720, margin: '0 auto 56px' }}>
            {faqs.map((faq, i) => (
              <Animate key={faq.id || i} animation="fade-up" delay={`${i * 60}ms`}>
                <div className={`faq-item${openFaq === i ? ' open' : ''}`}>
                  <div
                    className="faq-question"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={e => e.key === 'Enter' && setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span style={{ fontWeight: 600, color: '#0D2B1A', fontSize: 15 }}>
                      {faq.question || faq.q}
                    </span>
                    {/* SVG plus/minus toggle */}
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: openFaq === i ? '#1B5E3B' : '#F0F9F4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background 0.2s' }}>
                      <Icon
                        name={openFaq === i ? 'x' : 'plus'}
                        size={14}
                        color={openFaq === i ? '#fff' : '#1B5E3B'}
                        strokeWidth={2.5}
                      />
                    </div>
                  </div>
                  {openFaq === i && (
                    <div className="faq-answer">{faq.answer || faq.a}</div>
                  )}
                </div>
              </Animate>
            ))}
          </div>

          <Animate animation="fade-up" style={{ textAlign: 'center' }}>
            <p style={{ color: '#6B7280', marginBottom: 20 }}>Still have questions? Our team is happy to help.</p>
            <button className="btn btn-primary btn-lg" onClick={() => openQuote()}>Talk to Us Today</button>
          </Animate>
        </div>
      </section>
    </div>
  )
}
