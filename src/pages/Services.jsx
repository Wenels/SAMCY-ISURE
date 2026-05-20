import { useQuote } from '../App'
import { useSettings } from '../context/SettingsContext'
import Animate from '../components/Animate'
import { Icon, IconBox } from '../components/Icons'
import { SERVICES as DEFAULT_SERVICES } from '../data/constants'

export default function Services() {
  const { openQuote } = useQuote()
  const { settings }  = useSettings()
  const services = settings?.services || DEFAULT_SERVICES

  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb page-hero-title">Home → Services</div>
          <h1 className="page-hero-title" style={{ color: '#fff', fontSize: 44, marginBottom: 14 }}>Our Insurance Services</h1>
          <p className="page-hero-sub" style={{ color: 'rgba(255,255,255,0.82)', fontSize: 17, maxWidth: 560, lineHeight: 1.75 }}>
            All 7 insurance products — comprehensive coverage for every life stage and business need.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: '#F0F9F4' }}>
        <div className="container">
          <div className="grid-2">
            {services.map((s, i) => (
              <Animate key={s.id} animation="fade-up" delay={`${(i % 2) * 80}ms`}>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 18, marginBottom: 16 }}>
                    <IconBox name={s.icon} size={56} iconSize={28} style={{ flexShrink: 0 }} />
                    <div>
                      <h3 style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 20, marginBottom: 6 }}>{s.title}</h3>
                      <div style={{ color: '#1B5E3B', fontWeight: 700, fontSize: 14 }}>{s.price}</div>
                    </div>
                  </div>

                  <p style={{ color: '#6B7280', fontSize: 15, lineHeight: 1.75, marginBottom: 18, flex: 1 }}>
                    {s.description || s.desc}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 12px', marginBottom: 20 }}>
                    {s.features.map(feat => (
                      <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#F0F9F4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Icon name="check" size={10} color="#1B5E3B" strokeWidth={3} />
                        </div>
                        <span style={{ fontSize: 14, color: '#4B5563' }}>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: '1px solid #D1FAE5', paddingTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#6B7280', fontSize: 13 }}>
                      <Icon name="message" size={13} color="#6B7280" strokeWidth={1.75} />
                      Free consultation included
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={() => openQuote(s.title)}>Get a Quote</button>
                  </div>
                </div>
              </Animate>
            ))}
          </div>

          {/* ── WHY STAND OUT ── */}
          <div style={{ marginTop: 80 }}>
            <Animate animation="fade-up" className="section-header text-center">
              <h2 className="section-title">Why Our Services Stand Out</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>Three pillars that guide everything we do.</p>
            </Animate>
            <div className="grid-3">
              {[
                { icon: 'sliders',   title: 'Flexible Options',    desc: 'Solutions tailored to different financial needs. Change coverage as your life evolves — no penalties, no pressure.' },
                { icon: 'handshake', title: 'Reliable Support',    desc: 'Always available from choosing a plan to filing a claim. We stay with you throughout the entire journey.' },
                { icon: 'lightbulb', title: 'Practical Solutions', desc: 'We focus on real needs — insurance that actually works, not packages loaded with confusing fine print.' },
              ].map((c, i) => (
                <Animate key={i} animation="scale-in" delay={`${i * 100}ms`}>
                  <div className="card" style={{ textAlign: 'center', height: '100%' }}>
                    <IconBox name={c.icon} size={56} iconSize={26} style={{ margin: '0 auto 18px' }} />
                    <h3 style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 18, marginBottom: 10 }}>{c.title}</h3>
                    <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.75 }}>{c.desc}</p>
                  </div>
                </Animate>
              ))}
            </div>
          </div>

          {/* ── HOW IT WORKS ── */}
          <div style={{ marginTop: 80 }}>
            <Animate animation="fade-up" className="section-header text-center">
              <h2 className="section-title">How It Works</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>Getting covered with Samcy takes just three simple steps.</p>
            </Animate>
            <div className="grid-3">
              {[
                { step: '01', icon: 'message',   title: 'Free Consultation', desc: 'Talk to one of our advisors by phone, WhatsApp or in person. Zero jargon, zero pressure — just clear, honest advice.' },
                { step: '02', icon: 'clipboard',  title: 'Choose Your Plan',  desc: 'Select the insurance product and coverage amount that suits your budget and goals. We guide you every step of the way.' },
                { step: '03', icon: 'checkCircle',title: 'Get Covered',       desc: "Sign your policy and you're protected immediately. File claims anytime via WhatsApp or email — fast and hassle-free." },
              ].map((item, i) => (
                <Animate key={i} animation="fade-up" delay={`${i * 120}ms`}>
                  <div className="card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden', height: '100%' }}>
                    <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 52, fontWeight: 800, color: '#D1FAE5', position: 'absolute', top: 12, right: 16, lineHeight: 1, userSelect: 'none' }}>{item.step}</div>
                    <IconBox name={item.icon} size={56} iconSize={26} style={{ margin: '0 auto 18px' }} />
                    <h3 style={{ fontWeight: 700, color: '#0D2B1A', fontSize: 18, marginBottom: 10 }}>{item.title}</h3>
                    <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.75 }}>{item.desc}</p>
                  </div>
                </Animate>
              ))}
            </div>
          </div>

          <Animate animation="fade-up" style={{ textAlign: 'center', marginTop: 52 }}>
            <button className="btn btn-primary btn-lg" onClick={() => openQuote()}>Get a Free Quote</button>
          </Animate>
        </div>
      </section>
    </div>
  )
}
