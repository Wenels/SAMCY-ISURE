import { useState, useEffect } from 'react'
import { submitQuoteRequest } from '../lib/supabase'
import { SERVICES, COVERAGE_AMOUNTS } from '../data/constants'
import { Icon, IconBox } from './Icons'

const STEPS = ['Select Type', 'Your Details', 'Confirm']

export default function QuoteModal({ initialType = '', onClose }) {
  const [step,    setStep]    = useState(1)
  const [data,    setData]    = useState({ type: initialType, name: '', email: '', phone: '', coverage: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error,   setError]   = useState('')

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  async function handleSubmit() {
    setLoading(true)
    setError('')
    try {
      await submitQuoteRequest({ insurance_type: data.type, name: data.name, email: data.email, phone: data.phone, coverage_amount: data.coverage || null })
      setSubmitted(true)
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please try again or call us directly.')
    } finally {
      setLoading(false)
    }
  }

  const canNext1 = !!data.type
  const canNext2 = data.name.trim() && data.email.trim() && data.phone.trim()
  const progress = ((step - 1) / (STEPS.length - 1)) * 100

  return (
    <div
      className="modal-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      role="dialog" aria-modal="true" aria-label="Get a Quote"
    >
      <div className="modal-box">

        {/* Close button */}
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: 14, right: 14, background: '#F0F9F4', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1B5E3B' }}
          aria-label="Close"
        >
          <Icon name="x" size={16} color="#1B5E3B" strokeWidth={2.5} />
        </button>

        {/* ── SUCCESS STATE ── */}
        {submitted ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#F0F9F4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <Icon name="checkCircle" size={40} color="#1B5E3B" strokeWidth={1.5} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, color: '#0D2B1A', marginBottom: 12 }}>Quote Request Sent!</h2>
            <p style={{ color: '#4B5563', lineHeight: 1.75, marginBottom: 8 }}>
              Thank you <strong>{data.name}</strong>! Our team will contact you within{' '}
              <strong style={{ color: '#1B5E3B' }}>24 hours</strong> with a personalized quote for{' '}
              <strong>{data.type}</strong> insurance.
            </p>
            <p style={{ color: '#9CA3AF', fontSize: 14, marginBottom: 28 }}>
              A confirmation will be sent to <strong>{data.email}</strong>
            </p>
            <button className="btn btn-primary" style={{ width: '100%' }} onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            {/* ── PROGRESS BAR ── */}
            <div style={{ marginBottom: 24 }}>
              <div className="progress-steps">
                {STEPS.map((label, i) => {
                  const done   = step > i + 1
                  const active = step === i + 1
                  return (
                    <div key={label} style={{ flex: 1, textAlign: 'center' }}>
                      <div className="step-node" style={{ background: done ? '#1B5E3B' : active ? '#F4B942' : '#E5E7EB', color: done ? '#fff' : active ? '#0D3D25' : '#9CA3AF', margin: '0 auto 4px' }}>
                        {done
                          ? <Icon name="check" size={13} color="#fff" strokeWidth={3} />
                          : i + 1}
                      </div>
                      <div style={{ fontSize: 11, color: active ? '#1B5E3B' : '#9CA3AF', fontWeight: active ? 600 : 400 }}>{label}</div>
                    </div>
                  )
                })}
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>

            {/* ── STEP 1: SELECT TYPE ── */}
            {step === 1 && (
              <div>
                <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, color: '#0D2B1A', marginBottom: 6 }}>Get Your Free Quote</h2>
                <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 20 }}>Select the type of insurance you're interested in.</p>
                <div className="type-grid">
                  {SERVICES.map((s) => (
                    <div
                      key={s.id}
                      className={`type-card${data.type === s.title ? ' selected' : ''}`}
                      onClick={() => setData({ ...data, type: s.title })}
                    >
                      <div style={{ marginBottom: 6 }}>
                        <Icon name={s.icon} size={22} color={data.type === s.title ? '#1B5E3B' : '#6B7280'} strokeWidth={1.75} />
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#0D2B1A' }}>{s.title}</div>
                      <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{s.price}</div>
                    </div>
                  ))}
                </div>
                <button className="btn btn-primary" style={{ width: '100%', opacity: canNext1 ? 1 : 0.45 }} disabled={!canNext1} onClick={() => setStep(2)}>
                  Continue
                  <Icon name="arrowRight" size={16} color="#fff" strokeWidth={2} />
                </button>
              </div>
            )}

            {/* ── STEP 2: DETAILS ── */}
            {step === 2 && (
              <div>
                <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, color: '#0D2B1A', marginBottom: 6 }}>Your Details</h2>
                <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 22 }}>
                  Fill in your details to receive a personalized quote for{' '}
                  <strong style={{ color: '#1B5E3B' }}>{data.type}</strong>.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input className="form-input" placeholder="e.g. John Kamau" value={data.name} onChange={e => setData({ ...data, name: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input className="form-input" type="email" placeholder="john@email.com" value={data.email} onChange={e => setData({ ...data, email: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input className="form-input" placeholder="+254 7XX XXX XXX" value={data.phone} onChange={e => setData({ ...data, phone: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Preferred Coverage Amount</label>
                    <select className="form-select" value={data.coverage} onChange={e => setData({ ...data, coverage: e.target.value })}>
                      <option value="">Select coverage range</option>
                      {COVERAGE_AMOUNTS.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
                  <button className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                  <button className="btn btn-primary" style={{ flex: 1, opacity: canNext2 ? 1 : 0.45 }} disabled={!canNext2} onClick={() => setStep(3)}>
                    Review
                    <Icon name="arrowRight" size={16} color="#fff" strokeWidth={2} />
                  </button>
                </div>
              </div>
            )}

            {/* ── STEP 3: CONFIRM ── */}
            {step === 3 && (
              <div>
                <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, color: '#0D2B1A', marginBottom: 6 }}>Confirm Your Request</h2>
                <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 20 }}>Review your details before submitting.</p>
                <div className="summary-table">
                  {[['Insurance Type', data.type], ['Full Name', data.name], ['Email', data.email], ['Phone', data.phone], ['Coverage', data.coverage || 'Not specified']].map(([k, v]) => (
                    <div key={k} className="summary-row">
                      <span style={{ color: '#6B7280' }}>{k}</span>
                      <span style={{ fontWeight: 600, color: '#0D2B1A' }}>{v}</span>
                    </div>
                  ))}
                </div>
                <p style={{ color: '#6B7280', fontSize: 13, marginBottom: 18 }}>
                  Our team will contact you within{' '}
                  <strong style={{ color: '#1B5E3B' }}>24 hours</strong> with a personalized quote and flexible payment options.
                </p>
                {error && <div className="error-box">{error}</div>}
                <div style={{ display: 'flex', gap: 12 }}>
                  <button className="btn btn-outline" onClick={() => setStep(2)} disabled={loading}>Back</button>
                  <button className="btn btn-gold" style={{ flex: 1 }} onClick={handleSubmit} disabled={loading}>
                    {loading ? (
                      <><span className="spinner" /> Submitting...</>
                    ) : (
                      <><Icon name="check" size={16} color="#0D3D25" strokeWidth={2.5} /> Submit Request</>
                    )}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
